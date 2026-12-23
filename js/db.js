// Guarda os vídeos no navegador (IndexedDB). Só aparecem neste aparelho.
function banco(modo, acao) {
  return new Promise((ok, erro) => {
    const abrir = indexedDB.open('fotora', 1);
    abrir.onupgradeneeded = () => abrir.result.createObjectStore('videos', { keyPath: 'id', autoIncrement: true });
    abrir.onerror = () => erro(abrir.error);
    abrir.onsuccess = () => {
      const db = abrir.result;
      const tx = db.transaction('videos', modo);
      const pedido = acao(tx.objectStore('videos'));
      tx.oncomplete = () => { db.close(); ok(pedido.result); };
      tx.onabort = () => { db.close(); erro(tx.error); };
    };
  });
}
