//criar uma classe carro, depois criar objetos (carros) a partir da classe, calculando o consumo médio dos veiculos através do método.

class Carro {
    marca;
    modelo;
    cor;
    litrosPorKM;
    constructor(marca, modelo, cor, litrosPorKM) {
        this.marca = marca;
        this.modelo = modelo;
        this.cor = cor;
        this.litrosPorKM = litrosPorKM;
    }
    calcularConsumo(distancia, precoCombustivel) {
        const litrosConsumidos = distancia / this.litrosPorKM;
        const custoTotal = litrosConsumidos * precoCombustivel;
        console.log(`O carro ${this.marca} ${this.modelo} consumirá ${litrosConsumidos.toFixed(2)} litros, ao custo de ${custoTotal.toFixed(2)} para percorrer ${distancia} km.`);
    }
}

uno = new Carro('Fiat', 'Uno', 'Branco', 10);
gol = new Carro('Volkswagen', 'Gol', 'Preto', 13.5);

let etanolPreco = 4.47;
let gasolinaPreco = 6.17;

uno.calcularConsumo(100, etanolPreco);
gol.calcularConsumo(100, gasolinaPreco);

console.log(uno);
console.log(gol);
