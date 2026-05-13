const input = prompt("Sten, sax eller påse?");
console.log("Du valde: " + input)
const hand = Math.random() * 3;
const handResult = Math.floor(hand) + 1;

let computer = ''
if(handResult == 1){
    computer = "sten"
}
if(handResult == 2){
    computer = "sax"
}
if(handResult == 3){
    computer = "påse"
}
console.log("Datorn valde: " + computer);

if (input == "sten") {
    if (handResult == 1){
        console.log("Oavgjort! Försök igen")
    }
    if (handResult == 2) {
        console.log("Sten vann!")
    }
    if (handResult == 3){
        console.log("Påse vann")
    }
}
if (input == "sax") {
    if (handResult == 1){
        console.log("Sten vann!")
    }
    if (handResult == 2) {
        console.log("Oavgjort! Försök igen")
    }
    if (handResult == 3){
        console.log("Sax vann")
    }
}

if (input == "påse") {
    if (handResult == 1){
        console.log("Påse vann!")
    }
    if (handResult == 2) {
        console.log("Sax vann!")
    }
    if (handResult == 3){
        console.log("Oavgjort! Försök igen")
    }
}