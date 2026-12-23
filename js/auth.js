if (!sessionStorage.getItem('fotora-logado')) location.replace('login.html');
document.getElementById('sair').addEventListener('click', () => {
  sessionStorage.removeItem('fotora-logado');
  location.href = 'login.html';
});
