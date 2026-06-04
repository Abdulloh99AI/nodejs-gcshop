const mysql2 = require('mysql2');

const db = mysql2.createConnection({
    host: 'localhost',
    user: 'root',
    password: '',
    database: 'gcshop'
});

db.connect((err) => {
    if (err) {
        console.error('DB connection error:', err);
        throw err;
    }
    console.log('Connected to MySQL!');
});

module.exports = db;