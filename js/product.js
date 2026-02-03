// Espera a que todo el contenido del DOM esté cargado antes de ejecutar el script
document.addEventListener('DOMContentLoaded', () => {

  // -------------------------
  //  FILTRO DE CATEGORÍAS
  // -------------------------
  const categoryItems = document.querySelectorAll('.categories li');
  const subcategoryLists = document.querySelectorAll('.subcategories');

  // Mostrar solo la subcategoría activa
  const activeCategory = document.querySelector('.categories li.active');
  subcategoryLists.forEach(sub => {
    sub.style.display =
      sub.dataset.category === activeCategory.dataset.category
        ? 'block'
        : 'none';
  });

  categoryItems.forEach(cat => {
    cat.addEventListener('click', () => {
      categoryItems.forEach(c => c.classList.remove('active'));
      cat.classList.add('active');

      subcategoryLists.forEach(sub => {
        sub.style.display =
          sub.dataset.category === cat.dataset.category
            ? 'block'
            : 'none';
      });

      const section = document.getElementById(cat.dataset.category);
      if (section) {
        section.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });

  // -------------------------
  // FILTRO POR SUBCATEGORÍA
  // -------------------------
  const products = document.querySelectorAll('.card');

  subcategoryLists.forEach(list => {
    list.querySelectorAll('li').forEach(item => {
      item.addEventListener('click', () => {
        const subcategory = item.textContent.trim().toLowerCase();

        products.forEach(product => {
          const categories = product
            .dataset.category
            .toLowerCase()
            .split(',');

          product.style.display =
            categories.includes(subcategory) || subcategory === 'todos'
              ? 'block'
              : 'none';
        });
      });
    });
  });

  // -------------------------
  //  BUSCADOR DE PRODUCTOS
  // -------------------------
  const buscador = document.getElementById('buscador');

  buscador.addEventListener('input', () => {
    const filtro = buscador.value.toLowerCase();

    products.forEach(card => {
      const nombre = card.querySelector('h3').textContent.toLowerCase();
      card.style.display = nombre.includes(filtro) ? 'block' : 'none';
    });
  });

  // -------------------------
  //  GUARDAR ORDEN ORIGINAL 🔥 (FIX DEL HEADER)
  // -------------------------
  const originalHTML = new Map();

  document.querySelectorAll('.content .grid').forEach(grid => {
    originalHTML.set(grid, grid.innerHTML);
  });

  // -------------------------
  //  ORDENAMIENTO DE PRECIOS
  // -------------------------
  const selects = document.querySelectorAll('.content-header select');

  selects.forEach(select => {
    select.addEventListener('change', () => {
      const section = select.closest('.content');
      const grid = section.querySelector('.grid');
      const cardsArray = Array.from(grid.querySelectorAll('.card'));

      const opcion = select.value;

      if (opcion === 'Precio menor a mayor') {
        cardsArray.sort((a, b) => getPrice(a) - getPrice(b));
      }

      if (opcion === 'Precio mayor a menor') {
        cardsArray.sort((a, b) => getPrice(b) - getPrice(a));
      }

      if (opcion === 'Ordenar por popularidad') {
        grid.innerHTML = originalHTML.get(grid);
        return;
      }

      grid.innerHTML = '';
      cardsArray.forEach(card => grid.appendChild(card));
    });
  });

  function getPrice(card) {
    const priceText = card
      .querySelector('.price')
      .textContent
      .replace(/[^0-9.,]/g, '')
      .replace(',', '.');

    return parseFloat(priceText) || 0;
  }

});
