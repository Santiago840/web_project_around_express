const http = require('http');
const server = http.createServer((req, res)=>{
    res.writeHead(200, {
        'Content-Type': 'text/plain'
    });
    res.end('<h1>Hello World</h1>', 'utf-8');    
})

server.listen(3000);