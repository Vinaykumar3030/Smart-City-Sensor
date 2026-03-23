// Script to insert sample sensor data
const mongoose = require('mongoose');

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

async function insertSampleData() {
  await mongoose.connect('mongodb://localhost:27017/smartcity', {
    useNewUrlParser: true,
    useUnifiedTopology: true
  });

  const sampleData = [
    { sensorId: 'S001', location: 'banjara hills', temperature: 25, humidity: 60, status: 'active' },
    { sensorId: 'S002', location: 'lullu mall', temperature: 32, humidity: 70, status: 'active' },
    { sensorId: 'S003', location: 'park', temperature: 28, humidity: 55, status: 'active' },
    { sensorId: 'S004', location: 'tank bund', temperature: 35, humidity: 45, status: 'active' },
    { sensorId: 'S005', location: 'golkonda fort', temperature: 22, humidity: 80, status: 'faulty' },
    { sensorId: 'S006', location: 'beach road', temperature: 38, humidity: 40, status: 'active' },
    { sensorId: 'S007', location: 'mid max', temperature: 29, humidity: 65, status: 'active' },
    { sensorId: 'S008', location: 'victorial mall', temperature: 31, humidity: 50, status: 'active' },
    { sensorId: 'S009', location: 'zoo park road', temperature: 27, humidity: 75, status: 'faulty' },
    { sensorId: 'S010', location: 'durgam cheruvu', temperature: 24, humidity: 85, status: 'active' },
    { sensorId: 'S011', location: 'ramoji film city', temperature: 33, humidity: 55, status: 'active' },
    { sensorId: 'S012', location: 'jubilee hills', temperature: 26, humidity: 70, status: 'active' }
  ];

  try {
    await Sensor.deleteMany({});
    await Sensor.insertMany(sampleData);
    console.log('Sample data inserted successfully');
  } catch (error) {
    console.error('Error inserting data:', error);
  } finally {
    mongoose.connection.close();
  }
}

insertSampleData();