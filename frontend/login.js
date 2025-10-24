// simple local demo auth (stores a demo user if you register)
const TOKEN_KEY = "tf_token";
const DEMO_USER_KEY = "tf_demo_user";

document.getElementById("btnLogin").addEventListener("click", () => {
  const email = document.getElementById("login-email").value.trim();
  const pass = document.getElementById("login-pass").value;
  if (!email || !pass) {
    alert("Enter email and password");
    return;
  }

  const demo = JSON.parse(localStorage.getItem(DEMO_USER_KEY) || "null");
  if (demo && demo.email === email && demo.pass === pass) {
    localStorage.setItem(TOKEN_KEY, "mock:" + email);
    window.location.href = "task.html";
    return;
  }

  // quick login without registration (for demo)
  localStorage.setItem(TOKEN_KEY, "mock:" + email);
  window.location.href = "task.html";
});

document.getElementById("btnToRegister").addEventListener("click", () => {
  window.location.href = "register.html";
});
