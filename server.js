const http=require('http'),fs=require('fs'),path=require('path');
const PORT=process.env.PORT||3000;
const types={'.html':'text/html','.json':'application/json','.js':'text/javascript','.png':'image/png','.css':'text/css'};
http.createServer((req,res)=>{
  let f=req.url==='/'?'index.html':req.url.split('?')[0].slice(1);
  let full=path.join(__dirname,'public',path.normalize(f));
  if(!full.startsWith(path.join(__dirname,'public'))||!fs.existsSync(full)||fs.statSync(full).isDirectory()) full=path.join(__dirname,'public','index.html');
  res.writeHead(200,{'Content-Type':(types[path.extname(full)]||'application/octet-stream')+'; charset=utf-8','Cache-Control':'no-cache'});
  res.end(fs.readFileSync(full));
}).listen(PORT,()=>console.log('Rodas Velozes em http://localhost:'+PORT));
