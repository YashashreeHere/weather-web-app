const API_KEY = "a530202a23ea49c8be1174018252212";

function getWeather() {
    const city = document.getElementById("city").value;
    if (city === "") return;

    const url = `https://api.weatherapi.com/v1/forecast.json?key=${API_KEY}&q=${city}&days=5&aqi=no&alerts=no`;

    fetch(url)
        .then(res => res.json())
        .then(data => {
            showCurrent(data);
            showForecast(data.forecast.forecastday);
        })
        .catch(() => alert("City not found"));
}

function showCurrent(data) {
    document.getElementById("currentWeather").innerHTML = `
        <h2>${data.location.name}, ${data.location.country}</h2>
        <img src="https:${data.current.condition.icon}">
        <p><b>${data.current.temp_c}°C</b></p>
        <p>${data.current.condition.text}</p>
        <p>Humidity: ${data.current.humidity}%</p>
        <p>Wind: ${data.current.wind_kph} km/h</p>
    `;
}

function showForecast(days) {
    document.getElementById("forecastTitle").innerText = "5-Day Forecast";
    const forecastBox = document.getElementById("forecast");
    forecastBox.innerHTML = "";

    days.forEach(day => {
        forecastBox.innerHTML += `
            <div class="day">
                <p>${day.date}</p>
                <img src="https:${day.day.condition.icon}">
                <p>${day.day.avgtemp_c}°C</p>
            </div>
        `;
    });
}
