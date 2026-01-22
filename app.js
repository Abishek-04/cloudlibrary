const express = require('express');
const { getAllBooks, addBook, deleteBook, getBooksByAuthor, getBooksByGenre } = require('./utils/db');
const app = express();
const path = require('path');

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Home Route - Scan all books or Filter
app.get('/', async (req, res) => {
    try {
        const { author, genre } = req.query;
        let books;
        let filterType = 'All Books';
        let message = 'Cloud Library';

        if (author) {
            books = await getBooksByAuthor(author);
            filterType = 'Author';
            message = `Books by ${author}`;
        } else if (genre) {
            books = await getBooksByGenre(genre);
            filterType = 'Genre';
            message = `${genre} Books`;
        } else {
            books = await getAllBooks();
        }

        res.render('index', {
            books,
            message,
            filterType
        });
    } catch (error) {
        res.status(500).send('Error fetching books: ' + error.message);
    }
});

// Add Book Route
app.post('/add', async (req, res) => {
    try {
        const { title, author, genre, publishYear } = req.body;
        await addBook({ title, author, genre, publishYear: parseInt(publishYear) });
        // Redirect to home (relative)
        res.redirect('./');
    } catch (error) {
        res.status(500).send('Error adding book: ' + error.message);
    }
});

// Delete Book Route
app.post('/delete', async (req, res) => {
    try {
        const { bookId } = req.body;
        await deleteBook(bookId);
        // Redirect to home (relative)
        res.redirect('./');
    } catch (error) {
        res.status(500).send('Error deleting book: ' + error.message);
    }
});

// Removed explicit filter routes as they are now handled by query params


module.exports = app;
