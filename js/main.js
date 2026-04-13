console.log("JS conectado");

// 📲 WhatsApp
function contactar() {
    let numero = "527775041214"; // CAMBIA TU NÚMERO
    let mensaje = "Hola, me interesa tu servicio";
    let url = "https://wa.me/" + numero + "?text=" + encodeURIComponent(mensaje);
    window.open(url, "_blank");
}

// 🔥 ABRIR MODAL
function abrirModal(id){
    let modal = document.getElementById(id);
    if(modal){
        modal.style.display = "block";
    }
}

// 🔥 CERRAR MODAL
function cerrarModal(id){
    document.getElementById(id).style.display = "none";
}

// 🔥 CERRAR AL DAR CLIC AFUERA
window.onclick = function(e){
    if(e.target.classList.contains('modal')){
        e.target.style.display = "none";
    }
}

