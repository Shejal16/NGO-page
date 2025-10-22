// --------- AUTH LOGIC ----------

// Show/hide pages
const loginPage = document.getElementById('loginPage');
const signupPage = document.getElementById('signupPage');
const forgotPage = document.getElementById('forgotPage');
const dashboardPage = document.getElementById('dashboardPage');

document.getElementById('showSignup').addEventListener('click', () => {
  loginPage.style.display = "none";
  signupPage.style.display = "block";
});

document.getElementById('showLogin').addEventListener('click', () => {
  signupPage.style.display = "none";
  loginPage.style.display = "block";
});

document.getElementById('showForgot').addEventListener('click', () => {
  loginPage.style.display = "none";
  forgotPage.style.display = "block";
});

document.getElementById('backToLogin').addEventListener('click', () => {
  forgotPage.style.display = "none";
  loginPage.style.display = "block";
});

// ---- SIGN UP ----
document.getElementById('signupBtn').addEventListener('click', () => {
  const email = document.getElementById('signupEmail').value.trim();
  const password = document.getElementById('signupPassword').value.trim();
  const errorMsg = document.getElementById('signupError');
  const successMsg = document.getElementById('signupSuccess');

  errorMsg.innerText = "";
  successMsg.innerText = "";

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if(!emailPattern.test(email)) {
    errorMsg.innerText = "Invalid email address";
    return;
  }

  if(password.length < 4){
    errorMsg.innerText = "Password must be at least 4 characters";
    return;
  }

  // Save to localStorage
  let users = JSON.parse(localStorage.getItem('users')) || {};
  if(users[email]) {
    errorMsg.innerText = "Email already registered";
    return;
  }

  users[email] = { password: password };
  localStorage.setItem('users', JSON.stringify(users));
  successMsg.innerText = "Account created successfully! You can login now.";
});

// ---- LOGIN ----
document.getElementById('loginBtn').addEventListener('click', () => {
  const email = document.getElementById('loginEmail').value.trim();
  const password = document.getElementById('loginPassword').value.trim();
  const errorMsg = document.getElementById('loginError');

  errorMsg.innerText = "";

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if(!emailPattern.test(email)){
    errorMsg.innerText = "Invalid email format";
    return;
  }

  let users = JSON.parse(localStorage.getItem('users')) || {};
  if(users[email] && users[email].password === password){
    loginPage.style.display = "none";
    dashboardPage.style.display = "block";
  } else {
    errorMsg.innerText = "Invalid email or password";
  }
});

// ---- FORGOT PASSWORD ----
document.getElementById('resetBtn').addEventListener('click', () => {
  const email = document.getElementById('forgotEmail').value.trim();
  const msg = document.getElementById('forgotMsg');

  msg.innerText = "";

  const users = JSON.parse(localStorage.getItem('users')) || {};
  if(users[email]){
    msg.style.color = "green";
    msg.innerText = `Password reset link sent to ${email} (demo: your password is "${users[email].password}")`;
  } else {
    msg.style.color = "red";
    msg.innerText = "Email not registered";
  }
});

// ---- LOGOUT ----
document.getElementById('logoutBtn').addEventListener('click', () => {
  dashboardPage.style.display = "none";
  loginPage.style.display = "block";
});

// ---- PHOTO UPLOAD PREVIEW ----
function setupPhotoUpload(inputId, previewId) {
  const fileInput = document.getElementById(inputId);
  const previewImage = document.getElementById(previewId);

  fileInput.addEventListener('change', function() {
    const file = this.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = function(e) {
        previewImage.src = e.target.result;
        previewImage.style.display = "block";
      }
      reader.readAsDataURL(file);
    }
  });
}

setupPhotoUpload('afterPhoto1', 'photoPreview1');
