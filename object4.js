const pessoa = {
  nome: "Carlos",
  idade: 20,

  apresentar() {
    console.log("Olá, meu nome é " + this.nome);
  }
};

pessoa.apresentar();