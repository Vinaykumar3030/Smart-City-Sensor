const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();
const PORT = 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static('.')); // Serve static files

// MongoDB connection
mongoose.connect('mongodb://localhost:27017/smartcity', {
  useNewUrlParser: true,
  useUnifiedTopology: true
}).then(() => {
  console.log('Connected to MongoDB');
}).catch(err => {
  console.error('MongoDB connection error:', err);
});

// Sensor Schema
const sensorSchema = new mongoose.Schema({
  sensorId: { type: String, required: true },
  location: { type: String, required: true },
  temperature: { type: Number, required: true },
  humidity: { type: Number, required: true },
  status: { type: String, enum: ['active', 'faulty'], default: 'active' },
  timestamp: { type: Date, default: Date.now }
});

const Sensor = mongoose.model('Sensor', sensorSchema);

// Routes

// Insert sensor data
app.post('/api/sensors', async (req, res) => {
  try {
    let sensors;
    if (Array.isArray(req.body)) {
      sensors = await Sensor.insertMany(req.body);
    } else {
      const sensor = new Sensor(req.body);
      sensors = await sensor.save();
    }
    res.status(201).json(sensors);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// Get all sensors
app.get('/api/sensors', async (req, res) => {
  try {
    const sensors = await Sensor.find();
    res.json(sensors);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Filter sensors - High temperature (>30°C)
app.get('/api/sensors/filter/high-temp', async (req, res) => {
  try {
    const sensors = await Sensor.find({ temperature: { $gt: 30 } });
    res.json(sensors);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Filter sensors - Faulty status
app.get('/api/sensors/filter/faulty', async (req, res) => {
  try {
    const sensors = await Sensor.find({ status: 'faulty' });
    res.json(sensors);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Sort sensors by temperature (descending)
app.get('/api/sensors/sort/temperature', async (req, res) => {
  try {
    const sensors = await Sensor.find().sort({ temperature: -1 });
    res.json(sensors);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Sort sensors by timestamp (newest first)
app.get('/api/sensors/sort/time', async (req, res) => {
  try {
    const sensors = await Sensor.find().sort({ timestamp: -1 });
    res.json(sensors);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Limit results - Top 5 (by temperature)
app.get('/api/sensors/limit/5', async (req, res) => {
  try {
    const sensors = await Sensor.find().sort({ temperature: -1 }).limit(5);
    res.json(sensors);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Limit results - Top 10 (by temperature)
app.get('/api/sensors/limit/10', async (req, res) => {
  try {
    const sensors = await Sensor.find().sort({ temperature: -1 }).limit(10);
    res.json(sensors);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Filter by location
app.get('/api/sensors/location/:location', async (req, res) => {
  try {
    const sensors = await Sensor.find({ location: req.params.location });
    res.json(sensors);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});