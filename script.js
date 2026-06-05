async function getWeather() {

    const city =
    document.getElementById("city").value;

    const apiKey =
    "5afc10c3cb719c58378551db48a3ea60";

    const url =
    `https://api.openweathermap.org/data/2.5/weather?q={city name}&appid={API key}`;

    const response =
    await fetch(url);

    const data =
    await response.json();

    document.getElementById("weather").innerHTML =
    `
    <h2>${data.name}</h2>
    <p>🌡 Temperature: ${data.main.temp} °C</p>
    <p>☁ Weather: ${data.weather[0].description}</p>
    <p>💧 Humidity: ${data.main.humidity}%</p>
    `;
}