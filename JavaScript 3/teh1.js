const luvut = [];

function luku(){
    for (let i = 0; i < 5; i++ ){
        let luku1 = prompt("Anna yksi luku:");
        luvut.push(luku1);
    }
}

luku()

for (let i = luvut.length; i >= 0; i--) {
    console.log(luvut[i]);
}