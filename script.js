
async function getWeather() {

    let city = document.getElementById("city").value;

    
    if (city === "") {
        alert("Please enter a city name!");
        return;
    }


    let response = await fetch(
        `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1`
    );

    let data = await response.json();

    
    if (!data.results) {
        alert("City not found!");
        return;
    }

    let lat = data.results[0].latitude;
    let lon = data.results[0].longitude;


    let weatherResponse = await fetch(
        `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,relative_humidity_2m,wind_speed_10m`
    );

    let weather = await weatherResponse.json();

 
    document.getElementById("cityName").innerText = data.results[0].name;
    document.getElementById("temperature").innerText = weather.current.temperature_2m + "°C";
    document.getElementById("humidity").innerText = weather.current.relative_humidity_2m + "%";
    document.getElementById("wind").innerText = weather.current.wind_speed_10m + " km/h";
    document.getElementById("weatherStatus").innerText = "Current Weather";
}
