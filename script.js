const formLogin = document.getElementById('formLogin')
const inputUsuario = document.getElementById('inputUsuario')
const inputContrasenia = document.getElementById('inputContrasenia')

const sesion = JSON.parse(localStorage.getItem('sesion'));
if (sesion && sesion.logged) {
  window.location.href = "private.html";
}

formLogin.addEventListener('submit', (e) =>{

    const usuario = inputUsuario.value.trim()
    const contrasenia = inputContrasenia.value.trim()

    if(!usuario || !contrasenia){
        alert('complete todos los campos')
        return
    }

    localStorage.setItem('sesion', JSON.stringify({
        usuario,
        logged:true
    }))

    window.location.href = "private.html"

})