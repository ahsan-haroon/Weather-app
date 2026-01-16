const apiKey = "YOUR_API_KEY"; // 🔑 OpenWeather API key

// Show selected section
function showSection(id){
    document.querySelectorAll("section").forEach(sec=>{
        sec.classList.remove("active");
    });
    document.getElementById(id).classList.add("active");
}

// Search weather and update weather section dynamically
async function searchWeather(){
    const city = document.getElementById("cityInput").value.trim();
    const messageBox = document.getElementById("messageBox");
    messageBox.innerText = ""; // Reset message

    if(city===""){
        messageBox.innerText = "⚠️ Please enter city name";
        return;
    }

    try{
        const res = await fetch(
            `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${apiKey}`
        );
        const data = await res.json();

        if(data.cod === "404"){
            messageBox.innerText = "⚠️ City not found";
            return;
        }

        // Update weather section dynamically
        document.getElementById("cityName").innerText = data.name;
        document.getElementById("temp").innerText = Math.round(data.main.temp) + "°C";
        document.getElementById("condition").innerText = data.weather[0].main;
        document.getElementById("humidity").innerText = data.main.humidity;
        document.getElementById("wind").innerText = data.wind.speed;

        showSection("weather"); // Show weather section

    }catch(error){
        messageBox.innerText = "⚠️ Something went wrong!";
        console.error(error);
    }
}
