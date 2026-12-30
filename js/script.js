// Форма пока ничего не отправляет на сервер.
// После проверки полей показываем сообщение об успехе.
const form = document.querySelector('#order-form');
const message = document.querySelector('#form-message');

form.addEventListener('submit', function (event) {
  event.preventDefault();
  message.innerHTML = '<div class="alert alert-success mb-0">Спасибо! Перезвоним вам за 15 минут.</div>';
  form.reset();
});
