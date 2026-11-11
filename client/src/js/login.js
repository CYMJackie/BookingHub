const popup = document.querySelector(".popup");
const overlay = document.querySelector('.popup-overlay');
const loginLink = document.querySelector(".login-link");
const registerLink = document.querySelector(".register-link");
const login = document.querySelector(".login-btn");
const close = document.querySelector(".popup .close");

registerLink.addEventListener("click", (e) => {
    popup.classList.add("active");
})

loginLink.addEventListener("click", (e) => {
    popup.classList.remove("active");
})

login.addEventListener("click", (e) => {
    openPopup()
})

overlay.addEventListener('click', closePopup);
close.addEventListener("click", (e) => {
    closePopup()
})

function openPopup() {
    overlay.classList.add('active');
    popup.classList.add('active-popup');
}

function closePopup() {
    overlay.classList.remove('active');
    popup.classList.remove('active-popup');
}

