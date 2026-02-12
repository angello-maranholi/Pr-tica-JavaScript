
const notas = [10, 8, 9, 7, 6];

notas.push(5);

console.log(notas);

const media = (notas[0] + notas[1] + notas[2] + notas[3] + notas[4] + notas[5]) / notas.length;

console.log(`A média das notas é: ${media.toFixed(2)}`);

//for (let i = 0; i < notas.length; i++)