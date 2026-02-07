const mainEl = document.getElementById("main");
const cardEl = document.getElementById("card");

const inputEl = document.getElementById("weather-input");
const nameEl = document.getElementById("weather-name");
const tempEl = document.getElementById("temp-display");
const skyEl = document.getElementById("sky");

const apiHandler = async () => {
    const api = `https://api.openweathermap.org/data/2.5/weather?q=${(inputEl.value)}&units=metric&appid=0e43fbc2c0c67b9be9afcced109b11a4`
    const apiFetch = await fetch(api);
    const d = await apiFetch.json()
    nameEl.innerHTML = d.name;
    tempEl.innerHTML = `<span id="temp">${d.main?.temp}</span><span class="temp-markup">&deg;C</span>`
        if (d.name == undefined || inputEl.value == "") {
        nameEl.innerHTML = "Invalid city entered/ City not entered!"
        tempEl.innerHTML = "N/A"
        skyEl.innerHTML = "N/A"
    }
    if (d.main.temp >= 25) {
        mainEl.style.backgroundColor = "rgb(179, 0, 0)";
        cardEl.style.backgroundColor = "rgb(239, 175, 56)";
    } else {
        mainEl.style.backgroundColor = "rgb(0, 0, 110)"
        cardEl.style.backgroundColor = "#2669E2"
    }
    skyEl.innerHTML = `<span>${d.weather?.at(-1).description}</span><br />`

}

const clearInput = () => {
    inputEl.value = ""
}