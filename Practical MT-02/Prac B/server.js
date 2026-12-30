
const express = require('express');
const fs = require('fs');

const app = express();

// Home page
app.get('/', (req, res) => {
    fs.readFile('index.html', (err, data) => {
        if (err) {
            return res.status(500).send('Error loading page');
        }
        res.send(data.toString());
    });
});

// Services page
app.get('/services', (req, res) => {
    fs.readFile('services.html', (err, data) => {
        if (err) {
            return res.status(500).send('Error loading page');
        }
        res.send(data.toString());
    });
});

// Gallery page
app.get('/gallery', (req, res) => {
    fs.readFile('gallery.html', (err, data) => {
        if (err) {
            return res.status(500).send('Error loading page');
        }
        res.send(data.toString());
    });
});

// Start server
app.listen(3000, () => {
    console.log('Server running on port 3000');
});
