console.log ("hola mundo...");
function cambiarNombre () {
    const botonTexto = document.getElementById("alerta")
    botonTexto.textContent="hemos cambio el texto del boton"
    alert("el texto ha sido modificado")
}
cambiarNombre();

function cambiarcolor() {
    document.body.style.backgroundColor = "black";
}
