import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export interface SiteCheckResult {
  status: 'up' | 'down' | 'ssl_warning' | 'form_error';
  responseTime?: number;
  statusCode?: number;
  error?: string;
  sslExpiry?: Date;
}

export async function checkSite(url: string): Promise<SiteCheckResult> {
  const startTime = Date.now();

  try {
    // Check SSL certificate
    const sslInfo = await checkSSL(url);

    // Check site availability
    const response = await fetch(url, {
      method: 'GET',
      headers: {
        'User-Agent': 'AgencySiteMonitor/1.0'
      },
      signal: AbortSignal.timeout(30000) // 30s timeout
    });

    const responseTime = Date.now() - startTime;

    // Check for forms if it's a successful response
    let formError = false;
    if (response.ok) {
      const html = await response.text();
      formError = detectFormIssues(html);
    }

    // Determine status
    let status: SiteCheckResult['status'] = 'up';
    if (!response.ok) {
      status = 'down';
    } else if (formError) {
      status = 'form_error';
    } else if (sslInfo.daysUntilExpiry < 30) {
      status = 'ssl_warning';
    }

    return {
      status,
      responseTime,
      statusCode: response.status,
      sslExpiry: sslInfo.expiryDate,
      error: !response.ok ? `HTTP ${response.status}: ${response.statusText}` : undefined
    };

  } catch (error) {
    return {
      status: 'down',
      error: error instanceof Error ? error.message : 'Unknown error'
    };
  }
}

async function checkSSL(url: string): Promise<{ daysUntilExpiry: number; expiryDate: Date }> {
  try {
    const { exec } = require('child_process');
    const { promisify } = require('util');
    const execAsync = promisify(exec);

    const hostname = new URL(url).hostname;
    const { stdout } = await execAsync(
      `echo | openssl s_client -servername ${hostname} -connect ${hostname}:443 2>/dev/null | openssl x509 -noout -dates`
    );

    const notAfter = stdout.match(/notAfter=(.+)/)?.[1];
    if (!notAfter) {
      return { daysUntilExpiry: 365, expiryDate: new Date() };
    }

    const expiryDate = new Date(notAfter);
    const daysUntilExpiry = Math.floor((expiryDate.getTime() - Date.now()) / (1000 * 60 * 60 * 24));

    return { daysUntilExpiry, expiryDate };
  } catch (error) {
    // If SSL check fails, assume it's fine (might be HTTP only)
    return { daysUntilExpiry: 365, expiryDate: new Date() };
  }
}

function detectFormIssues(html: string): boolean {
  // Simple heuristics for form issues
  const hasForm = /<form[^>]*>/i.test(html);
  const hasSubmitButton = /<button[^>]*type=["']submit["'][^>]*>/i.test(html) || 
                         /<input[^>]*type=["']submit["'][^>]*>/i.test(html);

  // Check for common form errors
  const hasError = /form error|submission failed|invalid form/i.test(html);

  return hasForm && !hasSubmitButton || hasError;
}

export async function runScheduledChecks() {
  const sites = await prisma.site.findMany({
    where: {
      isActive: true,
      OR: [
        { lastChecked: null },
        { 
          lastChecked: {
            lte: new Date(Date.now() - 5 * 60 * 1000) // 5 minutes ago
          }
        }
      ]
    },
    include: {
      user: true
    }
  });

  for (const site of sites) {
    try {
      const result = await checkSite(site.url);

      // Save check result
      await prisma.check.create({
        data: {
          siteId: site.id,
          status: result.status,
          responseTime: result.responseTime,
          statusCode: result.statusCode,
          error: result.error
        }
      });

      // Update site
      await prisma.site.update({
        where: { id: site.id },
        data: {
          lastChecked: new Date(),
          lastStatus: result.status,
          sslExpiry: result.sslExpiry
        }
      });

      // Send alert if site is down (in real app, you'd send email/Slack)
      if (result.status === 'down' || result.status === 'form_error') {
        console.log(`ALERT: ${site.name} (${site.url}) is ${result.status}`);
        // TODO: Send email/Slack notification
      }

    } catch (error) {
      console.error(`Error checking ${site.url}:`, error);
    }
  }
}

// Generate weekly report for agency
export async function generateWeeklyReport(userId: string) {
  const sites = await prisma.site.findMany({
    where: { userId },
    include: {
      checks: {
        where: {
          createdAt: {
            gte: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000) // Last 7 days
          }
        },
        orderBy: {
          createdAt: 'desc'
        }
      }
    }
  });

  const reportData = {
    period: 'weekly',
    generatedAt: new Date().toISOString(),
    sites: sites.map(site => ({
      name: site.name,
      url: site.url,
      currentStatus: site.lastStatus,
      totalChecks: site.checks.length,
      uptimePercentage: calculateUptime(site.checks),
      averageResponseTime: calculateAvgResponseTime(site.checks),
      sslExpiry: site.sslExpiry,
      issues: site.checks.filter(c => c.status !== 'up').map(c => ({
        date: c.createdAt,
        status: c.status,
        error: c.error
      }))
    })),
    summary: {
      totalSites: sites.length,
      sitesUp: sites.filter(s => s.lastStatus === 'up').length,
      totalIssues: sites.reduce((acc, s) => acc + s.checks.filter(c => c.status !== 'up').length, 0)
    }
  };

  // Save report
  const report = await prisma.report.create({
    data: {
      userId,
      title: `Weekly Report - ${new Date().toLocaleDateString()}`,
      period: 'weekly',
      data: reportData
    }
  });

  return report;
}

function calculateUptime(checks: any[]): number {
  if (checks.length === 0) return 100;
  const upChecks = checks.filter(c => c.status === 'up').length;
  return Math.round((upChecks / checks.length) * 100 * 100) / 100;
}

function calculateAvgResponseTime(checks: any[]): number {
  const validChecks = checks.filter(c => c.responseTime);
  if (validChecks.length === 0) return 0;
  const sum = validChecks.reduce((acc, c) => acc + (c.responseTime || 0), 0);
  return Math.round(sum / validChecks.length);
}
