// Task 6: client-side form validation with clear feedback
const form = document.getElementById('signup');
const fields = {
  name:     v => v.trim().length >= 3 ? '' : 'Name must be at least 3 characters.',
  email:    v => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v) ? '' : 'Enter a valid email like name@example.com.',
  phone:    v => /^[6-9]\d{9}$/.test(v) ? '' : 'Enter a 10 digit Indian mobile number.',
  password: v => v.length < 8 ? 'Password must be at least 8 characters.' : !/\d/.test(v) ? 'Password needs at least one number.' : '',
  confirm:  v => v === document.getElementById('password').value && v !== '' ? '' : 'Passwords do not match.'
};

function check(id) {
  const input = document.getElementById(id);
  const error = fields[id](input.value);
  input.nextElementSibling.textContent = error;           // show the message under the field
  input.classList.toggle('invalid', error !== '');
  input.classList.toggle('valid', error === '');
  input.setAttribute('aria-invalid', error !== '');
  return error === '';
}

Object.keys(fields).forEach(id => {
  const input = document.getElementById(id);
  input.addEventListener('blur', () => check(id));         // check when the user leaves the field
  input.addEventListener('input', () => { if (input.classList.contains('invalid')) check(id); });
});

form.addEventListener('submit', e => {
  e.preventDefault();
  const results = Object.keys(fields).map(check);          // check every field
  const ok = results.every(Boolean);
  document.getElementById('success').hidden = !ok;
  if (!ok) document.querySelector('.invalid').focus();     // jump to the first mistake
  else form.reset(), document.querySelectorAll('input').forEach(i => i.classList.remove('valid'));
});
