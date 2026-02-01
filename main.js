var API_URL = 'https://dummyjson.com/products';
var LIMITE = 9;

window.addEventListener('load', function() {
  buscarProductos('');
});
document.getElementById('searchBtn').addEventListener('click', function() {
  var texto = document.getElementById('searchInput').value.trim();
  buscarProductos(texto);
});

const buscarProductos = (texto) => {
  document.getElementById('loadingState').style.display = 'block';
  document.getElementById('productsGrid').style.display = 'none';
  document.getElementById('emptyState').style.display = 'none';

  var url = '';

  if (texto === '') {
    url = API_URL + '?limit=' + LIMITE;
  } else {
    url = API_URL + '/search?q=' + texto + '&limit=' + LIMITE;
  }

  fetch(url)
    .then(respuesta => respuesta.json()) 
    .then(datos => {
      var productos = datos.products;
      console.log("Datos recibidos:", productos); 
      document.getElementById('loadingState').style.display = 'none';

      if (productos.length === 0) {
        document.getElementById('emptyState').style.display = 'block';
        document.getElementById('resultsCount').textContent = '';
        return;
      }
      if (texto !== '') {
        document.getElementById('resultsCount').textContent = 'Resultados para "' + texto + '": ' + productos.length + ' producto(s)';
      } else {
        document.getElementById('resultsCount').textContent = 'Mostrando ' + productos.length + ' productos';
      }

      document.getElementById('productsGrid').style.display = 'grid';
      mostrarProductos(productos);
    })
    .catch(error => {
      console.error("Error al cargar los productos:", error);
      document.getElementById('loadingState').style.display = 'none';
      document.getElementById('emptyState').style.display = 'block';
    })
}

function mostrarProductos(productos) {
  var grid = document.getElementById('productsGrid');
  grid.innerHTML = ''; 

  for (var i = 0; i < productos.length; i++) {
    var producto = productos[i];
    var tarjeta = document.createElement('div');
    tarjeta.className = 'tarjeta';
    tarjeta.innerHTML =
      '<img src="' + producto.thumbnail + '" alt="' + producto.title + '" />' +
      '<div class="tarjeta-info">' +
        '<h2>' + producto.title + '</h2>' +
        '<p class="categoria">Categoría: ' + producto.category + '</p>' +
        '<p class="precio">$' + producto.price.toFixed(2) + '</p>' +
        '<p class="rating">Rating: ' + producto.rating + ' ★</p>' +
      '</div>';
    tarjeta.onclick = function(producto) {
      return function() {
        window.location.href = 'product.html?id=' + producto.id;
      };
    }(producto);

    grid.appendChild(tarjeta);
  }
}

function clearSearch() {
  document.getElementById('searchInput').value = '';
  buscarProductos('');
}