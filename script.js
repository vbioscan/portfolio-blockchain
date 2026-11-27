document.addEventListener('DOMContentLoaded', () => {
  // 1. Actualizar año automáticamente en el footer
  document.getElementById('year').textContent = new Date().getFullYear();

  // 2. Cerrar menú móvil automáticamente al hacer clic en un enlace
  const navLinks = document.querySelectorAll('.navbar-nav .nav-link');
  const menuCollapse = document.getElementById('menuNav');
  const bsCollapse = new bootstrap.Collapse(menuCollapse, { toggle: false });

  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      if (menuCollapse.classList.contains('show')) {
        bsCollapse.hide();
      }
    });
  });

  // 3. Filtrado de proyectos por categoría
  const filterButtons = document.querySelectorAll('.filter-btn');
  const projectItems = document.querySelectorAll('.project-item');

  filterButtons.forEach(button => {
    button.addEventListener('click', () => {
      // Actualizar botón activo
      filterButtons.forEach(btn => btn.classList.remove('active'));
      button.classList.add('active');

      const filterValue = button.getAttribute('data-filter');

      projectItems.forEach(item => {
        const category = item.getAttribute('data-category');
        if (filterValue === 'all' || category === filterValue) {
          item.classList.remove('d-none');
        } else {
          item.classList.add('d-none');
        }
      });
    });
  });

  // 4. Botón para copiar email al portapapeles
  const btnCopiar = document.getElementById('btn-copiar-email');
  const alertaCopiado = document.getElementById('alerta-copiado');

  if (btnCopiar) {
    btnCopiar.addEventListener('click', () => {
      const email = btnCopiar.getAttribute('data-email');
      navigator.clipboard.writeText(email).then(() => {
        alertaCopiado.classList.remove('d-none');
        setTimeout(() => {
          alertaCopiado.classList.add('d-none');
        }, 3000);
      });
    });
  }
});