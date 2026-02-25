export function initButton() {

    const btn = document.querySelector('.js-btn-toggle');
    const info = document.querySelector('.sidebar__additional-info');

    btn.addEventListener('click', () => {
        info.classList.toggle('show-info');
    });

}