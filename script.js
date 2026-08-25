/**
 * Script do CinePico - Animações GSAP e Carrossel Infinito
 */

document.addEventListener('DOMContentLoaded', () => {

    // --- 1. Animações Iniciais com GSAP ---
    gsap.from(".logo", { duration: 1, y: -50, opacity: 0, ease: "bounce" });
    gsap.from(".nav-link", { duration: 1, opacity: 0, delay: 0.5, stagger: 0.2 });
    gsap.from(".hero-title", { duration: 1.2, y: 30, opacity: 0, delay: 0.8 });
    gsap.from(".hero-subtitle", { duration: 1.2, y: 30, opacity: 0, delay: 1 });

    // --- 2. Lógica do Carrossel Infinito (4 cards visíveis) ---
    const track = document.getElementById('carouselTrack');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    
    // Clona os primeiros e últimos elementos para criar o loop sem fim
    const slides = Array.from(track.children);
    const visibleCards = 4;
    
    // Clonando os primeiros 4 no final e os últimos 4 no início
    for (let i = 0; i < visibleCards; i++) {
        const cloneFirst = slides[i].cloneNode(true);
        const cloneLast = slides[slides.length - 1 - i].cloneNode(true);
        track.appendChild(cloneFirst);
        track.insertBefore(cloneLast, track.firstChild);
    }

    const allSlides = Array.from(track.children);
    let currentIndex = visibleCards; // Começa no primeiro slide real
    let isTransitioning = false;

    // Define a largura base do card em porcentagem (25% = 4 em tela)
    const cardWidthPercent = 25;

    // Posiciona o carrossel no local inicial correto sem transição
    track.style.transform = `translateX(-${currentIndex * cardWidthPercent}%)`;

    function updateCarousel(animate = true) {
        if (animate) {
            track.style.transition = 'transform 0.4s ease-in-out';
        } else {
            track.style.transition = 'none';
        }
        track.style.transform = `translateX(-${currentIndex * cardWidthPercent}%)`;
    }

    nextBtn.addEventListener('click', () => {
        if (isTransitioning) return;
        isTransitioning = true;
        currentIndex++;
        updateCarousel(true);
    });

    prevBtn.addEventListener('click', () => {
        if (isTransitioning) return;
        isTransitioning = true;
        currentIndex--;
        updateCarousel(true);
    });

    // Detecta o fim da animação para ajustar a posição de forma transparente (Loop Infinito)
    track.addEventListener('transitionend', () => {
        isTransitioning = false;
        
        // Se chegou nos clones do final -> Teleporta para o início real
        if (currentIndex >= allSlides.length - visibleCards) {
            currentIndex = visibleCards;
            updateCarousel(false);
        }
        
        // Se chegou nos clones do início -> Teleporta para o final real
        if (currentIndex < visibleCards) {
            currentIndex = allSlides.length - (visibleCards * 2);
            updateCarousel(false);
        }
    });

    // Automação do Carrossel (Gira a cada 3.5 segundos)
    let autoPlay = setInterval(() => nextBtn.click(), 3500);

    // Pausa o carrossel ao passar o mouse por cima
    document.querySelector('.carousel-container').addEventListener('mouseenter', () => {
        clearInterval(autoPlay);
    });
    
    document.querySelector('.carousel-container').addEventListener('mouseleave', () => {
        autoPlay = setInterval(() => nextBtn.click(), 3500);
    });

    // --- 3. Controle da Navegação Suave (Scroll/Navegação entre seções) ---
    const navLinks = document.querySelectorAll('.nav-link');

    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            
            // Troca classe ativa
            navLinks.forEach(l => l.classList.remove('active'));
            link.classList.add('active');

            const targetId = link.getAttribute('href');
            const targetSection = document.querySelector(targetId);

            // Animação de rolagem com GSAP
            gsap.to(window, { duration: 1, scrollTo: targetSection, ease: "power2.out" });

            // Animação visual da seção ao entrar
            gsap.fromTo(targetSection, 
                { opacity: 0.5, y: 20 }, 
                { opacity: 1, y: 0, duration: 0.6 }
            );
        });
    });
});
