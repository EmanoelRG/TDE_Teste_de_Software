// LOGIN
document.getElementById('form-login').addEventListener('submit', async (e) => {
    e.preventDefault();
    const email = document.getElementById('login-email').value;
    const senha = document.getElementById('login-senha').value;
    try {
        const response = await fetch(`${API_URL}/login`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                email,
                senha
            })
        });
        const data = await response.json();
        if (data.sucesso) {
            alert('Login realizado!');
            document
                .getElementById('test-info-box')
                .classList.remove('hidden');
            document
                .getElementById('debug-sql')
                .innerText = data.debug.sql;
            document
                .getElementById('debug-data')
                .innerText = JSON.stringify(
                    data.debug.dados,
                    null,
                    2
                );
        } else {
            alert(data.mensagem);
        }
    } catch (err) {
        console.error(err);
        alert('Erro de conexão.');
    }
});
// REGISTER
document.getElementById('form-register').addEventListener('submit', async (e) => {
    e.preventDefault();
    const nome = document.getElementById('register-name').value;
    const email = document.getElementById('register-email').value;
    const senha = document.getElementById('register-senha').value;
    try {
        const response = await fetch(`${API_URL}/register`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                nome,
                email,
                senha
            })
        });
        const data = await response.json();
        if (data.sucesso) {
            alert('Conta criada!');
        } else {
            alert(data.erro);
        }
    } catch (err) {
        console.error(err);
        alert('Erro ao cadastrar.');
    }
});