//calculadora média escolar

let quadrimestre1 = 8;
let quadrimestre2 = 7;
let quadrimestre3 = 9;
let media = (quadrimestre1 + quadrimestre2 + quadrimestre3) / 3;
let resultado = '';

function calcularMedia(){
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