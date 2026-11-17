// PART B - Express.js REST API (CRUD) - Port 4000
const express = require('express');
const app = express();

app.use(express.json()); // parse JSON request body

let books = [
  { id: 1, title: 'Wings of Fire', author: 'A.P.J. Abdul Kalam', price: 250 },
  { id: 2, title: 'Clean Code', author: 'Robert Martin', price: 600 },
  { id: 3, title: 'The Alchemist', author: 'Paulo Coelho', price: 300 }
];

// READ all
app.get('/books', (req, res) => res.json(books));

// READ one
app.get('/books/:id', (req, res) => {
  const book = books.find(b => b.id === Number(req.params.id));
  if (!book) return res.status(404).json({ message: 'Book not found' });
  res.json(book);
});

// CREATE
app.post('/books', (req, res) => {
  const { id, title, author, price } = req.body;
  if (!id || !title || !author || !price) {
    return res.status(400).json({ message: 'id, title, author and price are required' });
  }
  const book = { id, title, author, price };
  books.push(book);
  res.status(201).json({ message: 'Book added successfully', book });
});

// UPDATE
app.put('/books/:id', (req, res) => {
  const book = books.find(b => b.id === Number(req.params.id));
  if (!book) return res.status(404).json({ message: 'Book not found' });
  Object.assign(book, req.body, { id: book.id }); // keep id unchanged
  res.json({ message: 'Book updated successfully', book });
});

// DELETE
app.delete('/books/:id', (req, res) => {
  const index = books.findIndex(b => b.id === Number(req.params.id));
  if (index === -1) return res.status(404).json({ message: 'Book not found' });
  const [deleted] = books.splice(index, 1);
  res.json({ message: 'Book deleted successfully', book: deleted });
});

// invalid routes
app.use((req, res) => res.status(404).json({ message: 'Route not found' }));

app.listen(4000, () => console.log('Express Server running at http://localhost:4000'));
