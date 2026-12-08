
const getname = async () => {

    // Get HTML elements

    const input = document.getElementById("place").value.trim();

    const display = document.getElementById("result");

    const error = document.getElementById("error");

    const loading = document.getElementById("loading");

    const button = document.getElementById("btn");


    // Clear previous results

    error.innerText = "";

    display.innerHTML = "";

    loading.innerText = "";


    // Check empty input

    if (!input) {

        error.innerText = "Please enter a city name!";

        return;

    }


    try {

        button.disabled = true;

        loading.innerText = "Fetching weather information...";


        // OpenWeatherMap API key

        const API_KEY = "9632b272f9cf9c8cdbfa4d1578942bcf";


        // Fetch weather information

        const response = await fetch(
            `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(input)}&appid=${API_KEY}&units=metric`
        );


        const res = await response.json();


        // Check API response

        if (!response.ok) {

            if (response.status === 401) {

                error.innerText = "Invalid API key. Please check your API key!";

            }

            else if (response.status === 404) {

                error.innerText = "City not found! Please try another city.";

            }

            else if (response.status === 429) {

                error.innerText = "Too many requests. Try again later!";

            }

            else {

                error.innerText = "Unable to fetch weather information!";

            }

            return;

        }


        // Get weather icon

        const icon = res.weather[0].icon;


        // Display weather information

        display.innerHTML = `

            <div class="weather-main">

                <div class="d-flex justify-content-between align-items-center flex-wrap">

                    <div>

                        <p class="city-name mb-2">

                            📍 ${res.name}, ${res.sys.country}

                        </p>

                        <p class="weather-description">

                            ${res.weather[0].description}

                        </p>

                    </div>


                    <img
                        src="https://openweathermap.org/img/wn/${icon}@2x.png"
                        class="weather-icon"
                        alt="Weather icon"
                    >

                </div>


                <div class="text-center mt-3">

                    <h1 class="weather-temperature">

                        ${Math.round(res.main.temp)}°

                    </h1>


                    <p class="weather-description mt-2">

                        Feels like ${Math.round(res.main.feels_like)}°C

                    </p>

                </div>


                <div class="weather-details">


                    <div class="detail-card">

                        <p>💧 Humidity</p>

                        <h4>${res.main.humidity}%</h4>

                    </div>


                    <div class="detail-card">

                        <p>💨 Wind Speed</p>

                        <h4>${res.wind.speed} m/s</h4>

                    </div>


                    <div class="detail-card">

                        <p>🌡️ Pressure</p>

                        <h4>${res.main.pressure} hPa</h4>

                    </div>


                    <div class="detail-card">

                        <p>👁️ Visibility</p>

                        <h4>${(res.visibility / 1000).toFixed(1)} km</h4>

                    </div>


                </div>

            </div>

        `;


    }

    catch (err) {

        error.innerText = "Something went wrong. Please try again.";

        console.log(err);

    }

    finally {

        loading.innerText = "";

        button.disabled = false;

    }

};


// Search using Enter key

document.getElementById("place").addEventListener("keydown", (event) => {

    if (event.key === "Enter") {

        getname();

    }

});
