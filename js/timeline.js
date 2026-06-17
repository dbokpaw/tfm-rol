// Timeline interactiva para curriculum
document.addEventListener('DOMContentLoaded', function() {
    const timelineNodes = document.querySelectorAll('.timeline-node');
    const timelineItems = document.querySelectorAll('.timeline-item');
    
    // Mostrar el primer item por defecto
    if (timelineItems.length > 0) {
        timelineItems[0].style.display = 'block';
        if (timelineNodes.length > 0) {
            timelineNodes[0].classList.add('active');
        }
    }
    
    // Función para manejar el clic en los nodos
    function handleTimelineClick(node) {
        const year = node.getAttribute('data-year');
        
        // Ocultar todos los items
        timelineItems.forEach(item => {
            item.style.display = 'none';
        });
        
        // Mostrar el item correspondiente
        const targetItem = document.getElementById(`content-${year}`);
        if (targetItem) {
            targetItem.style.display = 'block';
        }
        
        // Quitar clase active de todos los nodos
        timelineNodes.forEach(n => {
            n.classList.remove('active');
        });
        
        // Añadir clase active al nodo clickeado
        node.classList.add('active');
    }
    
    // Añadir event listeners a todos los nodos
    timelineNodes.forEach(node => {
        node.addEventListener('click', function() {
            handleTimelineClick(this);
        });
        
        // Soporte para teclado (tema accesibilidad)
        node.addEventListener('keypress', function(e) {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                handleTimelineClick(this);
            }
        });
        
        // Hacer los nodos focusables para accesibilidad
        node.setAttribute('tabindex', '0');
        node.setAttribute('role', 'button');
        node.setAttribute('aria-label', `Mostrar eventos del año ${node.getAttribute('data-year')}`);
    });
    
    // Navegación con teclado
    document.addEventListener('keydown', function(e) {
        if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
            const activeNode = document.querySelector('.timeline-node.active');
            if (activeNode) {
                e.preventDefault();
                const nodesArray = Array.from(timelineNodes);
                const currentIndex = nodesArray.indexOf(activeNode);
                let nextIndex;
                
                if (e.key === 'ArrowRight') {
                    nextIndex = (currentIndex + 1) % nodesArray.length;
                } else {
                    nextIndex = (currentIndex - 1 + nodesArray.length) % nodesArray.length;
                }
                
                handleTimelineClick(nodesArray[nextIndex]);
                nodesArray[nextIndex].focus(); // Mover foco para accesibilidad
            }
        }
    });
});