//valor pode mudar
let idade = 20;
idade = 25;

console.log(idade);

//valor não pode mudar
const nome = "Ana";
//nome = "Maria": vai dar erro
console.log(nome);

let preco = 50;
const desconto = 10;
preco = preco - desconto;
console.log(preco);

const pessoa = {
  nome: "Ana"
};

//A variável não mudou, apenas o valor do objeto dentro dela:
pessoa.nome = "Maria";

console.log(pessoa.nome);