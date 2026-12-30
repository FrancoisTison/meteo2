/*
A la creation du compte et de la Key API il faut attendre une demi heure une heure 
pour que la clé soit active
https://openweathermap.org/
API DOCS : https://openweathermap.org/api/one-call-3?collection=one_call_api_3.0
Connection : mettre votre identifiant et motdepass

Fichier liste des villes
http://bulk.openweathermap.org/sample/

Liste des icons
https://openweathermap.org/img/wn/
*/

const apiKey = "8516f37a87458204c6ff2f165599fe6e"; // Compléter avec votre clé apiKey
//const city = "Paris"; // Vous pouvez changer la ville ici
let city = "Saint-Quentin"; // Vous pouvez changer la ville ici

async function chargerDonnees() {
    try {
        
        const response = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric&lang=fr`);
        const data = await response.json();
        // Afficher le contenu de dat dans la console.
        // Utiliser DevTools F12 , console, pour voir le contenu de data
        console.log(data);

        // cette partie DOM reste identique au programme précédent
        document.getElementById("city").value = city;
        document.getElementById("temp").innerText = Math.round(data.main.temp) + "°C";
        document.getElementById("description").innerText = data.weather[0].description;
        document.getElementById("humidity").innerText = data.main.humidity + "%";
        document.getElementById("wind").innerText = data.wind.speed + " km/h";

        const iconCode = data.weather[0].icon;
        // Connexion au réseau, on charge les icon sur le site openweathermap
        document.getElementById("icon").src = `https://openweathermap.org/img/wn/${iconCode}@2x.png`;
        
    } catch (error) {
        console.error("Erreur météo:", error);
        document.getElementById("city").innerText = "Erreur de chargement";
    }
}

// Partie formulaire
const formulaire = document.getElementById("Formulaire");
const champ = document.getElementById("city");

// DOMContentLoade on attend que le DOM html soit chargé
document.addEventListener('DOMContentLoaded', function() {
        chargerDonnees();
        champ.addEventListener("click", () => {
        champ.value = "";
        });
        formulaire.addEventListener("submit", (event) => {
        event.preventDefault(); // empêche le rechargement de la page
        if (document.getElementById("city").value!=""){
            city=document.getElementById("city").value;
       }
        else {
            city="Saint-Quentin";
            
        }
        chargerDonnees();
        });
}
);
    
