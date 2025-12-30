import https from "https";
import { DAYS, NEWS_URL, WEATHER_URL } from "./variables";

function fetchJson(url: string): Promise<any> {
  return new Promise((resolve, reject) => {
    https.get(url, res => {
      let data = "";
      res.on("data", chunk => (data += chunk));
      res.on("end", () => resolve(JSON.parse(data)));
    }).on("error", reject);
  });
}

async function runDashboard() {
  try {
    const [weather, news] = await Promise.all([
      fetchJson(WEATHER_URL),
      fetchJson(NEWS_URL)
    ]);

    const randomIndex = Math.floor(Math.random()*10);
    const dateToday = new Date(Date.now()).toLocaleString("en-ZA", 
      {
        dateStyle: "medium",
        timeStyle: "short"
      });

     console.log(
      "Weather(Pretoria):\n",
      `Day : ${DAYS[weather.current_weather.is_day]}  ,  ${dateToday}\n
      \tTemp(°C) :${weather.current_weather.temperature}\n
      \tWind Speed(km/h) :${weather.current_weather.windspeed}`
    );
    console.log(
      "News :\n",
      `\ttitle : ${ news.posts[randomIndex].title}\n`
    )
  } catch (err) {
    console.error("Failed to fetch data:", err);
  }
}

runDashboard();
