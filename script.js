const inputBox =document.getElementById("inputBox");
const searchBtn= document.getElementById("searchBtn");
const imgBox =document.getElementById("imgBox");


const apiKey="789c18fd10a01b0a642db2f48eb48140";
const apiUrl=`https://api.openweathermap.org/data/2.5/weather?units=metric&q=`;

async function displayWeather(city) {
    let response = await fetch(apiUrl + city + `&appid=${apiKey}`);
    let data = await response.json();
    console.log(data);

    
    

   document.getElementById("cityName").innerHTML= data.name;
   document.getElementById("temp").innerHTML=Math.round(data.main.temp)+ "°C";
   document.getElementById("wind").innerHTML= data.wind.speed + "Km/hr";
   document.getElementById("humidity").innerHTML= data.main.humidity +"%";


   if(data.weather[0].main=="Rain"){
     imgBox.src="rain.png"
   }
   
   else if(data.weather[0].main=="Drizzle"){
     imgBox.src="drizzle.png"
   }
   else if(data.weather[0].main=="Clouds"){
     imgBox.src="Clouds image.png"
   }

   
   
}

searchBtn.addEventListener("click",()=>{
    displayWeather(inputBox.value);

})


