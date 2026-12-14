
// Open-Meteo Weather API
// Retrieves current weather for Jacksonville, Illinois.


// Open-Meteo Weather API
// Retrieves current weather and a five-day forecast.

async function getWeather() {

    const weatherDisplay = document.getElementById("weather");
    const forecastDisplay = document.getElementById("forecast");

    if (!weatherDisplay || !forecastDisplay) return;

    const latitude = 39.733;
    const longitude = -90.229;

    const url = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m&daily=weather_code,temperature_2m_max,temperature_2m_min&temperature_unit=fahrenheit&timezone=America%2FChicago&forecast_days=5`;

    weatherDisplay.textContent = "Loading current weather...";
    forecastDisplay.textContent = "Loading forecast...";

    try {
        const response = await fetch(url);

        if (!response.ok) {
            throw new Error("Weather request failed.");
        }

        const data = await response.json();

        const current = data.current;

        // Convert weather codes into descriptions
        function getWeatherDescription(code) {

            if (code === 0) return "Clear Sky";
            if (code <= 3) return "Partly Cloudy";
            if (code <= 48) return "Foggy";
            if (code <= 57) return "Drizzle";
            if (code <= 67) return "Rain";
            if (code <= 77) return "Snow";
            if (code <= 82) return "Rain Showers";
            if (code <= 86) return "Snow Showers";
            if (code >= 95) return "Thunderstorms";

            return "Unknown Conditions";
        }

        // Display current weather
        weatherDisplay.innerHTML = `
            <p class="weather-temperature">
                ${current.temperature_2m}°F
            </p>
            <p>${getWeatherDescription(current.weather_code)}</p>
            <p>Feels Like: ${current.apparent_temperature}°F</p>
            <p>Humidity: ${current.relative_humidity_2m}%</p>
            <p>Wind Speed: ${current.wind_speed_10m} mph</p>
        `;

        // Display five-day forecast
        forecastDisplay.innerHTML = "";

        data.daily.time.forEach(function(date, index) {

            const forecastDay = document.createElement("div");
            forecastDay.className = "forecast-day";

            const formattedDate = new Date(date + "T12:00:00")
                .toLocaleDateString("en-US", {
                    weekday: "short",
                    month: "short",
                    day: "numeric"
                });

            forecastDay.innerHTML = `
                <h4>${formattedDate}</h4>
                <p>${getWeatherDescription(data.daily.weather_code[index])}</p>
                <p class="forecast-temperatures">
                    ${data.daily.temperature_2m_max[index]}° /
                    ${data.daily.temperature_2m_min[index]}°
                </p>
            `;

            forecastDisplay.appendChild(forecastDay);

        });

    } catch (error) {

        weatherDisplay.textContent = "Unable to retrieve weather.";
        forecastDisplay.textContent = "Unable to retrieve forecast.";

        console.error(error);

    }
}


// Refresh weather when the button is clicked
const refreshButton = document.getElementById("refreshWeather");

if (refreshButton) {
    refreshButton.addEventListener("click", getWeather);
}

// Run weather function on the homepage
getWeather();


// Sample Illinois College Events
// These events are fictional examples for demonstration purposes.

const campusEvents = [

    {
        name: "Spring Semester Welcome Night",
        category: "Social",
        date: "2027-01-18",
        time: "6:00 PM",
        location: "Student Center",
        description: "Meet other students, enjoy refreshments, and kick off the new semester."
    },

    {
        name: "Finals Preparation Study Night",
        category: "Academic",
        date: "2027-01-21",
        time: "7:00 PM",
        location: "Schewe Library",
        description: "Join fellow students for a group study session and academic support."
    },

    {
        name: "Campus Open Mic Night",
        category: "Arts",
        date: "2027-01-23",
        time: "7:30 PM",
        location: "Rammelkamp",
        description: "Showcase musical performances, poetry, comedy, and other talents."
    },

    {
        name: "Intramural Basketball Tournament",
        category: "Sports",
        date: "2027-01-25",
        time: "5:00 PM",
        location: "Bruner",
        description: "Participate in a friendly basketball tournament with other students."
    },

    {
        name: "Resume and Career Workshop",
        category: "Academic",
        date: "2027-01-27",
        time: "3:00 PM",
        location: "The Hub",
        description: "Learn how to build a resume and prepare for future job opportunities."
    },

    {
        name: "Jacksonville Community Cleanup",
        category: "Community",
        date: "2027-01-30",
        time: "10:00 AM",
        location: "Lincol Parking Lot",
        description: "Volunteer with other students to help clean and improve the local community."
    }

];


// Display campus events
function displayEvents(events) {

    const eventResults = document.getElementById("eventResults");
    const eventCount = document.getElementById("eventCount");

    // Clear previous search results
    eventResults.innerHTML = "";

    // Display number of matching events
    eventCount.textContent = events.length + " events found.";

    // Display message if no events match
    if (events.length === 0) {

        eventResults.textContent = "No events found. Try another search.";

        return;
    }

    // Create an event card for each matching event
    events.forEach(function(event) {

        const card = document.createElement("article");
        card.className = "card mb-3";

        const cardBody = document.createElement("div");
        cardBody.className = "card-body";

        const title = document.createElement("h3");
        title.className = "card-title";
        title.textContent = event.name;

        const category = document.createElement("p");
        category.textContent = "Category: " + event.category;

        const date = document.createElement("p");

        // Convert event date into a readable format
        const formattedDate = new Date(event.date + "T12:00:00")
            .toLocaleDateString("en-US", {
                month: "long",
                day: "numeric",
                year: "numeric"
            });

        date.textContent = "Date: " + formattedDate;

        const time = document.createElement("p");
        time.textContent = "Time: " + event.time;

        const location = document.createElement("p");
        location.textContent = "Location: " + event.location;

        const description = document.createElement("p");
        description.className = "card-text";
        description.textContent = event.description;

        // Add event information to the card
        cardBody.appendChild(title);
        cardBody.appendChild(category);
        cardBody.appendChild(date);
        cardBody.appendChild(time);
        cardBody.appendChild(location);
        cardBody.appendChild(description);

        card.appendChild(cardBody);

        eventResults.appendChild(card);

    });

}


// Search and filter events
function searchEvents() {

    const searchInput = document.getElementById("eventSearch").value.toLowerCase();

    const selectedCategory = document.getElementById("eventCategory").value;

    // Filter events based on search text and selected category
    const filteredEvents = campusEvents.filter(function(event) {

        const matchesSearch =
            event.name.toLowerCase().includes(searchInput) ||
            event.description.toLowerCase().includes(searchInput) ||
            event.location.toLowerCase().includes(searchInput);

        const matchesCategory =
            selectedCategory === "all" ||
            event.category === selectedCategory;

        return matchesSearch && matchesCategory;

    });

    displayEvents(filteredEvents);

}


// Connect search functionality to HTML elements
const eventSearchForm = document.getElementById("eventSearchForm");

if (eventSearchForm) {

    // Search when the form is submitted
    eventSearchForm.addEventListener("submit", function(event) {

        event.preventDefault();

        searchEvents();

    });

    // Update results when the category changes
    document.getElementById("eventCategory").addEventListener("change", searchEvents);

    // Reset search and display all events
    eventSearchForm.addEventListener("reset", function() {

        setTimeout(function() {
            displayEvents(campusEvents);
        }, 0);

    });

    // Display all events when the page first loads
    displayEvents(campusEvents);

}



