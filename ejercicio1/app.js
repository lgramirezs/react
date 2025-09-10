const section = document.getElementById('ejercicio1');

document.addEventListener('DOMContentLoaded', App())

function App() {
    const items = ['item1', 'item2', 'item3'];
    const ul = document.createElement('ul');

    items.forEach(element => {
        const li = document.createElement('li');
        li.textContent = element;        
        ul.appendChild(li);
    });

    section.appendChild(ul)
}
