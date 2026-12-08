const express = require('express');
const { users } = require('./users');
const { cards } = require('./cards');

const { PORT = 3000 } = process.env;

const app = express();

app.get('/', (req, res) => {
    res.status(404).json({ message: "Recurso solicitado no encontrado" });
})

app.get('/users', (req, res) => {
    res.send(users);
})

app.get('/cards', (req, res) => {
    res.send(cards);
})

app.get('/users/:_id', (req, res) => {
    const user = users.find((item) => item._id === req.params._id);

    if (!user) {
        res.status(404).json({ message: "ID de usuario no encontrado" });
        return;
    };

    res.json(user);

});

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
})
