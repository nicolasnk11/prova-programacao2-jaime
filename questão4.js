/*
 * Autor: jaime nicolas castro do nascimento
 * Matrícula: 585902
 *
 * 4. (2 pontos) Faça um programa que leia duas matrizes numéricas de entrada e realize o dot product delas, testando se possuem, realmente, valores numéricos[cite: 54].
 * Matematicamente, para encontrar o elemento na posição (i, j) da matriz resultante C', você pega a linha da matriz A e a coluna j da matriz B[cite: 56].
 * Mostre que seu programa funciona para valores de matrizes válidos e inválidos[cite: 64]. Lembre de fazer uma função que leia do usuário os valores das matrizes[cite: 65].
 */

const readline = require("readline");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

function lerMatriz(msg) {
  return new Promise((resolve) => {
    function pedir() {
      rl.question(msg, (resposta) => {
        try {
          let matriz = JSON.parse(resposta);
          if (!Array.isArray(matriz)) {
            console.log("Formato invalido. Use [[n,n],[n,n]].");
            pedir();
            return;
          }
          for (let i = 0; i < matriz.length; i++) {
            if (!Array.isArray(matriz[i])) {
              console.log("Cada linha deve ser um array.");
              pedir();
              return;
            }
            for (let j = 0; j < matriz[i].length; j++) {
              if (typeof matriz[i][j] !== "number") {
                console.log("Todos os valores devem ser numericos.");
                pedir();
                return;
              }
            }
          }
          resolve(matriz);
        } catch (e) {
          console.log("Formato invalido. Use [[n,n],[n,n]].");
          pedir();
        }
      });
    }
    pedir();
  });
}

function dotProduct(a, b) {
  if (a[0].length !== b.length) return null;

  let resultado = [];
  for (let i = 0; i < a.length; i++) {
    resultado[i] = [];
    for (let j = 0; j < b[0].length; j++) {
      let soma = 0;
      for (let k = 0; k < b.length; k++) {
        soma += a[i][k] * b[k][j];
      }
      resultado[i][j] = soma;
    }
  }
  return resultado;
}

async function main() {
  let matrizA = await lerMatriz("Primeira matriz [[n,n],[n,n]]: ");
  let matrizB = await lerMatriz("Segunda matriz [[n,n],[n,n]]: ");
  rl.close();

  let res = dotProduct(matrizA, matrizB);
  if (res === null) {
    console.log("Erro: dimensoes incompativeis para multiplicacao.");
  } else {
    console.log("Resultado:");
    res.forEach(linha => console.log(linha));
  }
}

main();