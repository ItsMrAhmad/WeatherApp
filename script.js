const apiKey = "506288c6f998e63454517efeb5c2ff2f";  

const searchBtn = document.getElementById("searchBtn");
const cityInput = document.getElementById("cityInput");

searchBtn.addEventListener("click", fetchWeather);

cityInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") fetchWeather();
});

searchBtn.addEventListener("click", fetchWeather);

async function fetchWeather() {
  const city = cityInput.value.trim();

  if (!city) {
    alert("Please enter a city name");
    return;
  }

  const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

  try {
    const response = await fetch(url);

    if (!response.ok) {
      throw new Error("Check your spellings 😭");
    }

    const data = await response.json();

    displayWeather(data);

  } catch (error) {
    alert(error.message);
  }
  
}

function displayWeather(data) {
  document.getElementById("weatherResult").classList.remove("hidden");

  document.getElementById("cityName").textContent =
    `${data.name}, ${data.sys.country}`;

  document.getElementById("temperature").textContent =
    `🌡 Temp: ${data.main.temp}°C`;

  document.getElementById("description").textContent =
    `🌥 Condition: ${data.weather[0].description}`;

  document.getElementById("humidity").textContent =
    `💧 Humidity: ${data.main.humidity}%`;

  document.getElementById("wind").textContent =
    `🌬 Wind: ${data.wind.speed} m/s`;

    const icon = data.weather[0].icon;
const img = `https://openweathermap.org/img/wn/${icon}@2x.png`;

document.getElementById("weatherIcon").src = img;
}
