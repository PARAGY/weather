import React ,{ useEffect, useState } from 'react'
const Weathercard = ({ tempInfo }) => {
const [weatherState, setWeatherState] = useState("");
<div className='weatherIcon'>
            <i className={`wi ${weatherState || 'wi-day-sunny'}`}></i>
        </div>
useEffect(() => {
    if (tempInfo.weathermood) {
        switch (tempInfo.weathermood) {
            case "Clouds":
                setWeatherState("wi-day-cloudy");
                break;  
            case "Haze":
                setWeatherState("wi-fog");
                break;
            case "Clear":
                setWeatherState("wi-day-sunny");
                break;
            case "Rain":
                setWeatherState("wi-rain");
                break;
            case "Mist":
                setWeatherState("wi-fog");
                break;
            default:
                setWeatherState("wi-day-sunny");
                break;
        }
    }
}, [tempInfo.weathermood]);

        const {
            temp,
            humidity,
            pressure,
            weathermood,
            name,
            speed,
            country,
            sunset
        } = tempInfo;

        const sunsetTime = sunset ? new Date(sunset * 1000).toLocaleTimeString() : '';

  return (
    <>
     <article className='widget'>
        <div className='weatherIcon'>
            <i className={`wi ${weatherState || 'wi-day-sunny'}`}></i>
        </div>
        <div className='weatherInfo'></div>
            <div className='temperature'>
                <span>{temp}&deg;</span>
            </div>
            <div className='description'>
                <div className='weatherCondition'>{weathermood}</div>
                <div className='place'>{name} , {country}</div>
            </div>
    
        <div className='date'>{new Date().toLocaleString()}</div>
      {/* our 4column section */}
      <div className='extra-temp'>
        <div className='temp-info-minmax'>
            <div className='two-sided-section'>
                <p>
                    <i className={"wi wi-sunset"}></i>
                </p>
                <p className='extra-info-leftside'>
                    {sunsetTime || 'N/A'} <br />
                    Sunset
                </p>
            </div>
            
      </div>
      </div>
        <div className='temp-info-minmax'>
            <div className='two-sided-section'>
                <p>
                    <i className={"wi wi-humidity"}></i>
                </p>
                <p className='extra-info-leftside'>

                    {humidity}% <br />
                    Humidity
                </p>
            </div>
        </div>  
      <div className='temp-info-minmax'>
            <div className='two-sided-section'>
                <p>
                    <i className={"wi wi-rain"}></i>
                </p>
                <p className='extra-info-leftside'>

                    {pressure} hPa <br />
pressure              
  </p>
            </div>
      </div>    
       <div className='temp-info-minmax'>
            <div className='two-sided-section'>
                <p>
                    <i className={"wi wi-strong-wind"}></i>
                </p>
                <p className='extra-info-leftside'>

                    {speed} m/s <br />
                    speed
                </p>
            </div>
      </div>    
      </article>
    </>
  )
}

export default Weathercard
