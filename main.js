// Usuário e senha fixos para exemplo
const usuarioCorreto = "admin";
const senhaCorreta = "1234";

const loginForm = document.getElementById('loginForm');
const erro = document.getElementById('erro');
const loginDiv = document.getElementById('login');
const gerenciadorDiv = document.getElementById('gerenciador');

loginForm.addEventListener('submit', function(event) {
    event.preventDefault();
    const usuario = document.getElementById('usuario').value;
    const senha = document.getElementById('senha').value;
    if (usuario === usuarioCorreto && senha === senhaCorreta) {
        loginDiv.style.display = 'none';
        gerenciadorDiv.style.display = 'block';
        document.getElementById('barcode').focus();
    } else {
        erro.textContent = "Usuário ou senha incorretos!";
    }
});

// ...código de login e leitor de código de barras...

// Lista para armazenar as tarefas
let tarefas = [];

// Referências aos elementos do formulário e da lista
const formTarefa = document.getElementById('formTarefa');
const listaTarefas = document.getElementById('listaTarefas');

// Função para mostrar as tarefas na tela
function exibirTarefas() {
    listaTarefas.innerHTML = '';
    tarefas.forEach((tarefa, index) => {
        const li = document.createElement('li');
        li.textContent = 
            `Título: ${tarefa.titulo} | Entrada: ${tarefa.dataEntrada} | Vencimento: ${tarefa.dataVencimento} | Lote: ${tarefa.lote} | Quantidade: ${tarefa.quantidade} | Nome: ${tarefa.nome}`;
        listaTarefas.appendChild(li);
    });
}

// Evento de envio do formulário
formTarefa.addEventListener('submit', function(event) {
    event.preventDefault();

    // Pega os valores dos campos
    const tarefa = {
        titulo: document.getElementById('titulo').value,
        dataEntrada: document.getElementById('dataEntrada').value,
        dataVencimento: document.getElementById('dataVencimento').value,
        lote: document.getElementById('lote').value,
        quantidade: document.getElementById('quantidade').value,
        nome: document.getElementById('nome').value
    };

    // Adiciona à lista de tarefas
    tarefas.push(tarefa);

    // Atualiza a lista na tela
    exibirTarefas();

    // Limpa o formulário
    formTarefa.reset();
});