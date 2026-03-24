const form = document.querySelector("#todo-form");


const list = document.querySelector("#todo-list");


let TODOs = JSON.parse(localStorage.getItem("data") || "[]");

function buildUI() {
    let html = "";
    TODOs.forEach((todo) => {
        html += `<li class="todo-item">
        <input type="checkbox" class="todo-checkbox" data-id="${todo.id}">
        <span>${todo.title}</span></li>`;
    });
    list.innerHTML = html;
}   

form.addEventListener('submit', (e) => {
    e.preventDefault();
    TODOs.push({
        title: e.target[0].value,
        complete: false,
        id: self.crypto.randomUUID()
    });
    localStorage.setItem("data", JSON.stringify(TODOs));
    buildUI();
    form.reset();

});

document.addEventListener("change", (e) => {
    if (e.target.classList.contains("todo-checkbox")) {
        const id = e.target.dataset.id;
        TODOs = TODOs.filter(todo => todo.id !== id);
        localStorage.setItem("data", JSON.stringify(TODOs));

        buildUI();
    }
});