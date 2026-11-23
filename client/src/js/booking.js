function filterList(input, items) {
    const filter = input.value.toLowerCase().trim();
    let found = false;
    items.forEach(item => {
        const text = item.textContent.toLowerCase().trim();

        if (text.includes(filter)) {
            item.style.display = "block";
            found = true;
        }
        else { item.style.display = "none"; }

        const list = items[0].parentElement;
        list.style.display = found ? "block" : "none";
    });
}

function selectFromList(input, items, item, e) {
    e.preventDefault();
    input.value = item.textContent.trim();
    closeList(items);
}

function displayList(items) {
    const list = items[0].parentElement;
    list.style.display = "block";
    items.forEach(li => { li.style.display = "block"; });
}

function closeList(items) {
    const list = items[0].parentElement;
    list.style.display = "none";
}

document.addEventListener("DOMContentLoaded", () => {
    document.querySelectorAll(".input-box").forEach(box => {
        const input = box.querySelector("input[type='text']");
        const items = box.querySelectorAll(".dropdown-list li");

        //Error Handling: If no location then skip
        if (!input || items.length === 0) return;

        input.addEventListener("input", () => { filterList(input, items); });
        input.addEventListener("focus", () => { displayList(items); });
        input.addEventListener("blur", () => { closeList(items); });
        items.forEach(item => {
            item.addEventListener("mousedown", (e) => { selectFromList(input, items, item, e); });
        });
    });
});
