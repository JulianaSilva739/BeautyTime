const formulario = document.getElementById('formLogin');

const mensagem = document.getElementById('mensagem');

formulario.addEventListener('submit', async function(event) {

    event.preventDefault();

    const email = document.getElementById('email').value;

    const senha = document.getElementById('senha').value;

    try {

        const resposta = await fetch('http://localhost:3000/login', {

            method: 'POST',

            headers: {

                'Content-Type': 'application/json'

            },

            body: JSON.stringify({

                email,
                senha

            })

        });

        const dados = await resposta.json();

        mensagem.textContent = dados.mensagem;

        if(dados.mensagem === 'Login realizado com sucesso!') {

            mensagem.style.color = 'green';

            setTimeout(() => {

                window.location.href = 'painel-cliente.html';

            }, 1000);

        } else {

            mensagem.style.color = 'red';

        }

    } catch(erro) {

        mensagem.style.color = 'red';

        mensagem.textContent = 'Erro ao conectar no servidor';

    }

});