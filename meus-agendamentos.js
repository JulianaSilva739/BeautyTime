async function carregarAgendamentos() {

    const resposta = await fetch(
        'http://127.0.0.1:3000/agendamentos'
    );

    const agendamentos = await resposta.json();

    const lista =
        document.getElementById('listaAgendamentos');

    lista.innerHTML = '';

    agendamentos.forEach((agendamento) => {

        lista.innerHTML += `
            <div class="agendamento">

                <h3>${agendamento.servico}</h3>

                <p>
                    Data:
                    ${new Date(
                        agendamento.data_agendamento
                    ).toLocaleDateString('pt-BR')}
                </p>

                <p>
                    Horário:
                    ${agendamento.horario}
                </p>

                <button
                    onclick="cancelarAgendamento(${agendamento.id})"
                >
                    Cancelar
                </button>

                <hr>

            </div>
        `;

    });

}

async function cancelarAgendamento(id) {

    const resposta = await fetch(
        `http://127.0.0.1:3000/agendamentos/${id}`,
        {
            method: 'DELETE'
        }
    );

    const resultado = await resposta.json();

    alert(resultado.mensagem);

    carregarAgendamentos();

}

carregarAgendamentos();