/*Crie uma função construtora Carro
Ela deve: herdar de Veiculo, ter propriedade extra: modelo*/

function Carro(marca, modelo) {
    Veiculo.call(this, marca); // herda marca
    this.modelo = modelo;      // propriedade própria
}