// Coordinates for Mukamira, Rwanda
const mukamiraCoords = [-1.6706, 29.5665];

// Initialize the map
const map = L.map('map').setView(mukamiraCoords, 13);

// Add OpenStreetMap tiles
L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
  attribution: '&copy; OpenStreetMap contributors'
}).addTo(map);

// Add a marker
L.marker(mukamiraCoords)
  .addTo(map)
  .bindPopup('<b>Welcome to Mukamira!</b><br>This is your hometown.')
  .openPopup();

// Add another example marker
L.marker([-1.665, 29.57])
  .addTo(map)
  .bindPopup('Another cool spot nearby!');
