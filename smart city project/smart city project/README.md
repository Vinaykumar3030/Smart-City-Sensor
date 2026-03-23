# Smart City IoT Sensor Monitoring System

This project implements a smart city IoT sensor monitoring system using Node.js, Express, and MongoDB. It allows storing sensor data and performing various queries for monitoring and decision-making.

## Features

- Store IoT sensor data (ID, location, temperature, humidity, status)
- Filter sensors by high temperature (>30°C), faulty status, or location
- Sort sensor data by temperature (high to low) or by timestamp (newest first)
- Limit results for real-time dashboards (top 5 or top 10 by temperature)
- Web-based dashboard for easy access
- View all sensors in the main dashboard

## Prerequisites

- Node.js (v14 or higher)
- MongoDB (running on localhost:27017)

## Installation

1. Clone or download the project files
2. Install dependencies:
   ```
   npm install
   ```

## Running the Application

1. Start MongoDB on your local machine
2. Start the server:
   ```
   npm start
   ```
   Or for development with auto-restart:
   ```
   npm run dev
   ```
3. Open your browser and go to `http://localhost:3000`

## Usage

1. From the main dashboard, click "Insert Sample Data" to populate the database with sample sensor readings
2. Use the different pages to filter, sort, and limit sensor data:
   - **Filter Sensors**: View sensors with high temperature (>30°C), faulty status, or filter by specific location
   - **Sort Data**: Sort all sensors by temperature (high to low) or by timestamp (newest first)
   - **Top Results**: View top 5 or top 10 sensors by temperature
   - **View All Sensors**: See all sensor data directly from the main dashboard

## API Endpoints

- `POST /api/sensors` - Insert sensor data (single or array)
- `GET /api/sensors` - Get all sensors
- `GET /api/sensors/filter/high-temp` - Get sensors with temperature > 30°C
- `GET /api/sensors/filter/faulty` - Get sensors with faulty status
- `GET /api/sensors/location/:location` - Get sensors by location
- `GET /api/sensors/sort/temperature` - Get sensors sorted by temperature (descending)
- `GET /api/sensors/sort/time` - Get sensors sorted by timestamp (newest first)
- `GET /api/sensors/limit/5` - Get top 5 sensors by temperature
- `GET /api/sensors/limit/10` - Get top 10 sensors by temperature
- `GET /api/sensors/filter/high-temp` - Filter sensors with temperature > 30°C
- `GET /api/sensors/filter/faulty` - Filter faulty sensors
- `GET /api/sensors/sort/temperature` - Sort by temperature (descending)
- `GET /api/sensors/sort/time` - Sort by timestamp (descending)
- `GET /api/sensors/limit/5` - Top 5 sensors by temperature
- `GET /api/sensors/limit/10` - Top 10 sensors by temperature
- `GET /api/sensors/location/:location` - Filter by location

## Database Schema

Each sensor document contains:
- `sensorId`: String (unique identifier)
- `location`: String (sensor location)
- `temperature`: Number (in Celsius)
- `humidity`: Number (percentage)
- `status`: String ('active' or 'faulty')
- `timestamp`: Date (automatically set)</content>
<parameter name="filePath">d:\smart city project\README.md