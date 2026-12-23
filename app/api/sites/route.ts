import { NextRequest, NextResponse } from 'next/server';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export async function GET(request: NextRequest) {
  try {
    // In real app, get userId from session
    const userId = 'demo-user'; // TODO: Get from auth

    const sites = await prisma.site.findMany({
      where: { userId },
      include: {
        checks: {
          orderBy: { createdAt: 'desc' },
          take: 1
        }
      },
      orderBy: { createdAt: 'desc' }
    });

    return NextResponse.json({ sites });
  } catch (error) {
    console.error('Error fetching sites:', error);
    return NextResponse.json({ error: 'Failed to fetch sites' }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const { name, url } = await request.json();

    // Validate URL
    try {
      new URL(url);
    } catch {
      return NextResponse.json({ error: 'Invalid URL' }, { status: 400 });
    }

    const userId = 'demo-user'; // TODO: Get from auth

    const site = await prisma.site.create({
      data: {
        name,
        url,
        userId
      }
    });

    // Run initial check
    const { checkSite } = await import('@/lib/monitor');
    const checkResult = await checkSite(url);

    await prisma.check.create({
      data: {
        siteId: site.id,
        status: checkResult.status,
        responseTime: checkResult.responseTime,
        statusCode: checkResult.statusCode,
        error: checkResult.error
      }
    });

    await prisma.site.update({
      where: { id: site.id },
      data: {
        lastChecked: new Date(),
        lastStatus: checkResult.status,
        sslExpiry: checkResult.sslExpiry
      }
    });

    return NextResponse.json({ site });
  } catch (error) {
    console.error('Error creating site:', error);
    return NextResponse.json({ error: 'Failed to create site' }, { status: 500 });
  }
}
