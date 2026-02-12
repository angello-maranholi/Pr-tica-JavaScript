//criando classes e objetos a partir das classes

class pessoa {
    nome;
    idade;
    anoDeNascimento;

    //metodo constructor, simplifica a adição de dados
    constructor(nome, idade) {
        this.nome = nome;
        this.idade = idade;
        this.anoDeNascimento = 2026 - idade;
        //this.anoDeNascimento = new Date().getFullYear() - idade;
    }

    descrever() {
        console.log(`Meu nome é ${this.nome} e minha idade é ${this.idade} anos.`);
    }
}

//2 jeitos de criar objetos a partir da classe
const angello = new pessoa();
angello.nome = 'Angello';
angello.idade = 31;
//no entanto, nesse primeiro jeito o constructor não reconhecerá o ano de nascimento, porque ele executa uma unica vez ao criar o objeto, devendo ser adicionado manualmente.
angello.anoDeNascimento = 2026 - angello.idade;

const bruna = new pessoa('Bruna', 29);
//podendo executar os metodos da mesma forma após a criação
console.log(angello);
angello.descrever();
console.log(bruna);
bruna.descrever();

//comparando objetos
function compararPessoas(p1, p2) {
    if (p1.idade > p2.idade) {
        console.log(`${p1.nome} é mais velho(a) que ${p2.nome}.`);
    } else if (p1.idade < p2.idade) {
        console.log(`${p2.nome} é mais velho(a) que ${p1.nome}.`);
    } else {
        console.log(`${p1.nome} e ${p2.nome} têm a mesma idade.`);
    }};

compararPessoas(angello, bruna);
