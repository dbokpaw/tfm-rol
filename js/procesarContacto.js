// Animaciones y funcionalidades para la página de resultados
document.addEventListener('DOMContentLoaded', function() {
    // Animación de aparición escalonada para los grupos de información
    const infoGroups = document.querySelectorAll('.info-group');
    
    infoGroups.forEach((group, index) => {
        // Esto es para añadir delay escalonado
        group.style.animationDelay = `${index * 0.15}s`;
        group.classList.add('animate-in');
        
        // El efecto de aparición adicional para elementos internos
        const infoItems = group.querySelectorAll('.info-item');
        infoItems.forEach((item, itemIndex) => {
            item.style.transitionDelay = `${(index * 0.15) + (itemIndex * 0.05)}s`;
            item.classList.add('fade-in');
        });
    });

    // Animación de contador para los caracteres del mensaje
    const charCountElement = document.querySelector('.char-count');
    if (charCountElement) {
        const finalCount = parseInt(charCountElement.textContent);
        let currentCount = 0;
        
        const counterInterval = setInterval(() => {
            if (currentCount >= finalCount) {
                charCountElement.textContent = finalCount + ' caracteres';
                clearInterval(counterInterval);
                
                // Para añadir efecto de completado
                charCountElement.classList.add('count-complete');
            } else {
                currentCount += Math.max(1, Math.ceil(finalCount / 25));
                if (currentCount > finalCount) currentCount = finalCount;
                charCountElement.textContent = currentCount + ' caracteres';
                
                // Cambia el color progresivamente
                const progress = currentCount / finalCount;
                if (progress > 0.8) {
                    charCountElement.style.color = '#cd4f5b';
                } else if (progress > 0.6) {
                    charCountElement.style.color = '#cf9597';
                }
            }
        }, 40);
    }

    // Efecto de hover para los study tags
    const studyTags = document.querySelectorAll('.study-tag');
    studyTags.forEach(tag => {
        tag.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-2px) scale(1.05)';
            this.style.boxShadow = '0 6px 20px rgba(207, 149, 151, 0.3)';
        });
        
        tag.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
            this.style.boxShadow = '0 2px 8px rgba(207, 149, 151, 0.2)';
        });
    });

    // Efecto de pulsación para los botones
    const backBtn = document.querySelector('.back-btn');
    const printBtn = document.querySelector('.print-btn');
    
    [backBtn, printBtn].forEach(btn => {
        if (btn) {
            btn.addEventListener('click', function(e) {
                // Efecto de pulsación
                this.style.transform = 'scale(0.95)';
                setTimeout(() => {
                    this.style.transform = '';
                }, 150);
                
                // Para el botón de imprimir, prevenir comportamiento por defecto después de la animación
                if (this === printBtn) {
                    setTimeout(() => {
                        window.print();
                    }, 200);
                }
            });
        }
    });

    // Efecto de parallax muuuuy sutil en el card principal
    const resultsCard = document.querySelector('.results-card');
    if (resultsCard) {
        document.addEventListener('mousemove', (e) => {
            const xAxis = (window.innerWidth / 2 - e.pageX) / 25;
            const yAxis = (window.innerHeight / 2 - e.pageY) / 25;
            
            resultsCard.style.transform = `rotateY(${xAxis}deg) rotateX(${yAxis}deg)`;
        });

        // Reset cuando el ratón sale
        document.addEventListener('mouseleave', () => {
            resultsCard.style.transform = 'rotateY(0deg) rotateX(0deg)';
            resultsCard.style.transition = 'transform 0.5s ease';
        });

        // Reset suave cuando el ratón entra
        document.addEventListener('mouseenter', () => {
            resultsCard.style.transition = 'none';
        });
    }

    // Highlight de campos importantes al hacer scroll
    const observerOptions = {
        threshold: 0.5,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('highlight');
                setTimeout(() => {
                    entry.target.classList.remove('highlight');
                }, 2000);
            }
        });
    }, observerOptions);

    // Para observar grupos importantes
    const importantGroups = document.querySelectorAll('.info-group');
    importantGroups.forEach(group => {
        observer.observe(group);
    });

    // Efecto de confeti al cargar la página (tmb sutil)
    setTimeout(() => {
        createConfetti();
    }, 1000);
});

// Función para crear efecto confeti sutil
function createConfetti() {
    const confettiCount = 15;
    const colors = ['#cf9597', '#cd4f5b', '#f8d7db', '#ff9aa2'];
    
    for (let i = 0; i < confettiCount; i++) {
        const confetti = document.createElement('div');
        confetti.className = 'confetti';
        confetti.style.cssText = `
            position: fixed;
            width: 8px;
            height: 8px;
            background: ${colors[Math.floor(Math.random() * colors.length)]};
            top: -10px;
            left: ${Math.random() * 100}%;
            opacity: 0.7;
            border-radius: 1px;
            pointer-events: none;
            z-index: 1000;
        `;
        
        document.body.appendChild(confetti);
        
        // Animación
        const animation = confetti.animate([
            { transform: 'translateY(0) rotate(0deg)', opacity: 0.7 },
            { transform: `translateY(${window.innerHeight}px) rotate(${360 + Math.random() * 360}deg)`, opacity: 0 }
        ], {
            duration: 2000 + Math.random() * 2000,
            easing: 'cubic-bezier(0.1, 0.8, 0.3, 1)'
        });
        
        animation.onfinish = () => confetti.remove();
    }
}

// Función para copiar email al portapapeles
function copyEmail() {
    const email = 'sogonz06@ucm.es';
    navigator.clipboard.writeText(email).then(() => {
        // Mostrar notificación de copiado
        showNotification('📧 Email copiado al portapapeles');
    });
}

// Función para mostrar notificaciones
function showNotification(message) {
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: linear-gradient(135deg, #cf9597, #cd4f5b);
        color: white;
        padding: 12px 20px;
        border-radius: 10px;
        font-family: var(--font-accent);
        font-weight: 600;
        z-index: 10000;
        box-shadow: 0 4px 20px rgba(0,0,0,0.15);
        transform: translateX(100%);
        transition: transform 0.3s cubic-bezier(0.4, 0, 0.2, 1);
    `;
    
    document.body.appendChild(notification);
    
    // Animación de entrada
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    // Auto-remover después de 3 segundos
    setTimeout(() => {
        notification.style.transform = 'translateX(100%)';
        setTimeout(() => {
            notification.remove();
        }, 300);
    }, 3000);
}

// Mejora de accesibilidad para teclado
document.addEventListener('keydown', function(e) {
    // Navegación con teclado entre elementos interactivos
    if (e.key === 'Tab') {
        const focusableElements = document.querySelectorAll('button, a, input, textarea, [tabindex]:not([tabindex="-1"])');
        const currentElement = document.activeElement;
        const currentIndex = Array.from(focusableElements).indexOf(currentElement);
        
        if (currentIndex !== -1) {
            // Añadir efecto visual al elemento enfocado
            currentElement.classList.add('keyboard-focus');
            
            // Quitar la clase cuando se pierde el foco
            currentElement.addEventListener('blur', function() {
                this.classList.remove('keyboard-focus');
            }, { once: true });
        }
    }
});