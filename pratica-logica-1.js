/*Nesta prática, precisamos descobrir o maior número par e o menor número ímpar;
paralelo a constatação dos maiores e menores numeros, criamos uma array com os numeros pares e impares.*/
const entrada = [5, 3, 4, 10, 1, 8, 2, 9, 6, 7];

let maiorPar = null;
let menorImpar = null;
let numerosPares = [];
let numerosImpares = [];

for (let i = 0; i < entrada.length; i++) {
    const numero = entrada[i];
    if (numero % 2 === 0) {
        numerosPares.push(numero);
        if (numero > maiorPar) {
            maiorPar = numero;
        }
    } else { 
        numerosImpares.push(numero);
        if (menorImpar === null || numero < menorImpar) {
            menorImpar = numero;
        } 
    }
}

console.log(`O maior número par é ${maiorPar} e o menor número ímpar é ${menorImpar}.`);
console.log(numerosPares);
console.log(numerosImpares);
