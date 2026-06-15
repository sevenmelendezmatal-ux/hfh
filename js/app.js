document.addEventListener('DOMContentLoaded', () => {
    cargarcategoria();
    document.getElementById('categoria').addEventListener('change', (e)=> {
        const categoriaeleccionada = e.target.value;
        cargarProductos(categoriaeleccionada);
    })

})

function cargarcategoria() {
    const listacategoria = document.getElementById('categoria')
    fetch('https://dummyjson.com/recipes/tags')
        .then(respuesta => respuesta.json())
        .then(categoria => {
            categoria.forEach(categoria => {
                listacategoria.appendChild(new Option(categoria, categoria))
            });
            cargarcategoria(categoria[0]);

    })
}

function cargarProductos(categoria) {
    const listaProductos = document.getElementById('listaProductos');
    fetch(`https://dummyjson.com/recipes/tag/Pakistani${categoria}`)
        .then(respuesta => respuesta.json())
        .then(productos => {
            listaProductos.innerHTML = '',
            categoria.products.forEach(categoria => {
                const tarjetaProducto = document.createElement('div');
                tarjetaProducto.classList.add('card'); //Agregamos la clase al elemento HTML
                tarjetaProducto.innerHTML = `
                    <img src="${categoria.thumbnail}" alt="${categoria.title}" />
                    <div class="card-2">
                        <h3>${categoria.title}</h3>
                        <p>${categoria.description}</p>
                        <h4>Price: ${categoria.price}</h4>
                    </div>
                `;
                listaProductos.append(tarjetaProducto); 
            });
            console.log(categoria)
        })
}