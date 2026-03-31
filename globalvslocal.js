let x = 10; // 🌍 global

function teste() {
  let y = 5; // local
  console.log(x); // funciona
}

teste();

console.log(y); //  erro

let nome = "Ana";

function teste() {
  nome = "Maria";
}

teste();

console.log(nome);