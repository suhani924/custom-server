const http = require("http");
const path = require("path");
const port = 8000;
const fs = require("fs");

const requestHandler = (req, res) => {
  let fileName = "";

  switch (req.url) {
    case '/':
      fileName = './pages/index.html';
      break;

    case '/about':
      fileName = './pages/about.html';
      break;

    case '/service':
      fileName = './pages/service.html';
      break;

    case '/contact':
      fileName = './pages/contact.html';
      break;

    default:
      fileName = './pages/404.html';
      break;
  }

  fs.readFile(path.join(__dirname, fileName), (err, data) => {
    if (err) {
      res.writeHead(500, {
        'Content-Type': 'text/plain'
      });

      res.end("Internal Server Error");
    }
    else {
      res.writeHead(200, {
        'Content-Type': 'text/html'
      });

      res.end(data);
    }
  });
};

const server = http.createServer(requestHandler);

server.listen(port, (err) => {
  if (err) {
    console.log(err);
    return false;
  }
  else {
    console.log(`Server running on ${port}`);
  }
});

// const server = http.createServer((req, res) => {
//   res.write("Hello Mam!");
//   res.write("Welcome To My Custom Server");
//   res.end();
// });

// server.listen(3000, () => {
//   console.log("Server running at http://localhost:3000");
// });