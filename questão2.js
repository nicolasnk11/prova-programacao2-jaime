/*
 * Autor: jaime nicolas castro do nascimento
 * Matrícula: 585902
 *
 * 2. (1 ponto) Em nossos exercícios, vimos o método "indexOf()" que recebe como parâmetro um valor a ser buscado no Array e o índice do Array a partir do qual deve ser procurado o valor buscado[cite: 33]. Caso o segundo parâmetro seja omitido, é considerado o valor "0" (zero) como o índice inicial do vetor[cite: 34].
 * Crie uma função em Javascript, chamada "minhaIndexOf(arr, valor, inicio)" que se comporte conforme o método descrito[cite: 36].
 * Faça um programa que use esta função e que demonstre que ela se comporta como deveria, conforme receba parâmetros válidos ou inválidos[cite: 37].
 */
function minhaIndexOf(arr, valor, inicio) {
  if (!Array.isArray(arr)) return -1;

  let start = inicio !== undefined ? inicio : 0;
  if (start < 0) start = 0;

  for (let i = start; i < arr.length; i++) {
    if (arr[i] === valor) {
      return i;
    }
  }
  return -1;
}

let vetor = [5, 15, 25, 15, 35];

console.log("Busca 15 a partir do inicio:", minhaIndexOf(vetor, 15));
console.log("Busca 15 a partir do indice 2:", minhaIndexOf(vetor, 15, 2));
console.log("Busca 100 (inexistente):", minhaIndexOf(vetor, 100));
console.log("Busca 25:", minhaIndexOf(vetor, 25, 1));
console.log("Array invalido:", minhaIndexOf(123, 5));