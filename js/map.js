
// Center the map around Illinois College
const map = L.map("campusMap");

// OpenStreetMap tiles
L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
}).addTo(map);

// Main student destinations on campus
// Coordinates are approximate building locations based on the official campus map.
const locations = [
    {
        name: "Caine Student Center",
        description: "Student organizations, campus activities, and the IC Store.",
        coordinates: [39.72946653018282, -90.24679876863927]
    },
    {
        name: "Cummings Dining Hall",
        description: "The main campus dining hall, located in the Caine Student Center.",
        coordinates: [39.72911585176507, -90.24726010859034]
    },
    {
        name: "Schewe Library",
        description: "Study spaces, research resources, and library services.",
        coordinates: [39.731250499467414, -90.24614221569882]
    },
    {
        name: "Bruner Fitness and Recreation Center",
        description: "Campus fitness, recreation, and athletic facilities.",
        coordinates: [39.728502360490175, -90.247133983681]
    },
    {
        name: "Baxter Hall",
        description: "Student services, classrooms, and the College Avenue sub shop.",
        coordinates: [39.73062962540991, -90.24715942802273]
    },
    {
        name: "Kirby Learning Center",
        description: "Classrooms, faculty offices, and academic resources.",
        coordinates: [39.73082558868818, -90.24664444389111]
    }
];

// Add markers and create the location list
const locationList = document.getElementById("locationList");
const markerBounds = [];

locations.forEach(function(location) {
    const marker = L.marker(location.coordinates).addTo(map);

    marker.bindPopup(
        `<strong>${location.name}</strong><br>${location.description}`
    );

    markerBounds.push(location.coordinates);

    const listItem = document.createElement("li");
    const button = document.createElement("button");

    button.textContent = location.name;
    button.className = "btn btn-link";

    button.addEventListener("click", function() {
        map.setView(location.coordinates, 18);
        marker.openPopup();
    });

    listItem.appendChild(button);
    locationList.appendChild(listItem);
});

// Zoom the map to include all locations
map.fitBounds(markerBounds, {
    padding: [30, 30]
});
