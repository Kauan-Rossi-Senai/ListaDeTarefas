import BotaoConclui from "./components/concluirTarefa.js";
import BotaoDelete from "./components/deletarTarefa.js";
import BotaoEditar from "./components/editarTarefa.js";

const input = document.querySelector("[data-form-input]");
const list = document.querySelector("[data-list]");

export let listaTarefas = JSON.parse(localStorage.getItem("listaTarefas")) || [];

export function atualizarTarefas(){
    localStorage.setItem("listaTarefas", JSON.stringify(listaTarefas));
}

const criarElementoTarefa = (valor) => {
    let li = document.createElement("li");
    li.classList.add("task");
    if(valor.concluido){
        li.classList.add("concluida");
    }
    let p = document.createElement('p');
    p.classList.add("content");
    p.innerHTML = valor.descricao;
    let div = document.createElement("div");
    div.classList.add("div-btn");

    div.appendChild(p);
    div.appendChild(BotaoConclui(valor));
    div.appendChild(BotaoDelete(valor));
    div.appendChild(BotaoEditar(valor));
    li.appendChild(div);

    return li;
}

const button = document.querySelector("[data-form-button]");

const criarTarefa = (evento) =>{
    evento.preventDefault();
    
    const value = input.value

    if(!input.value.trim()){
        alert("Favor, digitar uma tarefa, o campo não pode ser vazio");
        return;
    }

    const valor = {
        id: crypto.randomUUID(),
        descricao: input.value.trim(),
        concluido: false
    }
    listaTarefas.push(valor);

    const elementoTarefa = criarElementoTarefa(valor);
    list.appendChild(elementoTarefa);

    atualizarTarefas();

    input.value = "";
}

listaTarefas.forEach(tarefa => {
    const elementoTarefa = criarElementoTarefa(tarefa);
    list.appendChild(elementoTarefa);
})

button.addEventListener('click', criarTarefa);
