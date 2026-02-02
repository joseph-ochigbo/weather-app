import React, { useEffect } from 'react'
import './Weather.css'
import search_icon from '../assets/search_icon.png'
import clear_icon from '../assets/clear_icon.png'
import humidity_icon from '../assets/humidity.png'
import wind_icon from '../assets/wind_icon.png'


const Weather = () => {

  const search = async (city) => {
    try {
      const url = `http://api.weatherapi.com/v1/current.json?key= $
      {city}&appid=${import.meta.env.REACT_APP_WEATHER_API_KEY}`;

      const response = await fetch(url);
      const data = await response.json();
      console.log(data);
    }catch (error){

    }
  } 

  useEffect  (()=>{
    search("London");
  },[])

  return (
    <div  className='weather'>
      <div className='search-bar'>
        <input type='text' placeholder='Search'/>  
        <img  src={search_icon} alt='' />
      </div> 
      <img  src={clear_icon} alt="" className='weather-icon' />
      <p className='temperature'>16°c</p>
      <p className='location'>London</p>
      <div className='weather-data'>
        <div className='col'>
          <img src={humidity_icon} alt='' className='weather2-icon'/>
          <div>
            <p className='humid-percent'>91 %</p>
            <span>Humidity</span>
          </div>
        </div>
        <div className='col'>
          <img src={wind_icon} alt='' className='weather3-icon'/>
          <div>
            <p>3.6 km/h</p>
            <span>Wind Speed</span>
          </div>
      </div>
    </div>
    </div>
  )
}

export default Weather
