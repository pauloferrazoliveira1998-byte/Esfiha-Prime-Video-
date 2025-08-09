document.addEventListener('DOMContentLoaded', () => {

    // Comentário: Seleciona os elementos principais do DOM para manipulação
    const body = document.body;
    const themeToggleBtn = document.querySelector('.theme-toggle');
    const movieCards = document.querySelectorAll('.movie-card, .hero .play-btn');
    const videoOverlay = document.getElementById('video-overlay');
    const moviePlayer = document.getElementById('movie-player');
    const closeVideoBtn = document.querySelector('.close-video');
    
    // Comentário: Elementos para a página de login
    const loginForm = document.getElementById('login-form');
    const registerForm = document.getElementById('register-form');
    const showLoginBtn = document.getElementById('show-login');
    const showRegisterBtn = document.getElementById('show-register');

    // Comentário: Função para alternar entre os temas dark e light
    const toggleTheme = () => {
        // Verifica se a classe 'dark-theme' está presente no body
        if (body.classList.contains('dark-theme')) {
            // Se sim, remove a classe e adiciona 'light-theme'
            body.classList.remove('dark-theme');
            body.classList.add('light-theme');
            themeToggleBtn.textContent = 'Tema Dark';
        } else {
            // Se não, remove 'light-theme' e adiciona 'dark-theme'
            body.classList.remove('light-theme');
            body.classList.add('dark-theme');
            themeToggleBtn.textContent = 'Tema Light';
        }
    };

    // Comentário: Adiciona um evento de clique ao botão de troca de tema
    if (themeToggleBtn) {
        themeToggleBtn.addEventListener('click', toggleTheme);
    }
    
    // Comentário: Lógica para abrir o player de vídeo sobreposto
    const openVideoPlayer = (url) => {
        // Define o URL do vídeo no iframe
        moviePlayer.src = url;
        // Adiciona a classe 'visible' para mostrar a sobreposição com animação
        videoOverlay.classList.add('visible');
    };

    // Comentário: Lógica para fechar o player de vídeo
    const closeVideoPlayer = () => {
        // Remove a classe 'visible' para ocultar a sobreposição
        videoOverlay.classList.remove('visible');
        // Pausa o vídeo limpando o src do iframe após um pequeno delay para a transição
        setTimeout(() => {
            moviePlayer.src = '';
        }, 500);
    };

    // Comentário: Adiciona um ouvinte de evento para cada card de filme
    movieCards.forEach(card => {
        card.addEventListener('click', () => {
            // Obtém o URL do vídeo do atributo 'data-video-url'
            const videoUrl = card.dataset.videoUrl;
            if (videoUrl) {
                openVideoPlayer(videoUrl);
            }
        });
    });

    // Comentário: Adiciona um ouvinte de evento para o botão de fechar do player
    if (closeVideoBtn) {
        closeVideoBtn.addEventListener('click', closeVideoPlayer);
    }

    // Comentário: Fecha o player ao clicar fora da área do vídeo
    if (videoOverlay) {
        videoOverlay.addEventListener('click', (e) => {
            if (e.target === videoOverlay) {
                closeVideoPlayer();
            }
        });
    }

    // Comentário: Lógica para a navegação suave (scroll-behavior já está no CSS)
    const navLinks = document.querySelectorAll('nav a');
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            // Prevê o comportamento padrão de navegação para usar o scroll suave
            e.preventDefault();
            // Obtém o ID da seção de destino a partir do href do link
            const targetId = link.getAttribute('href').substring(1);
            const targetSection = document.getElementById(targetId);
            if (targetSection) {
                targetSection.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });

    // Comentário: Lógica para alternar entre formulários de login e cadastro
    if (showRegisterBtn) {
        showRegisterBtn.addEventListener('click', (e) => {
            e.preventDefault();
            loginForm.classList.add('hidden');
            registerForm.classList.remove('hidden');
        });
    }
    if (showLoginBtn) {
        showLoginBtn.addEventListener('click', (e) => {
            e.preventDefault();
            registerForm.classList.add('hidden');
            loginForm.classList.remove('hidden');
        });
    }

    // Comentário: Tratamento de envio de formulários (exemplo simples)
    if (loginForm) {
        loginForm.addEventListener('submit', (e) => {
            e.preventDefault();
            alert('Login realizado com sucesso! (Esta é uma funcionalidade de exemplo)');
            window.location.href = 'index.html';
        });
    }
    if (registerForm) {
        registerForm.addEventListener('submit', (e) => {
            e.preventDefault();
            alert('Cadastro realizado com sucesso! (Esta é uma funcionalidade de exemplo)');
            // Você pode redirecionar para a página de login ou index.html
            loginForm.classList.remove('hidden');
            registerForm.classList.add('hidden');
        });
    }
});