//Calculo de custo de viagem com incremento no preço do combustivel;

let precoEtanol = 4.79;
let precoGasolina = 6.27;
let consumoEtanol = 10;
let consumoGasolina = 15;
let distanciaViagem = 200;
let tipoCombustivel = 'Etanol';

function calcularCustoViagem(tipoCombustivel) {
if (tipoCombustivel === 'Etanol') {
    let litrosConsumidos = distanciaViagem / consumoEtanol;
    let custoTotal = litrosConsumidos * precoEtanol;
    console.log(`Percorremos ${distanciaViagem} km, o carro consumiu ${litrosConsumidos.toFixed(2)} lts de Etanol, e o custo total da viagem foi: R$ ${custoTotal.toFixed(2)}`);
} else {let litrosConsumidos = distanciaViagem / consumoGasolina;
    let custoTotal = litrosConsumidos * precoGasolina;
    console.log(`Percorremos ${distanciaViagem} km, o carro consumiu ${litrosConsumidos.toFixed(2)} lts de Gasolina, e o custo total da viagem foi: R$ ${custoTotal.toFixed(2)}`);
}}

calcularCustoViagem('Etanol');
calcularCustoViagem('Gasolina');
