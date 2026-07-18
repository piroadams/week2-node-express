require('dotenv').config()

const express = require('express');
const app = express();
const port = process.env.PORT;

app.use(express.json()); 

app.use((req, res, next) => {
    console.log(`${req.method} ${req.url} - ${new Date()}`);
    next();
});

app.get('/', (req, res) => res.send('My Week2 API!'));

app.post('/user', (req, res) => {
    const { name, email } = req.body;
    if(!name || !email ) return res.status(400).json({ error: 'Missing fiels'});
    res.status(201).json({ message: `Hello, ${name}` });
});

app.get('/user/:id', (req, res) => {    
    res.json({ id: req.params.id, name: `User ${id} profile`});
});

app.listen(port, () => console.log(`Api live on port ${port} `));