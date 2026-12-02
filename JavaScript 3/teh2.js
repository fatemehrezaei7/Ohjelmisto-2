const taulukko = [];

const maara = Number(prompt("Anna osallistujien määrä:"));

function nimet(){
    for(let i = 0; i < maara;i++ ){
        const nimi = prompt("Anna osallistujan nimi:");
        taulukko.push(nimi);
    }
}

nimet()

taulukko.sort()

const tulos =document.getElementById("Tulos");

let lista = "<ol>";

for (let i = 0; i < taulukko.length; i++) {
    lista += "<li>" + taulukko[i] + "</li>";
}

lista += "</ol>";

tulos.innerHTML = lista;