/*
 * Autor: jaime nicolas castro do nascimento
 * Matrícula: 585902
 *
 * 6. (2,5 pontos) No JavaScript moderno, existe o método "flat()", que cria um novo array concatenando todos os elementos de subarrays aninhados dentro dele[cite: 93].
 * Faça uma função em Javascript chamada "minhaFlat(arr)" que receba como parâmetro um Array que pode conter outros Arrays aninhados em múltiplos níveis (ex: [1, [2, [3, 4], 5], 6])[cite: 94]. A sua função deve retornar um único Array unidimensional contendo todos os elementos originais (ex: [1, 2, 3, 4, 5, 6]), "achatando" a estrutura[cite: 95].
 * Regras e Restrições: 
 * a) Você não pode utilizar o método nativo "Array.prototype.flat()"[cite: 96];
 * b) A função deve testar se o parâmetro recebido é realmente um Array (use o método "Array.isArray()"). Caso não seja, a função deve retornar "null"[cite: 97, 98];
 * c) Sua solução deve ser capaz de lidar com qualquer nível de profundidade de aninhamento[cite: 99].
 */

function minhaFlat(arr) {
  if (!Array.isArray(arr)) return null;

  let saida = [];
  for (let i = 0; i < arr.length; i++) {
    let item = arr[i];
    if (Array.isArray(item)) {
      let sub = minhaFlat(item);
      for (let j = 0; j < sub.length; j++) {
        saida.push(sub[j]);
      }
    } else {
      saida.push(item);
    }
  }
  return saida;
}

console.log("Um nivel:", minhaFlat([1, [2, 3], 4]));
console.log("Dois niveis:", minhaFlat([1, [2, [3, 4], 5], 6]));
console.log("Tres niveis:", minhaFlat([[1, [2]], [3, [4, [5, 6]]]]));
console.log("Sem aninhamento:", minhaFlat([7, 8, 9]));
console.log("Array vazio:", minhaFlat([]));
console.log("Invalido (objeto):", minhaFlat({ a: 1 }));
console.log("Invalido (undefined):", minhaFlat(undefined));