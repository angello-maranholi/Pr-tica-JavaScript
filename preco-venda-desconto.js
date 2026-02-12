//Calculadora de preço final com desconto;

function calcularPrecoFinal(precoProduto, formaPagamento, numeroParcelas) {
    const descontoDebito = 0.10;
    const descontoDinheiroPix = 0.15;
    const parcelaComJuros = 0.10;
    let numeroParcelasCredito = ` em ${numeroParcelas}x`;
    let precoFinal;

    if (formaPagamento === 'Débito') {
        precoFinal = precoProduto - (precoProduto * descontoDebito);
    } else if (formaPagamento === 'Dinheiro' || formaPagamento === 'Pix') {
        precoFinal = precoProduto - (precoProduto * descontoDinheiroPix);
    } else if (formaPagamento === 'Crédito' && numeroParcelas === 2) {
        precoFinal = precoProduto;
        numeroParcelasCredito = `em ${numeroParcelas}x`;
    } else if (formaPagamento === 'Crédito' && numeroParcelas > 2){
        precoFinal = precoProduto + (precoProduto * parcelaComJuros);
        numeroParcelasCredito = `em ${numeroParcelas}x`;
    }
    console.log(`O preço final do produto é: R$ ${precoFinal.toFixed(2)} com a forma de pagamento em ${formaPagamento} ${numeroParcelasCredito}`);
}

calcularPrecoFinal(100, 'Débito');
calcularPrecoFinal(100, 'Dinheiro');
calcularPrecoFinal(100, 'Pix');
calcularPrecoFinal(100, 'Crédito', 2);
calcularPrecoFinal(100, 'Crédito', 3);
