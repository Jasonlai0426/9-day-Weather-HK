//https://data.weather.gov.hk/weatherAPI/opendata/weather.php?dataType=fnd&lang=en)

async function getdata() {
  let url =
    "https://data.weather.gov.hk/weatherAPI/opendata/weather.php?dataType=fnd&lang=en";

  let res = await fetch(url);
  //   console.log(res);
  const result = await res.json();
  // let dataElement = document.getElementById("data");
  // dataElement.innerHTML = ""; // make data = ""

  for (let i = 0; i < result.weatherForecast.length; i++) {
    // console.log(result.weatherForecast[i].forecastDate);
    const forecastDate = result.weatherForecast[i].forecastDate;
    const getmaxTemp = result.weatherForecast[i].forecastMaxtemp.value;
    const getminTemp = result.weatherForecast[i].forecastMintemp.value;
    // use for loop create button
    // let button = document.createElement("button");
    // button.textContent = forecastDate; //整每個日期出來個制
    // button.style.display = "block";
    console.log(result.weatherForecast[i].ForecastIcon);
    // 當我禁某個制 會發生既事
    // button.onclick = function () {
    //   document.getElementById(
    //     "maxtemp"
    //   ).innerHTML = `Max Temperature: ${getmaxTemp}°C`;
    //   document.getElementById(
    //     "mintemp"
    //   ).innerHTML = `Min Temperature: ${getminTemp}°C`;
    // };
    // 將個制加入DOM
    // dataElement.appendChild(button);
  }
}

getdata();
