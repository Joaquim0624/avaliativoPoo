document.addEventListener('DOMContentLoaded', () => {
  const navbar = document.getElementById('navbar');
  const mobileToggle = document.getElementById('mobile-toggle');
  const navMenu = document.getElementById('nav-menu');
  const navLinks = document.querySelectorAll('.nav-link');

  window.addEventListener('scroll', () => {
    if (navbar) {
      if (window.scrollY > 20) {
        navbar.classList.add('scrolled');
      } else {
        navbar.classList.remove('scrolled');
      }
    }
  });

  if (mobileToggle && navMenu) {
    mobileToggle.addEventListener('click', () => {
      navMenu.classList.toggle('active');
    });
  }

  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      if (navMenu) {
        navMenu.classList.remove('active');
      }
    });
  });


  const heroForm = document.getElementById('hero-form');
  const heroEmail = document.getElementById('hero-email');

  if (heroForm && heroEmail) {
    heroForm.addEventListener('submit', async (e) => {
      e.preventDefault(); 
      const email = heroEmail.value;

      try {
        const response = await fetch('http://localhost:3333/api/clientes/paginaDoCliente', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({
            nome: 'Novo Utilizador', 
            email: email,
            senha: 'senhaPadrao123', 
            saldo: 0.00
          })
        });

        const data = await response.json();

        if (response.ok) {
          alert('Parabéns! Conta criada e salva no MySQL com sucesso!');
          heroEmail.value = '';
        } else {
          alert(`Erro ao cadastrar: ${data.mensagem || 'Verifique os dados.'}`);
        }
      } catch (error) {
        console.error('Erro de conexão:', error);
        alert('Não foi possível conectar com a API do backend.');
      }
    });
  }
});