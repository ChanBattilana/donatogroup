let currentIndices = {};

function moveSlider(id, direction) {
    const slider = document.getElementById(id);
    const slides = slider.children;
    const totalSlides = slides.length;
    
    // Inicializar el índice si no existe
    if (currentIndices[id] === undefined) currentIndices[id] = 0;
    
    // Calcular nueva posición
    currentIndices[id] += direction;
    
    // Efecto Loop (si llega al final vuelve al inicio)
    if (currentIndices[id] >= totalSlides) currentIndices[id] = 0;
    if (currentIndices[id] < 0) currentIndices[id] = totalSlides - 1;
    
    // Aplicar movimiento
    const offset = currentIndices[id] * 100;
    slider.style.transform = `translateX(-${offset}%)`;
}