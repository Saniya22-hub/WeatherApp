import { useState } from "react"
import SearchBox from "./SearchBox"
import InfoBox from "./InfoBox"

export default function WeatherApp(){
    const [weatherInfo , setWeatherInfo ] = useState({
        city:"Kolkata",
        feelsLike: 35.97,
        humidity: 94,
        temp : 28.97,
        tempMax: 28.97,
        tempMin: 28.97,
        weather: "overcast clouds"
    })
    let updateInfo = (newInfo) =>{
        setWeatherInfo(newInfo);
    }
    return(
        <div style={{textAlign:"center"}}>
            <h2>Weather App by Saniya</h2>
            <SearchBox updateInfo ={updateInfo}/>
            <InfoBox info ={weatherInfo}/>
        </div>
    )
}