// Função para atualizar o status do card
function atualizarStatus(vida, poder, mana) {
    // Atualiza os números
    document.getElementById('hp-val').innerText = vida;
    document.getElementById('atk-val').innerText = poder;
    document.getElementById('mp-val').innerText = mana;

    // Atualiza as barras visualmente
    document.getElementById('hp-fill').style.width = vida + "%";
    document.getElementById('atk-fill').style.width = poder + "%";
    document.getElementById('mp-fill').style.width = mana + "%";
}

// Exemplo de uso: O herói tomou dano após 2 segundos
setTimeout(() => {
    atualizarStatus(45, 85, 30);
}, 2000);