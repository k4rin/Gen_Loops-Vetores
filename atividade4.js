//Dado um vetor contendo 10 números inteiros não ordenados e não repetidos, 
// construa um algoritmo que consiga pesquisar dados no vetor, 
// onde o usuário irá digitar um número e o programa deve exibir na tela a
//  posição deste número no vetor. Caso o número não seja encontrado,
//  a mensagem: “Não foi encontrado!” deve ser exibida na tela. 

const leia = require('readline-sync');

let vetor =[12,7,19,3,25,8,15,1,10,5];
let numero, posicao;

function busca(){
    numero = leia.questionInt("Digite um numero para buscar no vetor: ");

    posicao = vetor.indexOf(numero);

    if(posicao !== -1){
        console.log("O numero "+ numero+ " esta na posicao " + posicao + " do vetor." );
    }else{
        console.log("O numero não foi encontrado.")
    }

}

busca();
