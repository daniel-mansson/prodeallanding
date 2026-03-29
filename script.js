(function () {
  'use strict';

  document.addEventListener('DOMContentLoaded', function () {
    var form = document.querySelector('.hero__form');
    if (!form) return;

    var button = form.querySelector('.hero__button');
    var formGroup = form.querySelector('.hero__form-group');
    var message = form.querySelector('.hero__message');
    var originalButtonText = button.textContent;

    form.addEventListener('submit', function (e) {
      e.preventDefault();

      var email = form.querySelector('.hero__input').value;
      var action = form.getAttribute('action');

      button.disabled = true;
      button.textContent = 'Sending\u2026';

      message.textContent = '';
      message.className = 'hero__message';
      message.style.display = 'none';

      fetch(action, {
        method: 'POST',
        headers: {
          'Accept': 'application/json',
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ email: email })
      })
        .then(function (response) {
          if (response.ok) {
            formGroup.style.display = 'none';
            form.querySelector('.hero__form-note').style.display = 'none';
            message.textContent = "You\u2019re on the list. We\u2019ll be in touch.";
            message.classList.add('hero__message--success');
            message.style.display = 'block';
          } else {
            showError();
          }
        })
        .catch(function (err) {
          console.error('Form submission failed:', err);
          showError();
        });

      function showError() {
        message.textContent = 'Something went wrong. Please try again.';
        message.classList.add('hero__message--error');
        message.style.display = 'block';
        button.disabled = false;
        button.textContent = originalButtonText;
      }
    });
  });
})();
