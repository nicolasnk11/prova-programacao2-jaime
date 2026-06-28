/*
 * Autor: jaime nicolas castro do nascimento
 * Matrícula: 585902
 *
 * 3. (1.5 ponto) Faça um programa que leia dois Arrays de valores numéricos (Number) fornecido pelo usuário, no formato "[n,n,n]", testando se os valores do Arrays digitados são realmente numéricos (Number), retornando uma mensagem de erro caso os valores não sejam válidos[cite: 38]. 
 * Caso sejam válidos, você deverá executar uma operação de produto escalar dos Arrays fornecidos[cite: 39]. Note que você deverá criar uma função de multiplicação de vetores (que pode chamar de "produto EscalarVet(a,b)")[cite: 40].
 * O Produto escalar de dois vetores é dado por: A . B = soma(ai * bi)[cite: 41, 43].
 */
const readline = require("readline");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

function lerVetor(msg) {
  return new Promise((resolve) => {
    function pedir() {
      rl.question(msg, (resposta) => {
        try {
          let vetor = JSON.parse(resposta);
          if (!Array.isArray(vetor)) {
            console.log("Formato invalido. Use [n,n,n].");
            pedir();
            return;
          }
          for (let i = 0; i < vetor.length; i++) {
            if (typeof vetor[i] !== "number") {
              console.log("Valores devem ser numericos.");
              pedir();
              return;
            }
          }
          resolve(vetor);
        } catch (e) {
          console.log("Formato invalido. Use [n,n,n].");
          pedir();
        }
      });
    }
    pedir();
  });
}

function produtoEscalarVet(a, b) {
  if (a.length !== b.length) return null;
  let resultado = 0;
  for (let i = 0; i < a.length; i++) {
    resultado += a[i] * b[i];
  }
  return resultado;
}

async function main() {
  let vetorA = await lerVetor("Primeiro vetor [n,n,n]: ");
  let vetorB = await lerVetor("Segundo vetor [n,n,n]: ");
  rl.close();

  let res = produtoEscalarVet(vetorA, vetorB);
  if (res === null) {
    console.log("Erro: vetores com tamanhos diferentes.");
  } else {
    console.log("Produto escalar:", res);
  }
}

main();