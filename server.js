const express = require('express');
const path = require('path');

const app = express();

app.use(express.json());

app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

app.get('/index.js', (req, res) => {
  res.sendFile(path.join(__dirname, 'index.js'));
});

app.get('/api/status', (req, res) => {
  res.json({
    status: 'online',
    name: 'SUPER AI PRO',
  });
});

app.listen(3000, () => {
  console.log('SUPER AI PRO is running!');
});
