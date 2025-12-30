import https from "https";
import { WEATHER_URL, NEWS_URL,DAYS } from "./variables";


function getWeather(callback: (err: Error | null, data?: any) => void) {
  https.get(WEATHER_URL, res => {
    let data = "";
    res.on("data", chunk => (data += chunk));
    res.on("end", () => callback(null, JSON.parse(data)));
  }).on("error", err => callback(err));
}

function getNews(callback: (err: Error | null, data?: any) => void) {
  https.get(NEWS_URL, res => {
    let data = "";
    res.on("data", chunk => (data += chunk));
    res.on("end", () => callback(null, JSON.parse(data)));
  }).on("error", err => callback(err));
}

//Callback Hell 
getWeather((weatherErr, weather) => {
  if (weatherErr) return console.error(weatherErr);
  
  getNews((newsError,news)=>{
    if(newsError) return console.error(newsError);
    const randomIndex = Math.floor(Math.random()*10);
    const dateToday = new Date(Date.now()).toLocaleString("en-ZA", 
      {
        dateStyle: "medium",
        timeStyle: "short"
      });
    
    console.log(
      "Weather(Pretoria):\n",
      `Day : ${DAYS[weather.current_weather.is_day]} , ${dateToday}\n
      \tTemp(°C) :${weather.current_weather.temperature}\n
      \tWind Speed(km/h) :${weather.current_weather.windspeed}`
    );
    console.log(
      "News :\n",
      `\ttitle : ${ news.posts[randomIndex].title}\n`
    );
  })
});
