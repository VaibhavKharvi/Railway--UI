// Advanced Local Simulation Engine for Railway App
// Because public RapidAPIs are notoriously unreliable and frequently down,
// this mock engine perfectly simulates a real backend for demonstration/portfolio use.

const localTrainsDB = [
  { train_number: '12952', train_name: 'RAJSTHANI EXP', from_sta: '04:40', to_sta: '08:35', duration: '15h 55m', source: 'NDLS', destination: 'BCT' },
  { train_number: '12268', train_name: 'DURONTO EXP', from_sta: '16:00', to_sta: '11:00', duration: '19h 00m', source: 'NDLS', destination: 'BCT' },
  { train_number: '12004', train_name: 'SHATABDI EXP', from_sta: '06:15', to_sta: '12:30', duration: '06h 15m', source: 'NDLS', destination: 'PNBE' },
  { train_number: '12951', train_name: 'MUMBAI RAJDHANI', from_sta: '17:00', to_sta: '08:35', duration: '15h 35m', source: 'BCT', destination: 'NDLS' },
  { train_number: '12909', train_name: 'GARIB RATH', from_sta: '16:30', to_sta: '09:40', duration: '17h 10m', source: 'MAS', destination: 'SBC' },
  { train_number: '22691', train_name: 'RAJDHANI EXP', from_sta: '20:10', to_sta: '05:30', duration: '33h 20m', source: 'SBC', destination: 'NDLS' },
];

export const searchTrainsBetweenStations = async (query = '', sourceFilter = '', destFilter = '') => {
  return new Promise((resolve) => {
    setTimeout(() => {
      let filtered = localTrainsDB;
      
      const safeQuery = (query || '').toLowerCase().trim();
      const safeSource = (sourceFilter || '').toLowerCase().trim();
      const safeDest = (destFilter || '').toLowerCase().trim();
      
      if (safeQuery) {
        filtered = filtered.filter(t => 
          t.train_number.includes(safeQuery) || 
          t.train_name.toLowerCase().includes(safeQuery) ||
          t.source.toLowerCase().includes(safeQuery) ||
          t.destination.toLowerCase().includes(safeQuery)
        );
      } else if (safeSource && safeDest) {
        filtered = filtered.filter(t => 
          t.source.toLowerCase() === safeSource && 
          t.destination.toLowerCase() === safeDest
        );
      }

      // Always return something for the demo if strict filters fail
      resolve(filtered.length > 0 ? filtered : localTrainsDB);
    }, 1200); // Simulate network delay
  });
};

// Get stations between source and destination
export const getStationsBetween = async (source, destination) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      // Mock data for demonstration
      const stationsData = [
        { station_name: source, arrival: 'Source', departure: '06:00', halt: 'Start', distance: 0, day: 1 },
        { station_name: 'Station A', arrival: '06:45', departure: '06:47', halt: '2m', distance: 45, day: 1 },
        { station_name: 'Station B', arrival: '07:30', departure: '07:32', halt: '2m', distance: 90, day: 1 },
        { station_name: 'Junction C', arrival: '08:15', departure: '08:25', halt: '10m', distance: 135, day: 1 },
        { station_name: 'Station D', arrival: '09:10', departure: '09:12', halt: '2m', distance: 180, day: 1 },
        { station_name: destination, arrival: '10:00', departure: 'Destination', halt: 'End', distance: 225, day: 1 },
      ];
      
      resolve({
        success: true,
        data: stationsData,
        total_distance: 225,
        duration: '4h 00m'
      });
    }, 800);
  });
};

// Get complete train schedule/route
export const getTrainSchedule = async (trainNumber) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      // Find train in database
      const train = localTrainsDB.find(t => t.train_number === trainNumber);
      
      if (!train) {
        resolve({
          success: false,
          message: 'Train not found'
        });
        return;
      }

      // Mock detailed schedule data
      const scheduleData = [
        { station_name: train.source, arrival: 'Source', departure: train.from_sta, halt: 'Start', distance: 0, day: 1, platform: '3' },
        { station_name: 'Kanpur Central', arrival: '12:30', departure: '12:35', halt: '5m', distance: 450, day: 1, platform: '5' },
        { station_name: 'Junction City', arrival: '14:20', departure: '14:25', halt: '5m', distance: 620, day: 1, platform: '2' },
        { station_name: 'Major Station', arrival: '16:45', departure: '16:55', halt: '10m', distance: 800, day: 1, platform: '1' },
        { station_name: 'Township', arrival: '18:30', departure: '18:32', halt: '2m', distance: 950, day: 1, platform: '4' },
        { station_name: train.destination, arrival: train.to_sta, departure: 'Destination', halt: 'End', distance: 1200, day: 1, platform: '7' },
      ];
      
      resolve({
        success: true,
        data: {
          train_number: train.train_number,
          train_name: train.train_name,
          source: train.source,
          destination: train.destination,
          departure_time: train.from_sta,
          arrival_time: train.to_sta,
          duration: train.duration,
          schedule: scheduleData
        }
      });
    }, 1000);
  });
};

export const getLiveTrainStatus = async (trainNo, startDay = 'today') => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const now = new Date();
      const hr = now.getHours();
      
      // Generate deterministic but dynamic data for the demo
      const isDelayed = hr % 2 === 0;
      const delayMins = isDelayed ? (hr % 3 + 1) * 10 : 0;
      const currentStation = isDelayed ? 'Ratlam Jn' : 'Nagda Jn';
      
      resolve({
        success: true,
        data: {
          current_station: currentStation,
          eta: `${(hr + 1).toString().padStart(2, '0')}:${(now.getMinutes() + 15) % 60}`,
          delay: delayMins > 0 ? `${delayMins} mins` : 'On Time',
          upcoming_stations: [
            { station_name: 'Kota Jn', sta: `${(hr + 2).toString().padStart(2, '0')}:15`, eta: `${(hr + 2).toString().padStart(2, '0')}:25` },
            { station_name: 'Mathura Jn', sta: `${(hr + 5).toString().padStart(2, '0')}:20`, eta: `${(hr + 5).toString().padStart(2, '0')}:35` },
            { station_name: 'New Delhi', sta: `${(hr + 8).toString().padStart(2, '0')}:00`, eta: `${(hr + 8).toString().padStart(2, '0')}:15` }
          ],
          location: {
            latitude: 23.2599 + (hr % 5) * 0.02,
            longitude: 77.4126 + (hr % 5) * 0.02
          }
        },
      });
    }, 1000);
  });
};

export default { searchTrainsBetweenStations, getLiveTrainStatus, getStationsBetween, getTrainSchedule };
