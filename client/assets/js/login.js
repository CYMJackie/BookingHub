// container + background
const popup = document.querySelector(".popup");
const overlay = document.querySelector(".popup-overlay");

// http form
const loginForm = document.querySelector("#login-form");
const registerForm = document.querySelector("#register-form");

// form message
const loginHint = document.querySelector("#login-message");
const registerHint = document.querySelector("#register-message");

// Jump-to link
const loginLink = document.querySelector(".login-link");
const registerLink = document.querySelector(".register-link");

// login btn & close btn
const login = document.querySelector(".login-btn");
const close = document.querySelector(".popup .close");

// role input in register form
const select = document.querySelector(".input-box select");

// ══════════════════════════════ Transition ══════════════════════════════
// open login popup
function openPopup() {
    overlay.classList.add("active");
    popup.classList.add("active");
}
// close login popup
function closePopup() {
    if (typeof getUser === "function" && !getUser()) {
        alert("Access Denied: Please login before viewing this page!");
        return;
    }
    loginForm.reset();
    registerForm.reset();
    loginHint.textContent = "";
    registerHint.textContent = "";
    overlay.classList.remove("active");
    popup.classList.remove("active");
}

// show label in select
function showLabel() {
    select.classList.toggle("valid", select.value !== "");
}
showLabel(); //initial setting

// set status of hint message
function setHint(text, type, message) {
    if (!message) return;
    message.textContent = text;
    message.classList.remove("success", "error");
    if (type) message.classList.add(type === "success" ? "success" : "error");
}

// ══════════════════════════════ Business Logic ══════════════════════════════
async function submitLogin(e) {
    e.preventDefault();

    // save data into variable
    const formData = new FormData(loginForm);
    const data = {
        username: String(formData.get("username") || "").trim(),
        password: String(formData.get("password") || "")
    };

    // error handling: empty input
    if (!data.username || !data.password) {
        setHint("Please enter both username and password.", "error", loginHint);
        return;
    }

    try {
        // fetch http response
        const res = await fetch("/api/login", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(data)
        });
        const result = await res.json();

        // return error when validation check failed
        if (!result.ok) {
            setHint(result.message, "error", loginHint);
            loginForm.reset();
            return;
        }

        // return success when pass through all validation
        saveUser(result.user);
        setHint(result.message, "success", loginHint);
        loginForm.reset();
        location.reload();
    } catch (err) {
        console.error("login fetch error: ", err);
        setHint("Network error. Please try again.", "error", loginHint);
    }
}

async function submitRegister(e) {
    e.preventDefault();

    // save data into variable
    const formData = new FormData(registerForm);
    const data = {
        name: String(formData.get("name") || "").trim(),
        username: String(formData.get("username") || "").trim(),
        password: String(formData.get("password") || ""),
        role: formData.get("role") || null
    };
    const confirmPassword = String(formData.get("confirm-password") || "");

    // error handling: empty input
    if (!data.name || !data.username || !data.password || !confirmPassword || !data.role) {
        setHint("Please fill in all required fields.", "error", registerHint);
        return;
    }

    // error handling: password too short
    if (data.password.length < 8) {
        setHint("Password length must at least 8.", "error", registerHint);
        return;
    }

    // error handling: password contain space
    if (data.password.includes(" ")) {
        setHint("Password cannot contain space.", "error", registerHint);
        return;
    }

    // error handling: mismatch password
    if (data.password !== confirmPassword) {
        setHint("Please enter same password!", "error", registerHint);
        return;
    }

    try {
        // fetch http response
        const res = await fetch("/api/register", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(data)
        });
        const result = await res.json();

        // return error when validation check failed
        if (!result.ok) {
            setHint(result.message, "error", registerHint);
            registerForm.reset();
            return;
        }

        // return success when pass through all validation
        saveUser(result.user);
        setHint("Registered successfully!", "success", registerHint);
        registerForm.reset();
        location.reload();
    } catch (err) {
        console.error("register fetch error: ", err);
        setHint("Network error. Please try again.", "error", registerHint);
    }
}

// ══════════════════════════════ Listener ══════════════════════════════
// toggle select label
select.addEventListener("change", showLabel);

//  clear login form + move to register form
registerLink.addEventListener("click", () => {
    loginForm.reset();
    loginHint.textContent = "";
    popup.classList.add("move");
})
//  clear register form + move to login form
loginLink.addEventListener("click", () => {
    registerForm.reset();
    registerHint.textContent = "";
    popup.classList.remove("move");
})

//  open login popup
if (typeof setupLoginButton === "function") {
    setupLoginButton(login, openPopup);
} else { login.addEventListener("click", openPopup); }
//  close login popup
overlay.addEventListener("click", closePopup);
close.addEventListener("click", closePopup);



// submit login form
loginForm.addEventListener("submit", submitLogin);
// submit register form
registerForm.addEventListener("submit", submitRegister);