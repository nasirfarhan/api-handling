document.addEventListener("DOMContentLoaded" , ()=>{
    const cityInput = document.getElementById("city-input")
    const getWeatherBtn = document.getElementById("get-weather-btn")
    const weatherInfo= document.getElementById("weather-info")
    const cityNameDisplay = document.getElementById("city-name")
    const temperatureDisplay = document.getElementById("temperature")
    const descriptionDisplay = document.getElementById("description")
    const errorMessage = document.getElementById("error-message")

    const API_KEY = //Enter your openweather api key

    getWeatherBtn.addEventListener("click" , async()=>{
        const city = cityInput.value.trim()
        if(!city)return;//"" string is false in javascript

        try {
            const weatherData = await fetchWeatherData(city)
            displayWeatherData(weatherData)
        } catch (error) {
            showError()
        }
    })

     async function fetchWeatherData(city){
        const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
        const response = await fetch(url)
        console.log(typeof response) //Debugging code
        console.log("RESPONSE" , response) //Debugging code

        if (!response.ok){
            throw new Error("City not found") // console error
        }
        const data = await response.json()
        return data
    }
    function displayWeatherData(data){
          console.log(data)
          const{name , main,weather} = data
          cityNameDisplay.textContent = name

          weatherInfo.classList.remove("hidden")
          errorMessage.classList.add("hidden")

          temperatureDisplay.textContent = `Temperature : ${main.temp}`
          descriptionDisplay.textContent = `Description : ${weather[0].description}`
    }

    function showError(){
        weatherInfo.classList.add("hidden")
        errorMessage.classList.remove("hidden")
    }

})