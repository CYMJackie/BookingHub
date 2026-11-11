const menu = document.querySelector('.menu')
const sidebar = document.querySelector('.sidebar')

function toggleSubMenu(button) {
    if (!button.nextElementSibling.classList.contains('show')) {
        closeSubMenu()
    }

    button.nextElementSibling.classList.toggle('show')
    button.classList.toggle('rotate')

    if (sidebar.classList.contains('close')) {
        sidebar.classList.remove('close')
        menu.classList.remove('rotate')
    }
}

function toggleMenu() {
    const dropdown = document.querySelectorAll('.sidebar .sub-menu');

    sidebar.classList.toggle('close')
    menu.classList.toggle('rotate')

    if (sidebar.classList.contains('close')) {
        dropdown.forEach(ul => {
            if (ul.classList.contains('show')) {
                ul.classList.remove('show');
                ul.previousElementSibling.classList.remove('rotate')
            }
        })
    }
}

function closeSubMenu() {
    Array.from(sidebar.getElementsByClassName("show")).forEach(ul => {
            ul.classList.remove('show')
            ul.previousElementSibling.classList.remove('rotate')
    })
}