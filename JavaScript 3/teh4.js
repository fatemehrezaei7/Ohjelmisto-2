let luvut = [];

let luku = Number(prompt("Anna luku!"));

while ( luku !== 0) {
    luvut.push(luku);
    luku = Number(prompt("Anna luku!"));
}

luvut.sort((a, b) => b - a);
console.log(luvut);