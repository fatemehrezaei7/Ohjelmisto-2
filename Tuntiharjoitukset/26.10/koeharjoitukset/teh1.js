const form = document.querySelector("#lomake");

form.addEventListener("submit", function(evt){
    evt.preventDefault();
    
    const name = document.querySelector("#name").value;
    const email = document.querySelector("#email").value;
    const age = document.querySelector("#age").value;
    const city = document.querySelector("#city").value;

    document.querySelector("#vastaus").innerHTML =
    "Nimi: " + name + "<br>" + "Sähköposti: " + email + "<br>" + "Ikä: " + age + "<br>"
    + "Kaupunki: " + city;
})