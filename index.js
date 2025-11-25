async function getWeather() {
  const key = document.getElementById("apikey").value.trim();
  const city = document.getElementById("cityInput").value.trim();
  const box = document.getElementById("weather");

  if (!key) return alert("Enter API key!");
  if (!city) return alert("Enter city name!");

  const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${key}&units=metric`;

  try {
    const res = await fetch(url);
    const data = await res.json();

    if (data.cod !== 200) {
      box.innerHTML = "<p>City not found</p>";
      return;
    }

    box.innerHTML = `
      <h3>${data.name}, ${data.sys.country}</h3>
      <p><b>Temperature:</b> ${data.main.temp} °C</p>
      <p><b>Humidity:</b> ${data.main.humidity}%</p>
      <p><b>Weather:</b> ${data.weather[0].main}</p>
    `;
  } catch (err) {
    box.innerHTML = "<p>Error fetching data</p>";
  }
}
