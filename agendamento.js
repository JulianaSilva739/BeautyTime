const formulario = document.getElementById('formAgendamento');

const mensagem = document.getElementById('mensagem');

formulario.addEventListener('submit', async function(evento) {

    evento.preventDefault();

    const servico = document.getElementById('servico').value;
    const data = document.getElementById('data').value;
    const horario = document.getElementById('horario').value;

    try {

        const resposta = await fetch('http://127.0.0.1:3000/agendar', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                servico,
                data,
                horario
            })
        });

        const resultado = await resposta.json();

        mensagem.style.color = 'green';
        mensagem.textContent = resultado.mensagem;

    } catch (erro) {

        mensagem.style.color = 'red';
        mensagem.textContent =
            'Erro ao conectar com o servidor';

    }

});