const express = require('express');
const router = express.Router();
const villains = require('../data/villains');

router.use(express.json());

router.get('/', (req, res) => {
    const { minThreat } = req.query;
    let result = villains;
    if (minThreat !== undefined) {
        result = villains.filter(p => p.threatLevel >= Number(minThreat));
    }
    res.json(result);
});

router.get('/wanted', (req, res) => {
    const result = villains.filter(p => !p.captured);
    res.json(result);
});

router.get('/:id', (req, res) => {
    const id = Number(req.params.id);
    const villain = villains.find(p => p.id === id);
    if (!villain) {
        return res.status(404).json({ message: 'Villain not found' });
    }
    res.json(villain);
});

router.post('/', (req, res) => {
    const { id, name, threatLevel, captured } = req.body;
    const data = ({
        id: Number(id),
        name,
        threatLevel: Number(threatLevel),
        captured
    });
    villains.push(data);
    res.json('Villain registration successful');
});


router.patch('/:id/capture', (req, res) => {
    const id = Number(req.params.id);
    const index = villains.findIndex(p => p.id === id);

    if (index === -1) return res.status(404).json({ message: 'Villain not found' });
    villains[index].captured = true;

    res.json('Marked as Capture successfully');
});

router.delete('/:id', (req, res) => {
    const id = Number(req.params.id);
    const index = villains.findIndex(p => p.id === id);

    if (index === -1) return res.status(404).json({ message: 'Villain not found' });

    villains.splice(index, 1);
    res.json('Villain Deleted successfully'); 
});

module.exports = router;