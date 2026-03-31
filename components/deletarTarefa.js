import {listaTarefas, atualizarTarefas} from "../script.js";

const BotaoDelete = (valor) => {
    const botaoDelete = document.createElement("button");
    botaoDelete.classList.add("check-button");
    botaoDelete.innerText = "Deletar";
    
    botaoDelete.addEventListener('click', () => deletarTarefa(botaoDelete, valor))

    return botaoDelete;
}

const deletarTarefa = (botaoDelete, valor) => {
    const tarefaCompleta = botaoDelete.parentElement.parentElement;
    
    const indice = listaTarefas.findIndex(t => t.id === valor.id);
    listaTarefas.splice(indice, 1);

    tarefaCompleta.remove();

    atualizarTarefas();
}

export default BotaoDelete;