// Cálculo do custo de uma viagem

let precoCombustivel = 4.47;
let consumoCarro = 9;
let distanciaViagem = 100;

function calcularCustoViagem(precoCombustivel, consumoCarro, distanciaViagem) {
    let litrosConsumidos = distanciaViagem / consumoCarro;
    let custoTotal = litrosConsumidos * precoCombustivel;
    console.log(`Percorremos ${distanciaViagem} km, o carro consumiu ${litrosConsumidos.toFixed(2)} lts, e o custo total da viagem foi: R$ ${custoTotal.toFixed(2)}`);
}

console.log(calcularCustoViagem(precoCombustivel, consumoCarro, distanciaViagem));
console.log(calcularCustoViagem(5.00, 12, 150));