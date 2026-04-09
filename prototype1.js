/*Crie uma função construtora Veiculo
Ela deve ter: propriedade: marca, método no prototype: mover() // retorna "O veículo está se movendo"*/

function Veiculo(marca) {//função construtora
    this.marca = marca;//propriedade
}
Veiculo.prototype.mover = function () {
    console.log("O veículo está se movendo");
};
// teste
const v1 = new Veiculo("Honda");

console.log(v1.marca);
v1.mover();


