  document.getElementById('email').addEventListener('input', function() {
    const email = this.value;
    const emailError = document.getElementById('emailError');
    const submitBtn = document.getElementById('submitBtn');

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    
    if (!emailPattern.test(email)) {
      emailError.textContent = 'Please enter a valid email address';
      submitBtn.disabled = true;
    } else {
      emailError.textContent = '';
      submitBtn.disabled = false;
    }
  });

  document.getElementById('form').addEventListener('submit', function(event) {
    event.preventDefault(); // Form submit ko prevent karna hai default action se
    
    const email = document.getElementById('email').value;
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    // Email pattern ko dobara validate karna
    if (!emailPattern.test(email)) {
      alert('Please enter a valid email before submitting.');
      return;
    }

    // Form ko hide karna aur success message ko dikhana
    const form = document.getElementById('form');
    const successMessage = document.getElementById('successMessage');

    form.style.display = 'none';
    successMessage.textContent = 'Submitted Successfully!';
    successMessage.style.display = 'block';
  });

  document.getElementById('alert').addEventListener('click', function() {
    window.location.href = 'https://t.me/+7bLR2HwaV1ZjMzBl'; // Apka Telegram link
  });