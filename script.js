function falar(texto) {
    // Verifica se o navegador suporta voz
    if ('speechSynthesis' in window) {
        const mensagem = new SpeechSynthesisUtterance(texto);
        mensagem.lang = 'pt-BR';
        mensagem.rate = 0.9; // Velocidade um pouco mais lenta
        window.speechSynthesis.speak(mensagem);
    }
    
    // Simulação de ação (ex: alerta na tela)
    console.log("Ação executada: " + texto);
    alert(texto);
}