import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const { url } = await request.json();
    
    if (!url) {
      return NextResponse.json({ error: 'URL is required' }, { status: 400 });
    }

    // Simple check - just try to fetch the URL
    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 10000); // 10 second timeout
      
      const response = await fetch(url, {
        method: 'HEAD', // Just check headers, faster
        signal: controller.signal,
      });
      
      clearTimeout(timeoutId);
      
      return NextResponse.json({ 
        status: response.ok ? 'up' : 'down',
        statusCode: response.status,
        checkedAt: new Date().toISOString()
      });
    } catch (fetchError) {
      // If HEAD fails, try GET
      try {
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), 10000);
        
        const response = await fetch(url, {
          method: 'GET',
          signal: controller.signal,
        });
        
        clearTimeout(timeoutId);
        
        return NextResponse.json({ 
          status: response.ok ? 'up' : 'down',
          statusCode: response.status,
          checkedAt: new Date().toISOString()
        });
      } catch (error) {
        return NextResponse.json({ 
          status: 'down',
          error: 'Could not reach site',
          checkedAt: new Date().toISOString()
        });
      }
    }
  } catch (error) {
    console.error('Error checking site:', error);
    return NextResponse.json({ 
      status: 'unknown',
      error: 'Error checking site'
    }, { status: 500 });
  }
}
