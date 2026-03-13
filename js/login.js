const input = document.querySelector('.Login_input');
const button = document.querySelector('.Login_button');
const form = document.querySelector('.Login-form');

const validateInput = ({ target }) => {
    if (target.value.length > 2) {
        button.removeAttribute('disabled');
        return;
    }

    button.setAttribute('disabled', '');
}

const handleSubmit = (event) => {
    event.preventDefault();

    localStorage.setItem('player', input.value);
    window.location = 'pages/games.html';
}

input.addEventListener('input', validateInput);
form.addEventListener('submit', handleSubmit);