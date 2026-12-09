// Модальное окно «Связаться»
const modal = document.getElementById('modal');
document.getElementById('openModal').addEventListener('click', () => modal.showModal());
document.getElementById('closeModal').addEventListener('click', () => modal.close());

// Текущий год в подвале
document.getElementById('year').textContent = new Date().getFullYear();
