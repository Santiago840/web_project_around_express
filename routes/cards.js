const router = require('express').Router();
const fs = require('fs');
const path = require('path');

const cardsPath = path.join(__dirname, '..', 'data', 'cards.json');

router.get('/', (req, res)=>{
    fs.readFile(cardsPath, 'utf8', (err, data)=>{
        if(err){
            res.status(500).json({ message: "Error al leer el archivo de cartas" });
            return;
        }
        res.json(JSON.parse(data));
    });
});

module.exports = router;