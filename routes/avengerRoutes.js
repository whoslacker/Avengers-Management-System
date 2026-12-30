const express = require('express');
const router = express.Router();
const avengers = require('../data/avengers');

router.use(express.json());

router.get('/', (req, res) => {
    const { minPower } = req.query;
    let result = avengers;
    if (minPower !== undefined) {
        result = avengers.filter(p => p.power >= Number(minPower));
    }
    res.json(result);
});

router.get('/active', (req, res) => {
    const result = avengers.filter(p => p.status === "Active");
    res.json(result);
});

router.get('/:id', (req, res) => {
    const id = Number(req.params.id);
    const avenger = avengers.find(p => p.id === id);
    if (!avenger) {
        return res.status(404).json({ message: 'Avenger not found' });
    }
    res.json(avenger);
});

router.post('/', (req, res) => {
    const { id, name, power, status } = req.body;
    const data = ({
        id: Number(id),
        name, 
        power:Number(power),
        status
    });
    avengers.push(data);
    res.json('Recruitment successful');
});

router.put('/:id', (req, res) => {
    const id = Number(req.params.id);
    const { name, power, status } = req.body;
    const index = avengers.findIndex(p => p.id === id);

    if (index === -1) return res.status(404).json({ message: 'Avenger not found' });

    avengers[index] = {
        id,
        name, 
        power: Number(power),
        status
    };

    res.json('Data replaced successfully');
});

router.patch('/:id', (req, res) => {
    const id = Number(req.params.id);
    const { name, power, status } = req.body;
    const index = avengers.findIndex(p => p.id === id);

    if (index === -1) return res.status(404).json({ message: 'Avenger not found' });

    if (name !== undefined) avengers[index].name = name;
    if (power !== undefined) avengers[index].power = Number(power);
    if (status !== undefined) avengers[index].status = status;

    res.json('Data updated successfully');
});

router.delete('/:id', (req, res) => {
    const id = Number(req.params.id);
    const index = avengers.findIndex(p => p.id === id);

    if (index === -1) return res.status(404).json({ message: 'Avenger not found' });

    avengers.splice(index, 1);
    res.json('Avenger Deleted successfully'); 
});

module.exports = router;