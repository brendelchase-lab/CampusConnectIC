
// Open-Meteo Weather API
// Retrieves current weather for Jacksonville, Illinois.

async function getWeather() {

    const weatherDisplay = document.getElementById("weather");

    if (!weatherDisplay) return;

    const latitude = 39.733;
    const longitude = -90.229;

    const url = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,weather_code`;

    try {

        const response = await fetch(url);
        const data = await response.json();

        const temperature = data.current.temperature_2m;
        const humidity = data.current.relative_humidity_2m;

        weatherDisplay.textContent =
            `Temperature: ${temperature}°C | Humidity: ${humidity}%`;

    } catch (error) {

        weatherDisplay.textContent = "Unable to retrieve weather.";
        console.error(error);

    }
}

// Run weather function on the homepage
getWeather();


