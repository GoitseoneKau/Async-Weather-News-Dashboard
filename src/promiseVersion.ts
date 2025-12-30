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

const weatherPromise = fetchJson(WEATHER_URL);

const newsPromise = fetchJson(NEWS_URL);

const randomIndex = Math.floor(Math.random()*10)
const dateToday = new Date(Date.now()).toLocaleString("en-ZA", 
      {
        dateStyle: "medium",
        timeStyle: "short"
      });

// Sequential
weatherPromise
  .then(weather => {
    console.log("\n=========== chained(weather) → ===========");
    console.log(
      "Weather(Pretoria):\n",
      `Day : ${DAYS[weather.current_weather.is_day]} ,  ${dateToday}\n
      \tTemp(°C) :${weather.current_weather.temperature}\n
      \tWind Speed(km/h) :${weather.current_weather.windspeed}`
    );
    return newsPromise;
  })
  .then(news => {
     console.log("\n=========== chained(news) → ===========")
    console.log(
      "News :\n",
      `title : ${ news.posts[randomIndex].title}\n`
    )
  }).catch(console.error);

// Parallel
Promise.all([weatherPromise, newsPromise]).then(([weather, news]) => {
  console.log("\n=========== ALL → ===========");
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
});

//Fastest response
Promise.race([weatherPromise, newsPromise]).then(result => {
  let data=""

    if("posts" in result){
      data = `\n
        News : \n
        title : ${ result.posts[randomIndex].title}\n`;
    }
    if("current_weather" in result){
      data = `\n
      Weather(Pretoria):
      \tDay : ${DAYS[result.current_weather.is_day]}  ,  ${dateToday}\n
      \tTemp(°C) :${result.current_weather.temperature}\n
      \tWind Speed(km/h) :${result.current_weather.windspeed}`
    }
  console.log("\n=========== RACE → ===========", data);
});
