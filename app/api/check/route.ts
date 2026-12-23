import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const { url } = await request.json();
    
    if (!url) {
      return NextResponse.json({ error: 'URL required' }, { status: 400 });
    }

    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 5000);
      
      const response = await fetch(url, {
        method: 'HEAD',
        signal: controller.signal,
      });
      
      clearTimeout(timeoutId);
      
      return NextResponse.json({ 
        status: response.ok ? 'up' : 'down',
        checkedAt: new Date().toISOString()
      });
    } catch (error) {
      return NextResponse.json({ status: 'down' });
    }
  } catch (error) {
    return NextResponse.json({ error: 'Error' }, { status: 500 });
  }
}
