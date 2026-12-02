
// Chuyển đổi giữa đăng nhập và đăng ký
const loginForm = document.getElementById("login-form");
const registerForm = document.getElementById("register-form");
const formTitle = document.getElementById("form-title");
const switchText = document.getElementById("switch-text");
const switchForm = document.getElementById("switch-form");
const message = document.getElementById("auth-message");

let isRegister = false;

switchForm.addEventListener("click", function(event) {
    event.preventDefault();

    isRegister = !isRegister;
    message.textContent = "";

    if (isRegister) {
        loginForm.style.display = "none";
        registerForm.style.display = "block";
        formTitle.textContent = "Đăng ký";
        switchText.innerHTML =
            'Đã có tài khoản? <a href="#" id="switch-form">Đăng nhập ngay</a>';
    } else {
        loginForm.style.display = "block";
        registerForm.style.display = "none";
        formTitle.textContent = "Đăng nhập";
        switchText.innerHTML =
            'Chưa có tài khoản? <a href="#" id="switch-form">Đăng ký ngay</a>';
    }

    // Gắn lại sự kiện chuyển đổi
    document.getElementById("switch-form").addEventListener("click", switchAccountForm);
});

function switchAccountForm(event) {
    event.preventDefault();

    isRegister = !isRegister;
    message.textContent = "";

    loginForm.style.display = isRegister ? "none" : "block";
    registerForm.style.display = isRegister ? "block" : "none";
    formTitle.textContent = isRegister ? "Đăng ký" : "Đăng nhập";

    switchText.innerHTML = isRegister
        ? 'Đã có tài khoản? <a href="#" id="switch-form">Đăng nhập ngay</a>'
        : 'Chưa có tài khoản? <a href="#" id="switch-form">Đăng ký ngay</a>';

    document.getElementById("switch-form")
        .addEventListener("click", switchAccountForm);
}

// Đăng ký tài khoản
registerForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const username = document.getElementById("register-username").value.trim();
    const password = document.getElementById("register-password").value;
    const confirmPassword = document.getElementById("confirm-password").value;

    if (password !== confirmPassword) {
        message.textContent = "Mật khẩu nhập lại không khớp!";
        return;
    }

    let users = JSON.parse(localStorage.getItem("users")) || [];

    if (users.some(user => user.username === username)) {
        message.textContent = "Tên đăng nhập đã tồn tại!";
        return;
    }

    users.push({ username, password });
    localStorage.setItem("users", JSON.stringify(users));

    message.textContent = "Đăng ký thành công! Bạn hãy đăng nhập.";
    message.style.color = "green";

    registerForm.reset();
});

// Đăng nhập tài khoản
loginForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const username = document.getElementById("login-username").value.trim();
    const password = document.getElementById("login-password").value;

    const users = JSON.parse(localStorage.getItem("users")) || [];

    const account = users.find(user =>
        user.username === username && user.password === password
    );

    if (account) {
        sessionStorage.setItem("currentUser", username);
        message.textContent = "Đăng nhập thành công!";
        message.style.color = "green";

        setTimeout(() => {
            window.location.href = "index.html";
        }, 1000);
    } else {
        message.textContent = "Tên đăng nhập hoặc mật khẩu không đúng!";
        message.style.color = "red";
    }
});
