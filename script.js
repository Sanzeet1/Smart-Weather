const apiKey="9eb82cc57c7eee4e42600d033256c348";
let chart;

// ⭐ Save Search History
function saveHistory(city){

let history=JSON.parse(localStorage.getItem("cities"))||[];

if(!history.includes(city)){
history.push(city);
localStorage.setItem("cities",JSON.stringify(history));
}

showHistory();
}

function showHistory(){

const history=JSON.parse(localStorage.getItem("cities"))||[];

document.getElementById("history").innerHTML=
history.map(c=>`<button onclick="quickSearch('${c}')">${c}</button>`).join("");
}

function quickSearch(city){
document.getElementById("cityInput").value=city;
getWeather();
}

// ⭐ Get Weather
async function getWeather(){

const city=document.getElementById("cityInput").value;

if(!city) return;

saveHistory(city);

const url=
`https://api.openweathermap.org/data/2.5/forecast?q=${city}&units=metric&appid=${apiKey}`;

const res=await fetch(url);
const data=await res.json();

showWeather(data);
hourlyChart(data);
loadMap(data.city.coord.lat,data.city.coord.lon);
}

// ⭐ Weather Display
function showWeather(data){

const current=data.list[0];

document.getElementById("weatherBox").innerHTML=`
<h2>${data.city.name}</h2>
<h1>${current.main.temp}°C</h1>
<p>${current.weather[0].description}</p>
`;
}

// ⭐ Hourly Chart
function hourlyChart(data){

const temps=data.list.slice(0,8).map(i=>i.main.temp);
const labels=data.list.slice(0,8).map(i=>i.dt_txt.split(" ")[1]);

if(chart) chart.destroy();

chart=new Chart(document.getElementById("hourlyChart"),{
type:"line",
data:{
labels:labels,
datasets:[{
label:"Hourly Temperature",
data:temps
}]
}
});
}

// ⭐ Weather Map
function loadMap(lat,lon){

const map=L.map('map').setView([lat,lon],10);

L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png').addTo(map);

L.marker([lat,lon]).addTo(map);
}

// ⭐ AI Chatbot
function chatBot(){

const question=document.getElementById("chatInput").value;

let answer="";

if(question.includes("rain"))
answer="Carry umbrella ☔";

else if(question.includes("hot"))
answer="Stay hydrated 🥤";

else
answer="Weather looks normal today 🌤";

document.getElementById("chatResponse").innerText=answer;
}

// Load history on start
showHistory();
