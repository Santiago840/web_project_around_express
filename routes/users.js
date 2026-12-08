const router = require('express').Router();
const fs = require('fs');
const path = require('path');

const userPath = path.join(__dirname, '..', 'data', 'users.json');

function readFile(callback) {
    fs.readFile(userPath, 'utf8', (err, data) => {
        if (err) return callback(err);

        callback(null, JSON.parse(data));
    });
}

function handleError(res, err) {
    if (err) {
        return res.status(500).json({
            message: 'Error al leer el archivo de usuarios',
        });
    }
}

router.get('/', (req, res) => {
    readFile((err, users) => {
        if (handleError(res, err)) return;

        res.json(users);
    });
});

router.get('/:_id', (req, res) => {
    readFile((err, users) => {
        if (handleError(res, err)) return;

        const user = users.find((item) => item._id === req.params._id);

        if (!user) {
            return res.status(404).json({
                message: 'ID de usuario no encontrado',
            });
        }

        res.json(user);
    });
});

module.exports = router;