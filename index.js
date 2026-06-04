const express = require('express');
const app = express();
const boardRouter = require('./routes/boardRouter');
const db = require('./db');

app.set('view engine', 'ejs');
app.use(express.urlencoded({ extended: true }));
app.use(express.static('public'));

// Send boardtypes to all pages
app.use((req, res, next) => {
    db.query('SELECT * FROM boardtype', (err, rows) => {
        if (err) throw err;
        res.locals.boardtypes = rows;
        next();
    });
});

app.use('/board', boardRouter);

app.get('/', (req, res) => {
    res.render('index');
});

app.listen(3000, () => {
    console.log('Server is running on port 3000!');
});