//criando objetos, adicionando, deletando e modificando dados de dentro do objeto
const pessoa = {
    nome: 'Angello',
    idade: 30,
    altura: 1.93,

    descrever: function() {
        console.log(`Meu nome é ${this.nome} e minha idade é ${this.idade} anos.`);
}};

pessoa.profissao = 'Programador';

delete pessoa.altura;

console.log(pessoa);

pessoa.descrever();

pessoa.descrever = function() {
    console.log(`Meu nome é ${this.nome}, minha idade é ${this.idade} anos e minha profissão é ${this.profissao}.`);
}

pessoa.descrever();

//modificando dados de forma dinamica
console.log(pessoa['nome']);
pessoa['nome'] = 'João';
