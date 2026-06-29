// Aguarda o carregamento completo do DOM para evitar erros de execução
document.addEventListener("DOMContentLoaded", () => {
    
    // ==========================================
    // 1. FUNCIONALIDADE: ALTERNADOR DE TEMA (CLARO/ESCURO)
    // ==========================================
    const themeToggleBtn = document.getElementById("theme-toggle");
    
    themeToggleBtn.addEventListener("click", () => {
        // Alterna a classe 'dark-mode' no elemento body
        document.body.classList.toggle("dark-mode");
        
        // Altera o texto do botão de acordo com o estado do tema
        if (document.body.classList.contains("dark-mode")) {
            themeToggleBtn.textContent = "☀️ Modo Claro";
        } else {
            themeToggleBtn.textContent = "🌙 Modo Escuro";
        }
    });

    // ==========================================
    // 2. FUNCIONALIDADE: VALIDAÇÃO DO FORMULÁRIO
    // ==========================================
    const contactForm = document.getElementById("contact-form");

    contactForm.addEventListener("submit", (event) => {
        // Impede o envio padrão do formulário (recarregamento da página)
        event.preventDefault();

        // Captura dos elementos do formulário
        const nome = document.getElementById("nome").value.trim();
        const email = document.getElementById("email").value.trim();
        const mensagem = document.getElementById("mensagem").value.trim();

        // Validação simples de preenchimento dos campos
        if (nome === "" || email === "" || mensagem === "") {
            alert("Por favor, preencha todos os campos do formulário antes de enviar.");
            return;
        }

        // Expressão Regular (Regex) para validação estrutural do e-mail
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            alert("Por favor, insira um endereço de e-mail válido (exemplo: usuario@dominio.com).");
            return;
        }

        // Simulação de envio com sucesso
        alert("Mensagem enviada com sucesso! Obrigado pelo contato.");

        // Limpa todos os campos do formulário após a validação bem-sucedida
        contactForm.reset();
    });
});