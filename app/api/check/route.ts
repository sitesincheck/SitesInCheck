import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const { url } = await request.json();
    
    if (!url) {
      return NextResponse.json({ error: 'URL required' }, { status: 400 });
    }

    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 8000);
      
      // Try GET with browser-like headers
      const response = await fetch(url, {
        method: 'GET',
        signal: controller.signal,
        headers: {
          'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36'
        }
      });
      
      clearTimeout(timeoutId);
      
      // Any response means server is up (even 403 Forbidden or 404)
      // Only network errors mean it's down
      return NextResponse.json({ 
        status: 'up',
        statusCode: response.status,
        checkedAt: new Date().toISOString()
      });
    } catch (error) {
      // Network error = actually down
      return NextResponse.json({ 
        status: 'down',
        error: 'Could not connect to site'
      });
    }
  } catch (error) {
    return NextResponse.json({ error: 'Error' }, { status: 500 });
  }
}
