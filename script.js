const formulario = document.getElementById('formCadastro');

formulario.addEventListener('submit', async (evento) => {

    evento.preventDefault();

    const nome = document.getElementById('nome').value;
    const email = document.getElementById('email').value;
    const telefone = document.getElementById('telefone').value;
    const senha = document.getElementById('senha').value;

    const resposta = await fetch('http://127.0.0.1:3000/cadastrar', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({
            nome,
            email,
            telefone,
            senha
        })
    });

    const resultado = await resposta.json();

    document.getElementById('mensagem').innerText =
        resultado.mensagem;

});