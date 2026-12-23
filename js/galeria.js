const $ = id => document.getElementById(id);

function contar() {
  const total = $('gallery').children.length;
  $('count').textContent = total === 1 ? '1 vídeo' : total + ' vídeos';
  $('empty').hidden = total > 0;
}

function mostrar(video) {
  const src = URL.createObjectURL(video.arquivo);
  const item = document.createElement('article');
  item.className = 'item';
  item.innerHTML = '<video controls playsinline preload="metadata"></video><div><strong></strong><a>Baixar</a><button type="button">Remover</button></div>';
  item.querySelector('video').src = src;
  item.querySelector('strong').textContent = video.titulo;
  const link = item.querySelector('a');
  link.href = src;
  link.download = video.nome;
  item.querySelector('button').onclick = async () => {
    await banco('readwrite', loja => loja.delete(video.id));
    URL.revokeObjectURL(src);
    item.remove();
    contar();
  };
  $('gallery').prepend(item);
}

banco('readonly', loja => loja.getAll())
  .then(videos => { videos.forEach(mostrar); contar(); })
  .catch(() => { $('count').textContent = 'Não foi possível abrir a galeria neste navegador.'; });
