import { atualizarTarefas, listaTarefas } from "../script.js";

const BotaoEditar = (valor) => {
    const botaoEditar = document.createElement('button');
    botaoEditar.classList.add("check-button");
    botaoEditar.innerText = "Editar";

    botaoEditar.addEventListener('click', () => editarTarefas(botaoEditar, valor));

    return botaoEditar;
}

const editarTarefas = (botaoEditar, valor) => {
    const novaDescricao = prompt('Digite a nova tarefa: ');
    if(!novaDescricao || !novaDescricao.trim()){
        return;
    }
    
    const tarefaNoArray = listaTarefas.find(t => t.id === valor.id);
    tarefaNoArray.descricao = novaDescricao.trim();

    valor.descricao = novaDescricao.trim();
    
    const texto = botaoEditar.parentElement.querySelector('.content');
    texto.innerText = novaDescricao.trim();

    atualizarTarefas()
}

export default BotaoEditar;