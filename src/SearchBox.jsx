import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import { useState } from 'react';
import "./SearchBox.css"
export default function SearchBox({updateInfo}){
    let[city ,setCity] = useState("");  //define state variable for form
    let[error,setError] = useState(false);
    const API_URL = "https://api.openweathermap.org/data/2.5/weather"
    const API_KEY = import.meta.env.VITE_OPENWEATHER_API_KEY;

    let getWeatherInfo = async () =>{
        try{
          let response = await fetch(
            `${API_URL}?q=${city}&appid=${API_KEY}&units=metric`
        );
        let JsonResponse = await response.json();
        console.log(JsonResponse);
        let result = {
            city:JsonResponse.name,
            temp: JsonResponse.main.temp,
            tempMin : JsonResponse.main.temp_min,
            tempMax : JsonResponse.main.temp_max,
            humidity: JsonResponse.main.humidity,
            feelsLike : JsonResponse.main.feels_like,
            weather :JsonResponse.weather[0].description
        }
        console.log(result);
        return result;
        }catch(err){
           throw err;
        }
        
    }

    let handleChange = (event) =>{   //take the city value as input
      setCity(event.target.value);  
    };

    let handleSubmit =async(event) =>{  //on submit the city name it will take that value
        try{
        event.preventDefault();
        console.log(city);
        setCity("");
        let newInfo = await getWeatherInfo();
        updateInfo(newInfo);
        }catch(err){
            setError(true)
        }
    }

    return(
        <div className="SearchBox">
            <form onSubmit={handleSubmit}>
            <TextField id="city" 
            label="City Name" 
            variant="standard" 
            value={city} required
            onChange={handleChange}/>
            <br></br>
            <br></br>
            <Button variant="contained"type="submit">Search</Button>
            {error && <p style={{color:"red"}}><b>No such place in our API</b></p>}
            </form>
        </div>
    )
}