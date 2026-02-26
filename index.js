function actualizarTotal() {
    let precio = Number(document.querySelector('.precio-inicial').textContent);
    let cantidad = Number(document.querySelector('.cantidad').textContent);

    let total = precio * cantidad;

    document.querySelector('.valor-total').textContent = total;
}

// seleccionar todos los botones (+ y -)
let botones = document.querySelectorAll('button');

botones.forEach(function(boton) {
    boton.addEventListener('click', function() {
        // espera que el botón cambie la cantidad primero
        setTimeout(actualizarTotal, 0);
    });
});




