const express = require('express');
const cardRouter = require('./routes/cards');
const  userRouter  = require('./routes/users');

const { PORT = 3000 } = process.env;

const app = express();

app.get('/', (req, res) => {
    res.status(404).json({ message: "Recurso solicitado no encontrado" });
})

app.use('/cards', cardRouter);
app.use('/users', userRouter);

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
})
