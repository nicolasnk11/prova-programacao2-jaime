/*
 * Autor: jaime nicolas castro do nascimento
 * Matrícula: 585902
 *
 * 5. (2 pontos) Escreva uma função em JavaScript que receba dois parâmetros: um texto base (string) e uma substring de busca (string)[cite: 72]. 
 * A função deve localizar todas as ocorrências exatas da substring dentro do texto (a busca deve ser sensível a letras maiúsculas e minúsculas, ou seja, case-sensitive) e adicionar as tags HTML "<mark>" e "</mark>" imediatamente antes e depois de cada ocorrência encontrada[cite: 73].
 * a) Busca sem Resultados: Caso nenhuma ocorrência da substring seja encontrada no texto, a função deve retornar o valor primitivo "null"[cite: 76].
 * b) Validação de Tipos: Verifique se os dois parâmetros passados são estritamente do tipo string. Caso algum dos parâmetros seja de outro tipo de dado (como número, objeto ou indefinido), a função deve interromper a execução e retornar o valor numérico "-1"[cite: 77, 78].
 */
function destacarTermo(texto, termo) {
  if (typeof texto !== "string" || typeof termo !== "string") return -1;

  let novoTexto = "";
  let pos = 0;
  let achou = false;

  while (pos <= texto.length - termo.length) {
    let found = texto.indexOf(termo, pos);
    if (found === -1) {
      novoTexto += texto.slice(pos);
      pos = texto.length;
    } else {
      achou = true;
      novoTexto += texto.slice(pos, found) + "<mark>" + termo + "</mark>";
      pos = found + termo.length;
    }
  }

  if (pos < texto.length) novoTexto += texto.slice(pos);

  if (!achou) return null;
  return novoTexto;
}

console.log("Teste 1 (varias ocorrencias):", destacarTermo("design e redesign sao areas de design", "design"));
console.log("Teste 2 (uma ocorrencia):", destacarTermo("A prototipagem e essencial.", "prototipagem"));
console.log("Teste 3 (sem resultado):", destacarTermo("Ola mundo", "adeus"));
console.log("Teste 4 (numero no lugar de string):", destacarTermo("texto", 99));
console.log("Teste 5 (booleano invalido):", destacarTermo(true, "algo"));