const formularioAdmin = document.getElementById('adminLogin');

const mensagemAdmin = document.getElementById('mensagemAdmin');

formularioAdmin.addEventListener('submit', function(event) {

    event.preventDefault();

    const email = document.getElementById('adminEmail').value;

    const senha = document.getElementById('adminSenha').value;

    if(email === 'studio@gmail.com' && senha === 'admin123') {

        mensagemAdmin.style.color = 'green';

        mensagemAdmin.textContent = 'Login administrativo realizado!';

        setTimeout(() => {

            window.location.href = 'admin-painel.html';

        }, 1500);

    } else {

        mensagemAdmin.style.color = 'red';

        mensagemAdmin.textContent = 'Credenciais inválidas!';

    }

});