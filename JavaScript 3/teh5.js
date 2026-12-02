let luvut = [];
let luku = Number(prompt("Anna luku:"));

while(!luvut.includes(luku)){
    luvut.push(luku);
    luku = Number(prompt("Anna luku!"));    
}

console.log("Luku on jo annettu!");

luvut.sort((a, b) => a - b);

console.log(luvut);