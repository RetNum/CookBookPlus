const http = require('http');
const os = require('os');

const hostname = '0.0.0.0';
const port = 80;

const server = http.createServer((req, res) => {
  console.log(`Request handled by ${os.hostname()}`);
  res.statusCode = 200;
  res.setHeader('Content-Type', 'text/plain');
  res.end('Hello World');
});

server.listen(port, hostname, () => {
  console.log(`Server running at http://${hostname}:${port}/`);
});
