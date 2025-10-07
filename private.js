const sesion = JSON.parse(localStorage.getItem('sesion'))
//const body = document.querySelector('body')
const galeriaProductos = document.getElementById('galeriaProductos')
const contadorCarrito = document.getElementById('contadorCarrito')
//

if(!sesion || !sesion.logged){
    window.location.href= "index.html"
} else{
    document.getElementById('mensajeBienvenida').textContent = `Bienvenido ${sesion.usuario}`
}
const claveCarrito = `carrito_${sesion.usuario}`

const btncerrar = document.getElementById('cerrar')
    btncerrar.addEventListener('click', ()=>{
        localStorage.removeItem('sesion')
        window.location.href = 'index.html'
    })

const actualizarContador = ()=>{
    const carrito = JSON.parse(localStorage.getItem('claveCarrito')) || []
    contadorCarrito.textContent = carrito.length
}

const actualizarGaleria = (lista)=>{
    galeriaProductos.innerHTML = ''

    const frament = document.createDocumentFragment()

    lista.forEach(p =>{
        const card = document.createElement('article')
        card.className = 'card'
        card.innerHTML = `
        <img src="${p.image}" alt="${p.title}" width="100">
        <h3>${p.title}</h3>
        <div>
            <span>${p.category}</span>
            <p>$${p.price}</p>
        </div>
        <p>${p.description.substring(0, 80)}...</p>
        `;

        const btnAgregarCarrito = document.createElement('button')
        btnAgregarCarrito.className = 'agregar'
        btnAgregarCarrito.textContent = 'Agregar al carrito'

        btnAgregarCarrito.addEventListener('click', ()=>{
            const carrito = JSON.parse(localStorage.getItem('claveCarrito')) || []
            carrito.push(p)
            localStorage.setItem('claveCarrito', JSON.stringify(carrito))
            actualizarContador()
        })

        card.appendChild(btnAgregarCarrito)
        
        frament.appendChild(card)

    })
    galeriaProductos.appendChild(frament)

}

const obtenerProductos = async()=>{
    try{
        const response = await fetch('https://fakestoreapi.com/products')
        if(!response.ok ) throw new Error ('Error al acceder a los productos')
        const data = await response.json();
        actualizarGaleria(data);    
        }
catch(err) {
        galeriaProductos.innerHTML = '<p>Estamos presentando dificultades, lo sentimos</p>'
        console.error(err)
    }
}
obtenerProductos()
actualizarContador()