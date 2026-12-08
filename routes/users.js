const router = require('express').Router();
const users = require('../data/users');

router.get('/', (req, res) => {
    res.send(users);
})

router.get('/:_id', (req, res) => {
    const user = users.find((item) => item._id === req.params._id);

    if (!user) {
        res.status(404).json({ message: "ID de usuario no encontrado" });
        return;
    };

    res.json(user);

});

module.exports = router;