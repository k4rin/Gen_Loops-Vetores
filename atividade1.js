// Escreva um algoritmo, que leia 2 números inteiros via teclado,
//  onde o primeiro número deve ser menor do que o segundo número. 
// Caso contrário, deve ser exibida uma mensagem na 
// tela informando que o intervalo é inválido e sair do programa. 
// No intervalo informado, mostre na tela todos os números que são múltiplos de 3 e 5.

const leia = require('readline-sync');

let numero1, numero2;

numero1 = leia.questionInt("\nDigite um numero: ");
numero2 = leia.questionInt("\nDigite outro numero, maior que o primeiro: ");

if(numero1<numero2){
        for(let i= numero1; i <=numero2; i++){
            if(i % 3 === 0 && i % 5 ===0){
                console.log("O numero " + i + " é múltiplo de 3 e 5.");
            }
        }

}else{
    console.log("Intervalo inválido. O primeiro número deve ser menor que o segundo.");
}
