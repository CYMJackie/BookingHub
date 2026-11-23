const popup = document.querySelector(".popup");
const overlay = document.querySelector('.popup-overlay');
const loginLink = document.querySelector(".login-link");
const registerLink = document.querySelector(".register-link");
const login = document.querySelector(".login-btn");
const close = document.querySelector(".popup .close");

registerLink.addEventListener("click", () => {
    popup.classList.add("move");
})

loginLink.addEventListener("click", () => {
    popup.classList.remove("move");
})

login.addEventListener("click", () => {
    openPopup()
})

overlay.addEventListener('click', closePopup);
close.addEventListener("click", () => {
    closePopup()
})

function openPopup() {
    overlay.classList.add('active');
    popup.classList.add('active');
}

function closePopup() {
    overlay.classList.remove('active');
    popup.classList.remove('active');
}

