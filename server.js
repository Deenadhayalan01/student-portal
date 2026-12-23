const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 10000;

app.use(express.urlencoded({ extended: true }));

app.use(express.static(
    path.join(__dirname, 'public')
));

app.post('/register', (req, res) => {
    const name = String(req.body.student || '').trim();

    if (!name) {
        return res.status(400).send('Name is required');
    }

    res.type('text/plain').send(
        `Registration Successful!\nStudent Name: ${name}`
    );
});

app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on port ${PORT}`);
});