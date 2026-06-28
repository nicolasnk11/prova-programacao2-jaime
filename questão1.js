/*
 * Autor: jaime nicolas castro do nascimento
 * Matrícula: 585902
 *
 * 1. (1 ponto) Nas listas de exercícios e nas aulas de nossa disciplina você teve contato com o método (função) "slice()" que extrai uma subarray a partir de um determinado ponto inicial (chamaremos de "inicio") até um ponto final (chamaremos "fim"), sem incluir o valor localizado neste índice[cite: 12].
 * Faça uma função Javascript, chamada "minhaSlice(arr, inicio, fim)", que receba como parâmetros um arr de valores numéricos (você deve testar se são numéricos, caso contrário, a função deve retornar null) [cite: 22]; o valor de início ("inicio") e de final ("fim"), ambos do tipo Number e inteiros[cite: 23, 30]. 
 * A função deve se comportar como a função "slice()" descrita anteriormente, inclusive, testando os valores diferentes de inteiro, retornando "", para estes casos, e aceitando como parâmetro os valores inteiros negativos como parâmetro[cite: 31].
 * Faça um programa que teste essa função criada com valores válidos e inválidos[cite: 32].
 */
function minhaSlice(arr, inicio, fim) {
  for (let i = 0; i < arr.length; i++) {
    if (typeof arr[i] !== "number") return null;
  }

  let len = arr.length;

  if (inicio === undefined) inicio = 0;
  if (fim === undefined) fim = len;

  if (typeof inicio !== "number" || typeof fim !== "number") return [];
  if (!Number.isInteger(inicio) || !Number.isInteger(fim)) return [];

  let ini = inicio < 0 ? len + inicio : inicio;
  let end = fim < 0 ? len + fim : fim;

  if (ini < 0) ini = 0;
  if (end > len) end = len;

  let saida = [];
  for (let i = ini; i < end; i++) {
    saida.push(arr[i]);
  }
  return saida;
}

let numeros = [10, 20, 30, 40, 50];

console.log("slice(-3):", minhaSlice(numeros, -3));
console.log("slice(0,3):", minhaSlice(numeros, 0, 3));
console.log("slice(2,4):", minhaSlice(numeros, 2, 4));
console.log("Valor real 2.9:", minhaSlice(numeros, 2.9, 4));
console.log("Array invalido:", minhaSlice([1, true, 3], 0, 3));
console.log("Inicio string:", minhaSlice(numeros, "b", 3));