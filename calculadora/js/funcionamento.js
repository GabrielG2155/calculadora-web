function add(valor){
    document.getElementById("display").value += valor;
}

function limpar(){
    document.getElementById("display").value = "";
}

function calcular(){
    let conta = document.getElementById("display").value;

    let resultado = eval(conta);

    document.getElementById("display").value = resultado;
}

function porcentagem(){
    let valor = document.getElementById("display").value;
    document.getElementById("display").value = valor / 100
}