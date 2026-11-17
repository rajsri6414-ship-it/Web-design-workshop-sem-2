// PART A - Plain Node.js http + fs (NO Express) - Port 3000
const http = require('http');
const fs = require('fs');
const path = require('path');

const books = [
  { id: 1, title: 'Wings of Fire', author: 'A.P.J. Abdul Kalam', price: 250 },
  { id: 2, title: 'Clean Code', author: 'Robert Martin', price: 600 }
];

// helper to send any response
function send(res, status, type, body) {
  res.writeHead(status, { 'Content-Type': type });
  res.end(body);
}

const server = http.createServer((req, res) => {
  const { method, url } = req;

  if (method === 'GET' && url === '/') {
    send(res, 200, 'text/html',
      '<h1>Welcome to Book Library</h1><a href="/books">Books</a> | <a href="/about">About</a> | <a href="/info">Info</a>');

  } else if (method === 'GET' && url === '/books') {
    send(res, 200, 'application/json', JSON.stringify(books));

  } else if (method === 'GET' && url === '/about') {
    send(res, 200, 'text/plain', 'Book Library App - built with Node.js http module');

  } else if (method === 'GET' && url === '/info') {
    // static file served using fs
    const filePath = path.join(__dirname, 'public', 'info.html');
    fs.readFile(filePath, 'utf8', (err, data) => {
      if (err) return send(res, 500, 'text/plain', 'Error loading file');
      send(res, 200, 'text/html', data);
    });

  } else if (method === 'POST' && url === '/add-book') {
    let body = '';
    req.on('data', chunk => (body += chunk));
    req.on('end', () => {
      try {
        const { id, title, author, price } = JSON.parse(body);
        if (!id || !title || !author || !price) {
          return send(res, 400, 'application/json',
            JSON.stringify({ message: 'id, title, author and price are required' }));
        }
        const book = { id, title, author, price };
        books.push(book);
        send(res, 201, 'application/json',
          JSON.stringify({ message: 'Book added successfully', book }));
      } catch (e) {
        send(res, 400, 'application/json', JSON.stringify({ message: 'Invalid JSON' }));
      }
    });

  } else {
    send(res, 404, 'text/plain', '404 - Page not found');
  }
});

server.listen(3000, () => console.log('HTTP Server running at http://localhost:3000'));
