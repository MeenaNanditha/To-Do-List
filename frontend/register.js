const DEMO_USER_KEY = "tf_demo_user";
document.getElementById("btnRegister").addEventListener("click", () => {
  const name = document.getElementById("reg-name").value.trim();
  const email = document.getElementById("reg-email").value.trim();
  const pass = document.getElementById("reg-pass").value;
  if (!name || !email || !pass) {
    alert("Fill all fields");
    return;
  }
  localStorage.setItem(DEMO_USER_KEY, JSON.stringify({ name, email, pass }));
  alert("Registered (local demo). You can now login.");
  window.location.href = "login.html";
});
document.getElementById("btnToLogin").addEventListener("click", () => {
  window.location.href = "login.html";
});
