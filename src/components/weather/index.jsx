import { useEffect, useState } from "react";
import Search from "../search";

export default function Weather() {
    const [search, setSearch] = useState("")
    const [loading, setLoading] = useState(false)
    const [weatherData, setWeatherData] = useState(null)

    async function fetchWeatherData(param) {
        setLoading(true)
        try {
            const response = await fetch(
                `https://api.openweathermap.org/data/2.5/weather?q=${param}&appid=ebde4adc7fb5d7ad3ad4e8d00c9c07d5`
            )

            const data = await response.json()
            if (data) {
                setWeatherData(data)
                setLoading(false)
            }
        } catch (e) {
            setLoading(false)
            console.log(e)
        }
    }

    async function handleSearch() {
        fetchWeatherData(search)
    }

    function getCurrentData() {
        return new Date().toLocaleDateString("en-us", {
            weekday: "long",
            month: "long",
            day: "numeric",
            year: "numeric",
        })
    }

    useEffect(() => {
        const get = async () => {
            await fetchWeatherData("Mumbai")
        }
        get()
    }, [])

    console.log(weatherData)

    return (
        <div>
            <Search
            search={search} 
            setSearch={setSearch}
            handleSearch={handleSearch}
            />
            {
                loading ? (
                    <div className="loading">Loading...</div>
                ) : (
                    <div>
                        <div className="city-name">
                            <h2>
                                {weatherData?.name}, <span>{weatherData?.sys?.country}</span>
                            </h2>
                        </div>
                        <div className="date">
                            <span>{getCurrentData()}</span>
                        </div>
                        <div className="temp">{Math.round(weatherData?.main?.temp - 273.15)}</div>
                        <p>
                            {weatherData && weatherData.weather && weatherData.weather[0] 
                            ? weatherData.weather[0].description
                        : ""}
                        </p>
                        <div className="weather-info">
                            <div className="column">
                                <div>
                                    <p className="wind">{weatherData?.wind?.speed}</p>
                                    <p>Wind Speed</p>
                                </div>
                            </div>
                            <div className="column">
                                <div>
                                    <p className="humidity">{weatherData?.main?.humidity}%</p>
                                    <p>Humidity</p>
                                </div>
                            </div>
                        </div>
                    </div>
                )
            }

        </div>
    )
}