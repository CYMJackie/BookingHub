document.addEventListener("DOMContentLoaded", () => {
    const inputbox = document.querySelectorAll(".input-box")

    inputbox.forEach((inputbox) => {
        const input = inputbox.querySelector("input")
        const items = inputbox.querySelectorAll(".dropdown-list li")

        input.addEventListener("input", () => {
            const filter = input.value.toLowerCase().trim()
            items.forEach(item => {
                const text = item.textContent.toLowerCase().trim();

                if (text.includes(filter)) { item.style.display = "block"; }
                else { item.style.display = "none"; }
            })
        })

        items.forEach(item => {
            item.addEventListener("mousedown", (e) => {
                input.value = item.textContent;
                items.forEach(item => { li.style.display = "none"; })
            })
        })
    })
})