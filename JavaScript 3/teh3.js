const koirat = [];

for (let i = 0; i < 6 ; i++){
    let nimi = prompt("Anna koiran nimi:");
    koirat.push(nimi);
}

koirat.sort();
koirat.reverse();

const tulos = document.getElementById("Tulos");

let lista = "<ul>";

for (let i = 0; i < koirat.length; i++){
    lista += "<li>" + koirat[i] + "</li>";
}

lista += "</ul>";
tulos.innerHTML = lista;