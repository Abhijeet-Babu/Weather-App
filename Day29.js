const button = document.querySelector("button");
const input = document.getElementById("location");
const weatherInfo = document.getElementById("weatherInfo");

button.addEventListener("click", getWeather);

// Enter key support
input.addEventListener("keypress", (e) => {
    if (e.key === "Enter") {
        getWeather();
    }
});

async function getWeather() {

    const place = input.value.trim();

    if (!place) {
        weatherInfo.innerHTML = "Please enter a city name";
        return;
    }

    weatherInfo.innerHTML = "Loading...";

    try {

        const response = await fetch(
            `https://api.weatherapi.com/v1/current.json?key=6fed8aa5285c429dad2184711261602&q=${place}&aqi=yes`
        );

        if (!response.ok) {
            throw new Error("City not found");
        }

        const data = await response.json();

        weatherInfo.innerHTML = `
            <h2>${data.location.name}, ${data.location.country}</h2>

            <img src="https:${data.current.condition.icon}" alt="weather icon">

            <p>🌡 Temperature: ${data.current.temp_c} °C</p>

            <p>🤗 Feels Like: ${data.current.feelslike_c} °C</p>

            <p>💧 Humidity: ${data.current.humidity}%</p>

            <p>🌬 Wind Speed: ${data.current.wind_kph} km/h</p>

            <p>☁ Condition: ${data.current.condition.text}</p>

            <p>🕒 Local Time: ${data.location.localtime}</p>
        `;

    } catch (error) {

        weatherInfo.innerHTML = `
            <p style="color:red;">
                City not found or network error
            </p>
        `;

        console.log(error);
    }
}