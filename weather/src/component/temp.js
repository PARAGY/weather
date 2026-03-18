import React, { useCallback, useEffect, useState } from 'react'
import './style.css'
import Weathercard from './weathercard'

const Temp = () => {

const [searchValue, setSearchValue] = useState("kanpur");
const [tempInfo, setTempInfo] = useState({}); 
const getWeatherInfo = useCallback(async () => {
    try {
        let url = `https://api.openweathermap.org/data/2.5/weather?q=${searchValue}&units=metric&appid=1ca4b17f0dfc8bedd1158ecdb786753c
        `;

        let res = await fetch(url);
        let data = await res.json();

        const { temp, humidity, pressure } = data.main;
        const { main: weathermood } = data.weather[0];
        const { name } = data;
        const { speed } = data.wind;
        const { country, sunset } = data.sys;
      
        const myNewWeatherInfo = {
            temp,
            humidity,
            pressure,
            weathermood,
            name,
            speed,
            country,
            sunset
        };
        setTempInfo(myNewWeatherInfo);
    } catch (error) {
        console.log(error);
    }

},[searchValue]);

useEffect(() => {
    getWeatherInfo();
}, [getWeatherInfo]);

  return (
    <>
    <div className='wrap'>
        <div className='search'>
            <input type="search" placeholder='search city'
                autoFocus
                id='search'
                className='searchTerm'
                value={searchValue}
                onChange={(e) => setSearchValue(e.target.value)}
            />
           
        </div>
    </div>
      
    <Weathercard tempInfo={tempInfo} />
     
    </>
  )  
}

export default Temp
