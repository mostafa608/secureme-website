function checkPassword() {
  const password = document.getElementById("passwordInput")?.value || '';
  const result = document.getElementById("result");
  let strength = 0;

  if (password.length >= 8) strength++;
  if (/[A-Z]/.test(password)) strength++;
  if (/[a-z]/.test(password)) strength++;
  if (/[0-9]/.test(password)) strength++;
  if (/[@$!%*?&]/.test(password)) strength++;

  const levels = ["Very Weak", "Weak", "Medium", "Strong", "Very Strong"];
  const color = ["#ff4444", "#ff8844", "#ffaa00", "#00cc66", "#00ff99"];

  if (!result) return;
  if (strength > 0 && strength <= levels.length) {
    result.style.color = color[strength - 1];
    result.innerHTML = `Strength: <b>${levels[strength - 1]}</b>`;
  } else {
    result.style.color = "#ff4444";
    result.innerHTML = `Strength: <b>Too Weak</b>`;
  }
}

// Enter support
document.addEventListener('DOMContentLoaded', ()=>{
  const input = document.getElementById('passwordInput');
  if (input) input.addEventListener('keypress', (e)=> { if (e.key === 'Enter') checkPassword(); });
});