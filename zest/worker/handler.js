const H={'x-content-type-options':'nosniff','referrer-policy':'strict-origin-when-cross-origin'};
export default{async fetch(req){
  const u=new URL(req.url),p=u.pathname;
  if(req.method!=='GET'&&req.method!=='HEAD')return new Response('Method not allowed',{status:405});
  if(p==='/')return new Response(HTML,{headers:{...H,'content-type':'text/html; charset=utf-8','cache-control':'public, max-age=300'}});
  if(p==='/favicon.svg')return new Response(SVG,{headers:{...H,'content-type':'image/svg+xml','cache-control':'public, max-age=86400'}});
  if(FONTS[p])return new Response(Uint8Array.from(atob(FONTS[p]),c=>c.charCodeAt(0)),{headers:{...H,'content-type':'font/woff2','cache-control':'public, max-age=31536000'}});
  if(p==='/robots.txt')return new Response('User-agent: *\nAllow: /\n',{headers:{...H,'content-type':'text/plain'}});
  return new Response('Not found',{status:404,headers:{...H,'content-type':'text/plain'}});
}};
