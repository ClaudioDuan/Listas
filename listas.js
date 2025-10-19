// Programa: Lista de Compras com Array

let listaCompras = [];
let opcao;

do {
  opcao = prompt(
    "=== Lista de Compras ===\n" +
    "1 - Adicionar item\n" +
    "2 - Remover item\n" +
    "3 - Atualizar item\n" +
    "4 - Exibir lista\n" +
    "5 - Sair\n" +
    "Escolha uma opção:"
  );

  switch (opcao) {
    case "1": // Adicionar item
      let novoItem = prompt("Digite o nome do item que deseja adicionar:");
      if (novoItem) {
        listaCompras.push(novoItem);
        alert(`✅ '${novoItem}' foi adicionado à lista!`);
      } else {
        alert("⚠️ Nenhum item foi adicionado.");
      }
      break;

    case "2": // Remover item
      if (listaCompras.length === 0) {
        alert("A lista está vazia!");
        break;
      }

      let indiceRemover = prompt(
        "Digite o índice do item que deseja remover:\n" + listarItens()
      );

      indiceRemover = parseInt(indiceRemover);
      if (!isNaN(indiceRemover) && listaCompras[indiceRemover] !== undefined) {
        let removido = listaCompras.splice(indiceRemover, 1);
        alert(`❌ '${removido}' foi removido da lista.`);
      } else {
        alert("⚠️ Índice inválido!");
      }
      break;

    case "3": // Atualizar item
      if (listaCompras.length === 0) {
        alert("A lista está vazia!");
        break;
      }

      let indiceAtualizar = prompt(
        "Digite o índice do item que deseja atualizar:\n" + listarItens()
      );

      indiceAtualizar = parseInt(indiceAtualizar);
      if (!isNaN(indiceAtualizar) && listaCompras[indiceAtualizar] !== undefined) {
        let novoValor = prompt(`Digite o novo valor para '${listaCompras[indiceAtualizar]}':`);
        listaCompras[indiceAtualizar] = novoValor;
        alert(`✏️ Item atualizado para '${novoValor}'.`);
      } else {
        alert("⚠️ Índice inválido!");
      }
      break;

    case "4": // Exibir lista
      if (listaCompras.length === 0) {
        alert("🛒 A lista está vazia!");
      } else {
        alert("📋 Lista de Compras:\n" + listarItens());
      }
      break;

    case "5": // Sair
      alert("👋 Saindo do programa...");
      break;

    default:
      alert("⚠️ Opção inválida! Escolha entre 1 e 5.");
  }
} while (opcao !== "5");

// Função auxiliar para exibir os itens com índice
function listarItens() {
  let texto = "";
  let i = 0;
  for (let item of listaCompras) {
    texto += `${i} - ${item}\n`;
    i++;
  }
  return texto;
}
