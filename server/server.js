const express = require('express');
const cors = require('cors');
const mysql = require('mysql2');
const app = express();
const port = 8888;

app.use(cors());
app.use(express.json());

const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: '',
    database: 'sklep_db' 
});

db.connect((err) => {
    if (err) {
        console.error("Błąd połączenia z bazą: " + err.stack);
        return;
    }
    console.log("Połączono z bazą danych MySQL.");
});

app.get('/api/produkty', (req, res) => {
    db.query('SELECT * FROM produkty', (err, results) => {
        if(err) return res.status(500).json({error: "Błąd bazy"});
        res.json(results);
    });
});

app.get('/api/zamowienia', (req, res) => {
    const sql = 'SELECT * FROM zamowienia';
    db.query(sql, (err, results) => {
        if(err) return res.status(500).json({error: "Błąd bazy danych"});
        res.json(results);
    });
});

app.post('/api/uzytkownicy', (req, res) => {
    const { imie, email } = req.body;
    const sql = 'INSERT INTO uzytkownicy (imie, email) VALUES (?, ?)';

    db.query(sql, [imie, email], (err, result) => {
        if(err) return res.status(500).json({error: "Błąd bazy danych"});
        res.status(201).json({message: "Dodano pomyślnie", id: result.insertId});
    });
});

app.post('/api/zamowienia', (req, res ) => {

    const {imie, nazwa_produktu} = req.body;
    const sql = 'INSERT INTO zamowienia (Imie, nazwa_produktu) values(?, ?)';
    db.query(sql, [imie, nazwa_produktu], (err, result) => {
        if(err) return res.status(500).json({error: "Bład bazy danych"});
        res.status(201).json({message: "Dodana pomyślnie"})
    })
})


app.listen(port, () => {
    console.log(`Serwer działa na http://localhost:${port}`);
});