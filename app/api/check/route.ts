import { NextRequest, NextResponse } from 'next/server';
import { PrismaClient } from '@prisma/client';
import { checkSite } from '@/lib/monitor';

const prisma = new PrismaClient();

export async function POST(request: NextRequest) {
  try {
    const { siteId } = await request.json();

    const site = await prisma.site.findUnique({
      where: { id: siteId }
    });

    if (!site) {
      return NextResponse.json({ error: 'Site not found' }, { status: 404 });
    }

    const result = await checkSite(site.url);

    // Save check
    await prisma.check.create({
      data: {
        siteId,
        status: result.status,
        responseTime: result.responseTime,
        statusCode: result.statusCode,
        error: result.error
      }
    });

    // Update site
    const updatedSite = await prisma.site.update({
      where: { id: siteId },
      data: {
        lastChecked: new Date(),
        lastStatus: result.status,
        sslExpiry: result.sslExpiry
      }
    });

    return NextResponse.json({ 
      result,
      site: updatedSite 
    });
  } catch (error) {
    console.error('Error checking site:', error);
    return NextResponse.json({ error: 'Failed to check site' }, { status: 500 });
  }
}
