function sumarLike(btn) {
    // Buscar el span contador dentro de la misma tarjeta que llama a la función
    const contador = btn.parentElement.querySelector(".contador");

    // Convertir texto a número
    let total = parseInt(contador.textContent);
    // aumentar en 1 el total de likes
    total++;

    // Actualizar contador en pantalla
    contador.textContent = total;
}