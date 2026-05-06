const url="https://api.openweathermap.org/data/2.5/weather?q=London,uk&appid=d2c8818efa4d0f7223cfa90d90907cbc&units=metric"
let search=document.querySelector(".inp button")
let loc=document.querySelector(".inp input")
let temp_t=document.querySelector(".temp h1")
let city=document.querySelector(".city h2")
let humid_h=document.querySelector("#data-humid")
let wind_w=document.querySelector("#data-wind")
let img=document.querySelector(".img img")
document.addEventListener("keyup",(e)=>{
    if(e.key=="Enter") search.click()
})
async function getWeather(location){
    let Base_url=`https://api.openweathermap.org/data/2.5/weather?q=${location}&appid=d2c8818efa4d0f7223cfa90d90907cbc&units=metric`
    let response=await fetch(Base_url);
    let data =await response.json();
    console.log(data);
    if(data.cod==404){
        alert(`City Not Found!`)
        loc.value=""
        getWeather("London")
        return;
    } 
    let weather=data.weather[0].main
    if(weather=="Clear") img.src="sun.png";
    else if(weather=="Clouds") img.src="cloudy.png";
    else img.src="Rainy.png"
    let temp=Math.round(data.main.temp);
    let humid=data.main.humidity;
    let wind=data.wind.speed;
    city.innerText=location;
    temp_t.innerText=`${temp}°C`;
    humid_h.innerText=`${humid}%`;
    wind_w.innerText=`${wind}Km/hr`;
    // console.log(temp);
    // console.log(humid);
    // console.log(wind);

}
window.addEventListener("load", () => {
  getWeather("London");
});
search.addEventListener("click",()=>{
    let location = loc.value;
    getWeather(location)
})
