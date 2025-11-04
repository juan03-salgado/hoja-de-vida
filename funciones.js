function EnviarCorreo(event){
    event.preventDefault();

    let destinatario = document.getElementById("destinatario").value;
    let email = document.getElementById("de").value;
    let asunto = document.getElementById("asunto").value;
    let mensaje = document.getElementById("mensaje").value;

    if(destinatario === "" || email === "" || asunto === "" || mensaje === ""){
        document.getElementById("resultado").innerHTML = "";
        Swal.fire({
            position: 'top',
            icon: 'error',
            text: 'Completa todos los campos del formulario'
        })
    } else {
        Swal.fire({
            position: 'top',
            icon: 'success',
            text: 'Correo enviado correctamente'   
     });
}
    $(document).ready(function(){
    $(".card").hide().fadeIn(1000);
    });
}

    $(document).ready(function(){
    $(".cv").hide();
    $(".cv").fadeIn(500); 
}); 
