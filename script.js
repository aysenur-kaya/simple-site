document.getElementById('changeBtn').addEventListener('click', () => {
  const h = document.getElementById('greeting');
  h.textContent = h.textContent === 'Merhaba, GitHub!' ? 'Selam, Ayşenur!' : 'Merhaba, GitHub!';
});
