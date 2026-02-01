var API_URL = 'https://dummyjson.com/products';

window.addEventListener('load', function() {
  var parametros = new URLSearchParams(window.location.search);
  var productId = parametros.get('id');

  if (productId === null) {
    document.getElementById('loadingState').innerHTML = '<p>No se encontró producto. <a href="index.html">Volver</a></p>';
    return;
  }

  cargarProducto(productId);
});

const cargarProducto = (id) => {
  fetch(API_URL + '/' + id)
    .then(respuesta => respuesta.json()) 
    .then(producto => {
      console.log("Producto recibido:", producto); 
      fetch(API_URL + '/' + id + '/reviews')
        .then(respuesta => respuesta.json()) 
        .then(datosReviews => {

          var reviews = datosReviews.reviews;

          console.log("Reviews recibidos:", reviews); 
          document.getElementById('loadingState').style.display = 'none';
          mostrarDetalle(producto, reviews);
        })
        .catch(error => {

          console.error("Error al cargar opiniones:", error);
          document.getElementById('loadingState').style.display = 'none';
          mostrarDetalle(producto, []);
        })
    })
    .catch(error => {

      console.error("Error al cargar el producto:", error);
      document.getElementById('loadingState').innerHTML = '<p>No se pudo cargar el producto. <a href="index.html">Volver</a></p>';
    })
}

function mostrarDetalle(producto, reviews) {
  var contenido = document.getElementById('detailContenido');
  contenido.style.display = 'block';
  reviews.sort(function(a, b) {
    return b.rating - a.rating;
  });
  var mejoresReviews = reviews.slice(0, 3);

  var reviewsHTML = '';
  for (var i = 0; i < mejoresReviews.length; i++) {
    var rev = mejoresReviews[i];
    var fecha = new Date(rev.date).toLocaleDateString('es-MX');

    reviewsHTML +=
      '<div class="review">' +
        '<p class="review-nombre">' + rev.reviewer.name + '</p>' +
        '<p class="review-fecha">' + fecha + '</p>' +
        '<p class="review-rating">Rating: ' + rev.rating + ' ★</p>' +
        '<p class="review-comentario">"' + rev.comment + '"</p>' +
      '</div>';
  }

  if (mejoresReviews.length === 0) {
    reviewsHTML = '<p>No hay opiniones aún.</p>';
  }

  contenido.innerHTML =
    '<div class="detalle-producto">' +
      '<img src="' + producto.thumbnail + '" alt="' + producto.title + '" class="detalle-imagen" />' +
      '<div class="detalle-info">' +
        '<h2>' + producto.title + '</h2>' +
        '<p class="detalle-descripcion">' + producto.description + '</p>' +
        '<p class="detalle-precio">Precio: $' + producto.price.toFixed(2) + '</p>' +
        '<p class="detalle-marca">Marca: ' + producto.brand + '</p>' +
        '<p class="detalle-rating">Rating: ' + producto.rating + ' ★</p>' +
      '</div>' +
    '</div>' +
    '<div class="seccion-opiniones">' +
      '<h3>Mejores Opiniones</h3>' +
      reviewsHTML +
    '</div>';

  document.title = 'ShopVerse - ' + producto.title;
}