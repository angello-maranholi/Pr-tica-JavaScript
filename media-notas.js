//calculadora média escolar

const notas = [10, 8, 9, 7, 6];
let media = null;
let resultado = '';

notas.push(5);

function calcularMedia(){
    for (let i = 0; i < notas.length; i++) {
    const nota = notas[i];
    media = (nota / notas.length) + media;
    }
    if (media <= 5){
        resultado = 'Reprovado';
    } else if(media > 5 && media < 7){
       resultado = 'Recuperação';
    } else {
        resultado = 'Aprovado';
    }
        console.log(`A média do aluno é: ${media.toFixed(2)} e o resultado é: ${resultado}`);
}

calcularMedia();