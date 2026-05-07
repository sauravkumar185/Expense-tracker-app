const express = require('express');
const app = express();

app.use(express.json());

let expenses = [];

app.get('/expenses', (req, res) => {
    res.json(expenses);
});

app.post('/expenses', (req, res) => {
    expenses.push(req.body);
    res.json({message: 'Expense added'});
});

app.listen(4000, () => console.log('Server started'));
