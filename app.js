const apikey = //"your api key from openweathermap || api key dari openweathermap "https://openweathermap.org"";

const weatherDataEl = document.getElementById("weather-data");

const cityInputEl = document.getElementById("city-input");

const formEl = document.querySelector("form");

const bgEL = document.querySelector("body")

formEl.addEventListener("submit", (event) => {
  event.preventDefault();
  const cityValue = cityInputEl.value;
  getWeatherData(cityValue);
});

async function getWeatherData(cityValue) {
  try {
    const response = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${cityValue}&appid=${apikey}&units=metric`
    );

    if (!response.ok) {
      throw new Error("Network response was not ok");
    }

    const data = await response.json();

    const temperature = Math.round(data.main.temp);

    const description = data.weather[0].description;

    const icon = data.weather[0].icon;

    const details = [
      `Feels like: ${Math.round(data.main.feels_like)}`,
      `Humidity: ${data.main.humidity}%`,
      `Wind speed: ${data.wind.speed} m/s`,
    ];

const weatherMain = data.weather[0].main;

if (weatherMain === "Clear") {
  document.body.style.background = "linear-gradient(to right, #fceabb, #f8b500)";
} else if (weatherMain === "Clouds") {
  document.body.style.background = "linear-gradient(to right, #bdc3c7, #2c3e50)";
} else if (weatherMain === "Rain") {
  document.body.style.background = "linear-gradient(to right, #4b79a1, #283e51)";
} else if (weatherMain === "Snow") {
  document.body.style.background = "linear-gradient(to right, #e6dada, #274046)";
} else {
  document.body.style.background = "#1e293b";
}


    weatherDataEl.querySelector(
      ".icon"
    ).innerHTML = `<img src="http://openweathermap.org/img/wn/${icon}.png" alt="Weather Icon">`;
    weatherDataEl.querySelector(
      ".temperature"
    ).textContent = `${temperature}°C`;
    weatherDataEl.querySelector(".description").textContent = description;

    weatherDataEl.querySelector(".details").innerHTML = details
      .map((detail) => `<div>${detail}</div>`)
      .join("");
  } catch (error) {
    weatherDataEl.querySelector(".icon").innerHTML = "";
    weatherDataEl.querySelector(".temperature").textContent = "";
    weatherDataEl.querySelector(".description").textContent =
      "An error happened, please try again later";

    weatherDataEl.querySelector(".details").innerHTML = "";
  }
}
