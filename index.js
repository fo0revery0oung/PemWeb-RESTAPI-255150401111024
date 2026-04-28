const express = require('express');
const db = require('./db');

const app = express();
const port = 3000;

app.use(express.json());


app.get('/mahasiswa', (req, res) => {
  db.query('SELECT * FROM mahasiswa', (err, result) => {
    if (err) throw err;
    res.json(result);
  });
});


app.post('/mahasiswa', (req, res) => {
  const { nama, nim } = req.body;

  const sql = 'INSERT INTO mahasiswa (nama, nim) VALUES (?, ?)';

  db.query(sql, [nama, nim], (err, result) => {
    if (err) throw err;
    res.json({ message: 'Berhasil ditambah' });
  });
});

app.listen(port, () => {
  console.log(`Server jalan di http://localhost:${port}`);
});