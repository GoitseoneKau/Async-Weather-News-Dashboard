# Async Weather & News Dashboard

## 📌 Overview
This project demonstrates JavaScript asynchronous programming and the event loop by fetching weather data and news headlines using three async styles:
- Callbacks
- Promises
- Async/Await

## 🚀 Features
- Fetches live weather data (Open-Meteo API)
- Fetches news headlines (DummyJSON API)
- Demonstrates callback hell
- Demonstrates Promise chaining
- Uses Promise.all() and Promise.race()
- Handles errors consistently

## 🛠 Technologies
- Node.js
- TypeScript
- Built-in https module

## ▶ How to Run

```bash
npm install
npm run callback
npm run promise
npm run async
```

## 📂 Project Structure
```python
src/
├── callbackVersion.ts
├── promiseVersion.ts
├── asyncAwaitVersion.ts
```

## 📸 Sample Output

### callbackVersion

```vb
npm run callback

> async-weather-news-dashboard@1.0.0 callback
> ts-node src/callbackVersion.ts

Weather(Pretoria):
 Day : TUESDAY , 30 Dec 2025, 14:11

        Temp(°C) :21.5

        Wind Speed(km/h) :25
News :
        title : There are different types of secrets.

```


### asyncAwaitVersion

```vb
npm run async

> async-weather-news-dashboard@1.0.0 async
> ts-node src/asyncAwaitVersion.ts

Weather(Pretoria):
Day : TUESDAY  ,  30 Dec 2025, 14:10

        Temp(°C) :21.5

        Wind Speed(km/h) :25
News :
        title : All he wanted was a candy bar.

```

### promiseVersion

```vb
npm run promise

> async-weather-news-dashboard@1.0.0 promise
> ts-node src/promiseVersion.ts


=========== RACE → ===========

        News :

        title : He was an expert but not in a discipline


=========== chained(weather) → ===========
Weather(Pretoria):
 Day : TUESDAY ,  30 Dec 2025, 14:08

        Temp(°C) :21.5

        Wind Speed(km/h) :25

=========== ALL → ===========
Weather(Pretoria):
 Day : TUESDAY  ,  30 Dec 2025, 14:08

        Temp(°C) :21.5

        Wind Speed(km/h) :25
News :
        title : He was an expert but not in a discipline


=========== chained(news) → ===========
News :
 title : He was an expert but not in a discipline

```