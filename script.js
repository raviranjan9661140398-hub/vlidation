const form = document.getElementById("registerForm");
const name = document.getElementById("name");
const email = document.getElementById("email");
const password = document.getElementById("password");
const confirmPassword = document.getElementById("confirmPassword");

// Reusable functions
function showError(input, message) {
  const formGroup = input.parentElement;
  formGroup.className = "form-group fail";
  formGroup.querySelector(".error").innerText = message;
}

function showSuccess(input) {
  const formGroup = input.parentElement;
  formGroup.className = "form-group success";
  formGroup.querySelector(".error").innerText = "";
}

// Individual validations
function checkName() {
  if (name.value.trim() === "") {
    showError(name, "Name is required");
    return false;
  }
  showSuccess(name);
  return true;
}

function checkEmail() {
  const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
  if (!emailPattern.test(email.value)) {
    showError(email, "Invalid email format");
    return false;
  }
  showSuccess(email);
  return true;
}

function checkPassword() {
  if (password.value.length < 6) {
    showError(password, "Password must be at least 6 characters");
    return false;
  }
  showSuccess(password);
  return true;
}

function checkConfirmPassword() {
  if (password.value !== confirmPassword.value) {
    showError(confirmPassword, "Passwords do not match");
    return false;
  }
  showSuccess(confirmPassword);
  return true;
}

// Real-time validation
name.addEventListener("keyup", checkName);
email.addEventListener("keyup", checkEmail);
password.addEventListener("keyup", checkPassword);
confirmPassword.addEventListener("keyup", checkConfirmPassword);

// Form submit
form.addEventListener("submit", function (e) {
  e.preventDefault();

  const isValid =
    checkName() &
    checkEmail() &
    checkPassword() &
    checkConfirmPassword();

  if (isValid) {
    alert("Registration Successful!");
    form.reset();
  }
});
