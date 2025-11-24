// --- REFERENCIAS ---
const btnGenerar = document.getElementById('btnGenerar');
const inputNumero = document.getElementById('inputNumero');
const mensajeError = document.getElementById('mensajeError');
const cuerpoModal = document.getElementById('cuerpoModal');
const modalElement = document.getElementById('modalResultados'); // Elemento HTML del modal

// Inicializamos el objeto Modal de Bootstrap
const modalBootstrap = new bootstrap.Modal(modalElement);

// --- LÓGICA DE GENERACIÓN ---
btnGenerar.addEventListener('click', function() {
    const valorUsuario = inputNumero.value;
    
    // Reiniciar estilos de error antes de validar
    mensajeError.classList.add('d-none');
    inputNumero.classList.remove('is-invalid');

    // Validación
    if (valorUsuario === "" || isNaN(valorUsuario)) {
        mensajeError.classList.remove('d-none');
        inputNumero.classList.add('is-invalid');
        return; 
    }

    const numero = parseInt(valorUsuario);
    
    // Construcción de tabla
    let htmlTabla = `<div class="table-responsive">
                        <table class="table table-hover text-center align-middle">
                            <thead class="table-light">
                                <tr>
                                    <th>Operación</th>
                                    <th>Resultado</th>
                                </tr>
                            </thead>
                            <tbody>`;
    
    let i = 1;
    // CICLO DO...WHILE
    do {
        let resultado = numero * i;
        htmlTabla += `<tr>
                        <td>${numero} x ${i}</td>
                        <td class="fw-bold text-primary">${resultado}</td>
                      </tr>`;
        i++;
    } while (i <= 12);
    
    htmlTabla += `</tbody></table></div>`;

    cuerpoModal.innerHTML = htmlTabla;
    modalBootstrap.show();
});

// --- LIMPIEZA AUTOMÁTICA ---
// Escuchamos el evento nativo de Bootstrap cuando el modal termina de ocultarse
modalElement.addEventListener('hidden.bs.modal', function () {
    // 1. Limpiar el input
    inputNumero.value = '';
    
    // 2. Quitar clases de error si quedaron
    inputNumero.classList.remove('is-invalid');
    mensajeError.classList.add('d-none');
    
    // 3. Poner el foco en el input para escribir rápido de nuevo
    inputNumero.focus();
});