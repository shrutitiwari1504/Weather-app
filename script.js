const apiKey = "a896daab7ef709e244b64398d987867b";

let lightningInterval = null;

async function searchWeather() {
  const city = document.getElementById("cityInput").value;
  if (!city) return;

  const res = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`);
  const data = await res.json();

  if (data.cod !== 200) { alert("City not found"); return; }

  document.getElementById("cityName").innerText = data.name;
  document.getElementById("temp").innerText = Math.round(data.main.temp);
  document.getElementById("weather").innerText = data.weather[0].description;
  document.getElementById("feels").innerText = Math.round(data.main.feels_like);
  document.getElementById("humidity").innerText = data.main.humidity + "%";
  document.getElementById("wind").innerText = data.wind.speed + " km/h";
  document.getElementById("date").innerText = new Date().toDateString();

  setMode(data.weather[0].main);
}

function setMode(mode) {
  // --- RESET EVERYTHING ---
  if (lightningInterval) clearInterval(lightningInterval);
  document.getElementById("rain").innerHTML = "";
  document.getElementById("snow").innerHTML = "";
  document.getElementById("sun-glare").style.opacity = "0";
  document.getElementById("cloud-layer").style.opacity = "0";
  
  const oldFlash = document.querySelector(".thunder-flash");
  if (oldFlash) oldFlash.remove();

  // --- APPLY WEATHER MODES ---
  if (mode === "Clear") {
    document.body.style.background = "linear-gradient(to bottom, #4facfe, #00f2fe)";
    document.getElementById("sun-glare").style.opacity = "1";
  } 
  
  else if (mode === "Clouds") {
    document.body.style.background = "linear-gradient(to bottom, #757f9a, #d7dde8)";
    document.getElementById("cloud-layer").style.opacity = "0.8";
  }

  else if (mode === "Thunderstorm") {
    document.body.style.background = "#1a1a2e";
    createRain(150); 
    
    const flash = document.createElement("div");
    flash.className = "thunder-flash";
    document.getElementById("effects-wrapper").appendChild(flash);

    lightningInterval = setInterval(() => {
      if (Math.random() > 0.7) {
        flash.style.opacity = "0.5";
        setTimeout(() => flash.style.opacity = "0", 100);
        setTimeout(() => {
             flash.style.opacity = "0.7";
             setTimeout(() => flash.style.opacity = "0", 50);
        }, 150);
      }
    }, 3000);
  }

  else if (mode === "Rain") {
    document.body.style.background = "#203a43";
    createRain(100);
  } 

  else if (mode === "Snow") {
    document.body.style.background = "#83a4d4";
    createSnow(50);
  }
}

function createRain(count) {
  const container = document.getElementById("rain");
  for (let i = 0; i < count; i++) {
    const drop = document.createElement("div");
    drop.className = "rain-drop";
    drop.style.left = Math.random() * 100 + "vw";
    drop.style.animationDuration = Math.random() * 0.5 + 0.5 + "s";
    drop.style.animationDelay = Math.random() * 2 + "s";
    container.appendChild(drop);
  }
}

function createSnow(count) {
  const container = document.getElementById("snow");
  for (let i = 0; i < count; i++) {
    const flake = document.createElement("div");
    flake.className = "snowflake";
    flake.innerHTML = "❄";
    flake.style.left = Math.random() * 100 + "vw";
    flake.style.fontSize = Math.random() * 10 + 10 + "px";
    flake.style.animationDuration = Math.random() * 3 + 2 + "s";
    container.appendChild(flake);
  }
}
