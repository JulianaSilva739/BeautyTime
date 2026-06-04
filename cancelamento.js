const listaUsuarios =
    document.getElementById('listaUsuarios');

const listaAgendamentos =
    document.getElementById('listaAgendamentos');

async function carregarUsuarios() {

    const resposta =
        await fetch('http://localhost:3000/usuarios');

    const usuarios =
        await resposta.json();

    listaUsuarios.innerHTML = '';

    usuarios.forEach(usuario => {

        listaUsuarios.innerHTML += `
            <p>
                <strong>${usuario.nome}</strong>
                - ${usuario.email}
                - ${usuario.telefone}
            </p>
        `;

    });

}

async function carregarAgendamentos() {

    const resposta =
        await fetch('http://localhost:3000/agendamentos');

    const agendamentos =
        await resposta.json();

    listaAgendamentos.innerHTML = '';

    agendamentos.forEach(agendamento => {

        listaAgendamentos.innerHTML += `
            <div>

                <p>
                    Serviço:
                    ${agendamento.servico}
                </p>

                <p>
    Data:
    ${new Date(agendamento.data_agendamento).toLocaleDateString('pt-BR')}
</p>

                <p>
                    Horário:
                    ${agendamento.horario}
                </p>

                <button onclick="cancelarAgendamento(${agendamento.id})">
                    Cancelar
                </button>

                <hr>

            </div>
        `;

    });

}

async function cancelarAgendamento(id) {

    await fetch(
        `http://localhost:3000/agendamentos/${id}`,
        {
            method: 'DELETE'
        }
    );

    carregarAgendamentos();

}

carregarUsuarios();

carregarAgendamentos();