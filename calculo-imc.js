// criando classe para definir pessoa, criando o objeto pessoa e realizando calculo de índice de massa corporal (IMC)

class Pessoa {
    nome;
    idade;
    peso;
    altura;

    constructor(nome, idade, peso, altura) {
        this.nome = nome;
        this.idade = idade
        this.peso = peso;
        this.altura = altura;
    }
    calcularIMC() {
        let imc = this.peso / Math.pow(this.altura, 2);
        return imc;
    }
    classificarIMC() {
        let imc = this.calcularIMC();
        if (imc < 18.5){
        return 'Palito de Fóstro';
        } else if(imc >= 18.5 && imc < 25){
        return 'Shapado';
        } else if(imc >= 25 && imc < 30){
        return 'Fofinho';
        } else if(imc >= 30 && imc < 40){
        return 'Roliço';
        } else {
        return 'Gordo, baleia, saco de areia';
    }};
    apresentarPessoa() {
        console.log(`Olá, meu nome é ${this.nome}, tenho ${this.idade} anos, meu peso é ${this.peso} kg e tenho ${this.altura} m de altura e meu IMC é ${this.calcularIMC().toFixed(2)} e eu estou ${this.classificarIMC()}.`);
    }
};

let angello = new Pessoa('Angello', 30, 115.8, 1.93);
let bruna = new Pessoa('Bruna', 28, 68.5, 1.56);

angello.calcularIMC();
bruna.calcularIMC();

angello.apresentarPessoa();
bruna.apresentarPessoa();
