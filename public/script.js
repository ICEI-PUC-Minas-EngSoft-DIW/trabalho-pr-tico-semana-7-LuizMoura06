// 1. Dados iniciais

let nome = prompt("Digite seu nome:");

let renda = Number(prompt("Digite sua renda mensal:"));

while (isNaN(renda)) {
    renda = Number(prompt("Valor inválido! Digite um número para sua renda:"));
}

let quantidadeDespesas = Number(prompt("Quantas despesas você quer informar? (1 a 5)"));

while (isNaN(quantidadeDespesas)) {
    quantidadeDespesas = Number(prompt("Valor inválido! Digite um número entre 1 e 5:"));
}

// Limitar entre 1 e 5
if (quantidadeDespesas < 1) {
    quantidadeDespesas = 1;
} else if (quantidadeDespesas > 5) {
    quantidadeDespesas = 5;
}

// Total de despesas
let totalDespesas = 0;

for (let i = 1; i <= quantidadeDespesas; i++) {
    
    let despesa = Number(prompt("Digite o valor da despesa " + i + ":"));

    // validação
    while (isNaN(despesa)) {
        despesa = Number(prompt("Valor inválido! Digite um número para a despesa " + i + ":"));
    }

    totalDespesas += despesa;
}


let mensagem = "";

if (totalDespesas > renda) {
    mensagem = "Atenção: você gastou mais do que ganhou.";
} else {
    let sobra = renda - totalDespesas;

    if (sobra >= renda * 0.3) {
        mensagem = "Ótimo: boa margem de sobra.";
    } else {
        mensagem = "Ok: dá para melhorar a sobra.";
    }
}

// calcular sobra novamente para exibir
let sobra = renda - totalDespesas;

// montar texto final
let resultado = 
"Nome: " + nome + "\n" +
"Renda: R$ " + renda.toFixed(2) + "\n" +
"Total de despesas: R$ " + totalDespesas.toFixed(2) + "\n" +
"Sobra: R$ " + sobra.toFixed(2) + "\n" +
mensagem;

// mostrar no alert
alert(resultado);

// mostrar no console
console.log("===== RESULTADO =====");
console.log("Nome:", nome);
console.log("Renda: R$", renda.toFixed(2));
console.log("Despesas: R$", totalDespesas.toFixed(2));
console.log("Sobra: R$", sobra.toFixed(2));
console.log("Mensagem:", mensagem);