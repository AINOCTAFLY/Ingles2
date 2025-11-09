document.addEventListener('DOMContentLoaded', () => {
    // 1. Obtener elementos del DOM
    const btnTriste = document.getElementById('btnTriste');
    const titulo = document.getElementById('titulo');
    const mensaje = document.getElementById('mensaje');

    // 2. Definir el evento para el botón
    btnTriste.addEventListener('click', () => {
        // Ejecutar la función de "Alegría"
        hacerFeliz();
    });

    // 3. Función de Animación con JS y CSS
    function hacerFeliz() {
        // 3.1. Cambiar el color del título a un blanco más sólido
        titulo.style.color = '#fff'; 

        // 3.2. Cambiar el mensaje a uno más alegre
        mensaje.textContent = 'Siempre estare esperando por ti por eso somos el Sol y la luna☀️😊';
        
        // 3.3. Ocultar el botón después del clic
        btnTriste.style.display = 'none';

        // 3.4. (Opcional) Crear y mostrar una animación de "confeti" o un corazón grande.
        //     Para este ejemplo, solo aplicaremos una clase de CSS para una animación simple.
        
        // Aplicar una animación de entrada simple al mensaje
        mensaje.classList.add('animado');

        // Generar un pop-up de alerta simple
    }
});