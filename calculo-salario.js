/* função para calcular o salario liquido do funcionario, com os descontos de impostos e beneficios e gerar holerite ao final */

let salarioBruto;
let faltas = 0;

function calcularSalarioLiquido(salarioBruto, faltas) {
    
    let valeAlimentacao = 300;
    let valeTransporte = 250;
    let descontoInss = 0;
    let descontoIrrf = 0;
    let descontos;
    let acrescimos;
    let salarioLiquido;
    let descontoFaltas = (salarioBruto / 30) * faltas;

    if (salarioBruto <= 1700) {
        descontoInss = salarioBruto * 0.075;
    } else if (salarioBruto > 1700 && salarioBruto <= 3000) {
        descontoInss = salarioBruto * 0.09;
        descontoIrrf = salarioBruto * 0.05;
    } else if (salarioBruto > 3000 && salarioBruto <= 6000) {
        descontoInss = salarioBruto * 0.12;
        descontoIrrf = salarioBruto * 0.075;
        valeAlimentacao += salarioBruto * 0.05;
    } else if (salarioBruto > 6000) {
        descontoInss = salarioBruto * 0.14;
        descontoIrrf = salarioBruto * 0.275;
        valeAlimentacao += salarioBruto * 0.05;
    }
    
    descontos = descontoInss + descontoIrrf + descontoFaltas;
    acrescimos = valeAlimentacao + valeTransporte;
    salarioLiquido = salarioBruto - descontos + acrescimos;
    console.log(`O salário líquido do funcionário é: R$ ${salarioLiquido.toFixed(2)}, com os seguintes descontos: INSS: R$ ${descontoInss.toFixed(2)} IRRF: R$ ${descontoIrrf.toFixed(2)} faltas: ${faltas} valor faltas: ${descontoFaltas.toFixed(2)} e os seguintes benefícios: Vale Alimentação: R$ ${valeAlimentacao.toFixed(2)} Vale Transporte: R$ ${valeTransporte.toFixed(2)}`);
}

calcularSalarioLiquido(1500, 1);
calcularSalarioLiquido(2500, 3);
calcularSalarioLiquido(3500, 1);
calcularSalarioLiquido(7000, 4);