import { atualizarTarefas, listaTarefas } from "../script.js";

const BotaoConclui = (valor) => {
    const botaoConclui = document.createElement("button");
    botaoConclui.classList.add("check-button");
    botaoConclui.innerText = "Concluir";
    
    botaoConclui.addEventListener('click', () => concluirTarefa(botaoConclui, valor))

    return botaoConclui;
}

const concluirTarefa = (botaoConclui, valor) => {
    const tarefaCompleta = botaoConclui.parentElement.parentElement.
                                                    querySelector(".content");
    tarefaCompleta.classList.toggle("concluida");
    if(tarefaCompleta.classList[1] == "concluida")
        botaoConclui.innerText = "Retomar";
    else
        botaoConclui.innerText = "Concluir";

    const tarefa = listaTarefas.find(t => t.id === valor.id)
    tarefa.concluido = tarefaCompleta.classList.contains('concluida');

    atualizarTarefas();
}

export default BotaoConclui;