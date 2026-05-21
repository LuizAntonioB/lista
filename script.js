
function adicionarTarefa() {

  const input = document.getElementById("tarefa");
  const texto = input.value;

  if (texto.trim() === "") {
    alert("Digite uma tarefa.");
    return;
  }

  const lista = document.getElementById("lista");

  const item = document.createElement("li");

  item.innerHTML = `
    <span>${texto}</span>
    <br>

    <button onclick="marcarRealizada(this)">
      Realizada
    </button>

    <button onclick="editarTarefa(this)">
      Editar
    </button>

    <button onclick="excluirTarefa(this)">
      Excluir
    </button>
  `;

  lista.appendChild(item);

  input.value = "";
}

function marcarRealizada(botao) {

  const item = botao.parentElement;
  const texto = item.querySelector("span");

  texto.classList.toggle("realizada");
}

function editarTarefa(botao) {

  const item = botao.parentElement;
  const texto = item.querySelector("span");

  const novoTexto = prompt(
    "Edite a tarefa:",
    texto.innerHTML
  );

  if (novoTexto !== null && novoTexto.trim() !== "") {
    texto.innerHTML = novoTexto;
  }
}

function excluirTarefa(botao) {

  const item = botao.parentElement;

  item.remove();
}
