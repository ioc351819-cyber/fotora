// Login de demonstração: não confere a senha. Troque por autenticação real.
document.getElementById('loginForm').addEventListener('submit', e => {
  e.preventDefault();
  sessionStorage.setItem('fotora-logado', '1');
  location.href = 'upload.html';
});
