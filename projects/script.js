const options = {
	method: 'GET',
	headers: {
		'x-rapidapi-key': '80e9b43032mshb8c1f3a2d490a80p1d8b40jsnacf1f5efcd3e',
		'x-rapidapi-host': 'weather-by-api-ninjas.p.rapidapi.com'
	}
};

const cloud_pct = document.getElementById("cloud_pct");
const feels_like = document.getElementById("feels_like");
const temp = document.getElementById("temp");
const humidity = document.getElementById("humidity");
const min_temp = document.getElementById("min_temp");
const max_temp = document.getElementById("max_temp");
const wind_speed = document.getElementById("wind_speed");
const wind_degree = document.getElementById("wind_degree");
const sunrise = document.getElementById("sunrise");
const sunset = document.getElementById("sunset");
const latitude = document.getElementById("latitude");
const longitude = document.getElementById("longitude");

const submit = document.getElementById("submit");


const getWeather = (lat, lon) => {
	fetch(`https://weather-by-api-ninjas.p.rapidapi.com/v1/weather?lat=${lat}&lon=${lon}`, options)
		.then(response => response.json())
		.then((response) => {
			console.log(response)
			cloud_pct.innerHTML = response.cloud_pct
			feels_like.innerHTML = response.feels_like
			temp.innerHTML = response.temp
			humidity.innerHTML = response.humidity
			min_temp.innerHTML = response.min_temp
			max_temp.innerHTML = response.max_temp
			wind_speed.innerHTML = response.wind_speed
			wind_degrees.innerHTML = response.wind_degrees
			sunrise.innerHTML = response.sunrise
			sunset.innerHTML = response.sunset
		})
		.catch(err => console.error(err));
}

submit.addEventListener("click", (e) => {
	e.preventDefault()
	getWeather(latitude.value, longitude.value)
})

getWeather(28.6139, 77.2088)
