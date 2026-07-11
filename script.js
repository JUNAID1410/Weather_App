
const apiKey = "2e82d02e039e90bb585ffe5ca851b0be";
let input = document.getElementById("input-el");
const city = input.value;
const searchBtn = document.getElementById("searchBTN");
const degrees = document.getElementById("degrees");
const image =document.getElementById("icons");
let area = document.getElementById("city");
const condition = document.getElementById("condition");
const humidity = document.getElementById("humidity");
const wind = document.getElementById("wind");
const feels = document.getElementById("feels-like");
let icon = document.getElementById("icons");
const apiUrl = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;
searchBtn.addEventListener("click", getWeather);


async function getWeather(){

    let input = document.getElementById("input-el");
    const city = input.value;
    let icon = document.getElementById("icons");
    const condition = document.getElementById("condition");
    const humidity = document.getElementById("humidity");
    const wind = document.getElementById("wind");
    const feels = document.getElementById("feels-like");
    const apiUrl = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;
    const response = await fetch(apiUrl);
    const data = await response.json();
    // console.log(data);
    degrees.textContent = data.main.temp+ "°C";
    area.textContent = data.name;
    condition.textContent = data.weather[0].description
    icon.innerHTML = `<img src="https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png" alt="" width="150px">`;
    humidity.textContent=`${data.main.humidity}Rh`
    wind.textContent=`${data.wind.speed} km/hr`
    feels.textContent=`${data .main.feels_like}°C`

}