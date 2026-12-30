const express = require('express');
const app = express();
const avengersRoutes = require('./routes/avengerRoutes');
const missionsRoutes = require('./routes/missionRoutes');
const villainsRoutes = require('./routes/villainRoutes');

app.use(express.json());

app.get('/', () => {
    res.send("Welcome to S.H.I.E.L.D. Headquarters");
});

app.use('/api/avengers', avengersRoutes);
app.use('/api/missions', missionsRoutes);
app.use('/api/villains', villainsRoutes);

app.listen(5000, () => {
    console.log('Server is running');
});