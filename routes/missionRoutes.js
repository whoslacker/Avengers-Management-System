const express = require('express');
const router = express.Router();
const avengers = require('../data/avengers');
const missions = require('../data/missions');
const { stat } = require('node:fs');

router.use(express.json());

router.get('/', (req, res) => {
    const { status } = req.query;
    let result = missions;
    if (status !== undefined) {
        result = missions.filter(p => p.status === status);
    }
    res.json(result);
});

router.get('/:id', (req, res) => {
    const id = Number(req.params.id);
    const mission = missions.find(p => p.id === id);
    if (!mission) {
        return res.status(404).json({ message: 'Mission not found' });
    }
    res.json(mission);
});

router.post('/', (req, res) => {
    const { id, name, location, difficulty, status, assignedAvengers } = req.body;
    const data = ({
        id: Number(id),
        name,
        location,
        difficulty,
        status: status || 'pending',
        assignedAvengers: assignedAvengers || []
    });
    missions.push(data);
    res.status(201).json({ message: 'Mission Created', data });
});

router.patch('/:id/status', (req, res) => {
    const id = Number(req.params.id);
    const { status } = req.body;
    const index = missions.findIndex(p => p.id === id);

    if (index === -1) return res.status(404).json({ message: 'Mission not found' });

    if (status !== undefined) missions[index].status = status;

    res.json('Status updated successfully');
});

router.post('/:id/assign', (req, res) => {
    const missionId = Number(req.params.id);
    const avengerId = Number(req.body.avengerId);

    const mission = missions.find(p => p.id === missionId);
    if (!mission) {
        return res.status(404).json({ message: 'Mission not found' });
    }

    const avenger = avengers.find(a => a.id === avengerId);
    if (!avenger) {
        return res.status(404).json({ message: 'Avenger not found' });
    }

        if (avenger.status !== 'Active') {
        return res.status(400).json({ message: 'Avenger is not active' });
    }

    if (mission.status && mission.status.toLowerCase() === 'completed') {
        return res.status(400).json({ message: 'Cannot assign Avenger to a completed mission' });
    }

    if (mission.assignedAvengers.includes(avengerId)) {
        return res.status(400).json({ message: 'Avenger is already assigned to this mission' });
    }

    mission.assignedAvengers.push(avengerId);

    res.json({ message: 'Avenger assigned successfully', data: mission });
});

router.delete('/:id', (req, res) => {
    const id = Number(req.params.id);
    const index = missions.findIndex(p => p.id === id);

    if (index === -1) return res.status(404).json({ message: 'Mission not found' });

    missions.splice(index, 1);
    res.json({ message: 'Mission deleted successfully' }); 
});

module.exports = router;