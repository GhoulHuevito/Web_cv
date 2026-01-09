// Client-side demo authentication and validation
(function(){
  const form = document.getElementById('login-form');
  const msg = document.getElementById('msg');
  const toggle = document.getElementById('toggle-pw');
  const pw = document.getElementById('password');

  toggle.addEventListener('click', ()=>{
    const isPwd = pw.type === 'password';
    pw.type = isPwd ? 'text' : 'password';
    toggle.textContent = isPwd ? 'Hide' : 'Show';
    toggle.setAttribute('aria-label', isPwd ? 'Hide password' : 'Show password');
  });

  form.addEventListener('submit', (e)=>{
    e.preventDefault();
    msg.textContent = '';
    const username = form.username.value.trim();
    const password = form.password.value;

    if(!username || !password){
      msg.textContent = 'Please enter both username and password.';
      return;
    }

    // Demo check — replace with server-side authentication in production
    const isAuth = (username === 'admin' && password === '123');
    if(isAuth){
      msg.style.color = 'green';
      msg.textContent = 'Login successful — redirecting...';
      setTimeout(()=>{
        // In a real app you'd navigate to a protected page
        window.location.href = './recruiter.html';
      },800);
    } else {
      msg.style.color = '#b91c1c';
      msg.textContent = 'Invalid username or password.';
    }
  });
})();
