import { NextResponse, type NextRequest } from "next/server";

// Per-request nonce CSP: only scripts Next.js stamps with this request's nonce (and what they load) can run,
// so an injected <script> or inline handler is refused by the browser. Pages are already dynamic (province cookie).
export function proxy(request: NextRequest) {
  const nonce = Buffer.from(crypto.randomUUID()).toString("base64");
  const dev = process.env.NODE_ENV === "development";
  const csp = [
    "default-src 'self'",
    // wasm-unsafe-eval: Draco mesh decoder (WebAssembly). unsafe-eval only in dev, for React's debug stacks.
    `script-src 'self' 'nonce-${nonce}' 'strict-dynamic' 'wasm-unsafe-eval'${dev ? " 'unsafe-eval'" : ""}`,
    // Inline style attributes come from SSR'd style props; styles cannot run code.
    "style-src 'self' 'unsafe-inline'",
    // blob:/data: — textures unpacked from .glb files; Wikimedia — remote car photos.
    "img-src 'self' blob: data: https://upload.wikimedia.org",
    "font-src 'self'",
    `connect-src 'self' blob: data:${dev ? " ws: wss:" : ""}`,
    "worker-src 'self' blob:", // Draco decoder runs in blob workers
    "media-src 'self' blob:",
    "object-src 'none'",
    "base-uri 'self'",
    "form-action 'self'",
    "frame-ancestors 'none'",
    ...(dev ? [] : ["upgrade-insecure-requests"]),
  ].join("; ");

  const requestHeaders = new Headers(request.headers);
  requestHeaders.set("x-nonce", nonce);
  requestHeaders.set("Content-Security-Policy", csp); // Next.js reads the nonce from here and stamps its scripts
  const response = NextResponse.next({ request: { headers: requestHeaders } });
  response.headers.set("Content-Security-Policy", csp);
  return response;
}

export const config = {
  matcher: [
    {
      // Pages only: API JSON and static files (models, images, frames…) carry no scripts.
      source: "/((?!api|_next/static|_next/image|favicon.ico|models|uploads|draco|frames|images|thumbs|audio|character).*)",
      missing: [
        { type: "header", key: "next-router-prefetch" },
        { type: "header", key: "purpose", value: "prefetch" },
      ],
    },
  ],
};
