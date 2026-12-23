const $ = id => document.getElementById(id);
let file = null, url = null;

function choose(f) {
  if (!f) return;
  if (!f.type.startsWith('video/')) return $('msg').textContent = 'Esse arquivo não é um vídeo. Escolha outro.';
  if (f.size > 500 * 1024 * 1024) return $('msg').textContent = 'O vídeo passa de 500 MB. Escolha um menor.';
  if (url) URL.revokeObjectURL(url);
  file = f;
  url = URL.createObjectURL(f);
  $('preview').src = url;
  $('preview').hidden = false;
  $('msg').textContent = '';
}
$('file').addEventListener('change', e => choose(e.target.files[0]));
['dragover', 'dragleave', 'drop'].forEach(type => $('drop').addEventListener(type, e => {
  e.preventDefault();
  $('drop').classList.toggle('over', type === 'dragover');
  if (type === 'drop') choose(e.dataTransfer.files[0]);
}));


$('uploadForm').addEventListener('submit', async e => {
  e.preventDefault();
  if (!file) return $('msg').textContent = 'Escolha um vídeo antes de continuar.';
  const video = { titulo: $('titulo').value.trim() || file.name, nome: file.name, arquivo: file };
  try {
    await banco('readwrite', loja => loja.add(video));
    location.href = 'galeria.html';
  } catch {
    $('msg').textContent = 'Não foi possível salvar. Libere espaço no aparelho ou escolha um vídeo menor.';
  }
});
