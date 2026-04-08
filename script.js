const form = document.querySelector("#authForm");
const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");
const confirmPasswordGroup = document.getElementById("confirmPasswordGroup");
const confirmPasswordInput = document.getElementById("confirmPassword");
const togglePassword = document.getElementById("togglePassword");
const emailError = document.getElementById("emailError");
const darkModeToggle = document.getElementById("darkModeToggle");
const switchMode = document.getElementById("switchMode");
const formTitle = document.getElementById("formTitle");
const submitButton = document.getElementById("submitButton");
const cardTitle = document.getElementById("cardTitle");

let isRegisterMode = false;

const setMode = (register) => {
  isRegisterMode = register;
  formTitle.textContent = register ? "Create account" : "Sign in";
  submitButton.textContent = register ? "Register" : "Login";
  cardTitle.textContent = register ? "Join Us" : "Welcome Back";
  switchMode.textContent = register ? "Sign in" : "Register";
  confirmPasswordGroup.classList.toggle("hidden", !register);
};

const resetForm = () => {
  form.reset();
  emailError.textContent = "";
};

const showShake = () => {
  form.classList.add("shake");
  setTimeout(() => form.classList.remove("shake"), 300);
};

form.addEventListener("submit", (e) => {
  e.preventDefault();

  const email = emailInput.value.trim();
  const password = passwordInput.value.trim();
  let valid = true;

  if (!email) {
    emailError.textContent = "Email is required";
    valid = false;
  } else {
    emailError.textContent = "";
  }

  if (!password) {
    valid = false;
  }

  if (isRegisterMode) {
    const confirmPassword = confirmPasswordInput.value.trim();
    if (!confirmPassword || confirmPassword !== password) {
      valid = false;
      emailError.textContent = "Passwords do not match";
    }
  }

  if (!valid) {
    showShake();
    return;
  }

  if (password.length < 6) {
    alert("Password must be at least 6 characters");
    return;
  }

  if (isRegisterMode) {
    alert("Account created successfully ✅");
  } else {
    alert("Login Successful ✅");
  }
  resetForm();
});

switchMode.addEventListener("click", (e) => {
  e.preventDefault();
  setMode(!isRegisterMode);
  resetForm();
  passwordInput.type = "password";
  togglePassword.textContent = "👁️";
});

togglePassword.addEventListener("click", () => {
  const isPassword = passwordInput.type === "password";
  passwordInput.type = isPassword ? "text" : "password";
  togglePassword.textContent = isPassword ? "🙈" : "👁️";
  passwordInput.focus();
});

darkModeToggle.addEventListener("click", () => {
  document.body.classList.toggle("dark");
});

setMode(false);
