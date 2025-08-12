//tech/tech chalnay wala

// src/app/api/proxy/[...params]/route.ts
import axios from 'axios';
import { NextRequest, NextResponse } from 'next/server';

// Consul service discovery function
async function getServiceFromConsul(serviceName: string) {
  try {
    const response = await axios.get(`http://localhost:8500/v1/catalog/service/${serviceName}`);
    const services = response.data;
    
    if (services.length > 0) {
      const service = services[0];
      
      // Since services are in Docker containers, we need to use localhost with the exposed ports
      const serviceAddress = service.ServiceAddress;
      let targetUrl;
      
      // Map service addresses to their exposed ports on localhost
      if (serviceAddress === 'tech-app') {
        targetUrl = 'http://localhost:4002'; // tech-app exposed on port 4002
      } else if (serviceAddress === 'acc-app') {
        targetUrl = 'http://localhost:4001'; // acc-app exposed on port 4001
      } else {
        // Fallback to the original logic for other services
        const host = service.ServiceAddress || service.Address;
        const port = service.ServicePort;
        targetUrl = `http://${host}:${port}`;
      }
      
      console.log(`Service ${serviceName} resolved to: ${targetUrl}`);
      console.log(`Service details:`, { 
        serviceAddress,
        originalHost: service.ServiceAddress || service.Address, 
        originalPort: service.ServicePort 
      });
      
      return targetUrl;
    }
    throw new Error(`Service ${serviceName} not found`);
  } catch (error) {
    console.error('Error fetching service from Consul:', error);
    throw error;
  }
}

async function handleRequest(request: NextRequest, context: { params: Promise<{ params: string[] }> }) {
  try {
    const resolvedParams = await context.params;
    const pathParams = resolvedParams.params;
    
    if (!pathParams || pathParams.length === 0) {
      return NextResponse.json({ error: 'Service name required' }, { status: 400 });
    }
    
    const serviceName = pathParams[0];
    const remainingPath = pathParams.slice(1);
    
    console.log(`\n=== PROXY REQUEST ===`);
    console.log(`Service: ${serviceName}`);
    console.log(`Path parts:`, remainingPath);
    console.log(`Method: ${request.method}`);
    console.log(`Full original URL: ${request.url}`);
    
    // Get service URL from Consul
    const serviceUrl = await getServiceFromConsul(serviceName);
    
    // Construct the target path - this is the key fix
    let targetPath;
    if (remainingPath.length === 0) {
      targetPath = '/'; // Root path of the service
    } else {
      targetPath = '/' + remainingPath.join('/');
    }
    
    // Preserve query parameters
    const url = new URL(request.url);
    if (url.search) {
      targetPath += url.search;
    }
    
    const fullUrl = serviceUrl + targetPath;
    console.log(`Target URL: ${fullUrl}`);
    console.log(`Target path: ${targetPath}`);
    
    // Prepare headers
    const headers: Record<string, string> = {};
    request.headers.forEach((value, key) => {
      if (!['host', 'content-length'].includes(key.toLowerCase())) {
        headers[key] = value;
      }
    });
    headers.host = new URL(serviceUrl).host;
    
    // Prepare request body for non-GET requests
    let body = undefined;
    if (request.method !== 'GET' && request.method !== 'HEAD') {
      try {
        body = await request.text();
      } catch (e) {
        console.log(e);// If body parsing fails, leave it undefined
      }
    }
    
    // Make the proxy request
    const response = await axios({
      method: request.method as string,
      url: fullUrl,
      headers,
      data: body,
      responseType: 'arraybuffer', // Use arraybuffer for better handling of binary content
      validateStatus: () => true,
      maxRedirects: 0, // Handle redirects manually to preserve paths
    });
    
    let content = response.data;
    const contentType = response.headers['content-type'] || '';
    
    // Convert to string only for text content
    if (contentType.includes('text/') || contentType.includes('application/json') || contentType.includes('application/javascript')) {
      content = Buffer.from(content).toString('utf8');
    }
    
    // Transform HTML content for proper asset loading
    if (contentType.includes('text/html') && typeof content === 'string') {
      console.log('Original HTML sample (first 300 chars):', content.substring(0, 300));
      
      const basePath = serviceName === 'tech-app' ? '/techassist-app' : '/account-app';
      console.log('Using base path:', basePath);
      
      // Simple and precise transformations
      content = content
        // Fix _next static assets
        .replace(/href="\/_next\//g, `href="${basePath}/_next/`)
        .replace(/src="\/_next\//g, `src="${basePath}/_next/`)
        .replace(/"_next\//g, `"${basePath}/_next/`)
        .replace(/'\/_next\//g, `'${basePath}/_next/`)
        // Fix any other absolute paths that start with /
        .replace(/href="\/(?![a-z]+:)/g, `href="${basePath}/`)
        .replace(/src="\/(?![a-z]+:)/g, `src="${basePath}/`);
      
      console.log('Transformed HTML sample (first 300 chars):', content.substring(0, 300));
    }
    
    // Prepare response headers
    const responseHeaders: Record<string, string> = {};
    Object.entries(response.headers).forEach(([key, value]) => {
      if (!['content-encoding', 'transfer-encoding', 'connection'].includes(key.toLowerCase())) {
        responseHeaders[key] = value as string;
      }
    });
    
    // Handle redirects by updating the location header
    if (response.status >= 300 && response.status < 400 && response.headers.location) {
      const originalLocation = response.headers.location;
      const basePath = serviceName === 'tech-app' ? '/techassist-app' : '/account-app';
      
      // If it's a relative redirect, prefix it with the base path
      if (originalLocation.startsWith('/')) {
        responseHeaders.location = basePath + originalLocation;
      } else {
        responseHeaders.location = originalLocation;
      }
    }
    
    return new NextResponse(content, {
      status: response.status,
      headers: responseHeaders,
    });
    
  } catch (error) {
    const errorMessage = (error instanceof Error) ? error.message : String(error);
    console.error('Proxy error:', errorMessage);
    return NextResponse.json({ 
      error: 'Proxy error',
      message: errorMessage
    }, { status: 500 });
  }
}

// Export handlers for all HTTP methods
export async function GET(request: NextRequest, context: { params: Promise<{ params: string[] }> }) {
  return handleRequest(request, context);
}

export async function POST(request: NextRequest, context: { params: Promise<{ params: string[] }> }) {
  return handleRequest(request, context);
}

export async function PUT(request: NextRequest, context: { params: Promise<{ params: string[] }> }) {
  return handleRequest(request, context);
}

export async function DELETE(request: NextRequest, context: { params: Promise<{ params: string[] }> }) {
  return handleRequest(request, context);
}

export async function PATCH(request: NextRequest, context: { params: Promise<{ params: string[] }> }) {
  return handleRequest(request, context);
}