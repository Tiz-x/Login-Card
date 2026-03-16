const card = document.getElementById('card');
  let open = false;

  function toggleCard() {
    open = !open;
    card.classList.toggle('open', open);
  }

  function doSignIn() {
    const btn = document.querySelector('.btn-signin');
    btn.textContent = '✓ Welcome!';
    btn.style.background = 'linear-gradient(90deg,#4ade80,#22c55e)';
    btn.style.boxShadow = '0 6px 24px rgba(74,222,128,.45)';
    setTimeout(() => {
      btn.textContent = 'Sign in';
      btn.style.background = '';
      btn.style.boxShadow = '';
    }, 2000);
  }