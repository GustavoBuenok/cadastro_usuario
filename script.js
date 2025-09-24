console.log("Script carregado!");

// =======================
// --- CADASTRO ---
// =======================
const formCadastro = document.getElementById('form-cadastro');
if (formCadastro) {
    const inputEmailUsuario = document.getElementById('email-usuario');
    const inputSenhaUsuario = document.getElementById('senha-usuario');
    const msgErroEmail = document.getElementById('msg-erro-usuario');
    const msgErroSenha = document.getElementById('msg-erro-senha');

    formCadastro.addEventListener('submit', (event)=> {
        event.preventDefault();
        console.log("Tentativa de cadastro interceptada!");

        let emailValido = false;
        let senhaValida = false;

        const emailValue = inputEmailUsuario.value.trim();
        const senhaValue = inputSenhaUsuario.value.trim();

        // Validação email
        if(emailValue === ""){
            msgErroEmail.textContent = 'Insira seu email!';
            inputEmailUsuario.classList.add('input-error');
            emailValido = false;
        } else {
            msgErroEmail.textContent = "";
            inputEmailUsuario.classList.remove('input-error');
            emailValido = true;
        }

        // Validação senha
        if(senhaValue === ""){
            msgErroSenha.textContent = 'Crie uma senha válida!';
            inputSenhaUsuario.classList.add('input-error');
            senhaValida = false;
        } else {
            msgErroSenha.textContent = "";
            inputSenhaUsuario.classList.remove('input-error');
            senhaValida = true;
        }

        // Se tudo ok
        if(senhaValida && emailValido){
            console.log("Dados válidos! Salvando no localStorage...");

            // Recupera lista existente ou cria vazia
            let usuarios = JSON.parse(localStorage.getItem('usuarios')) || [];

            // Verifica se já existe um usuário com o mesmo email
            const usuarioExistente = usuarios.find(u => u.email === emailValue);
            if(usuarioExistente){
                alert("Esse email já está cadastrado!");
                return;
            }

            // Cria novo usuário
            const novoUsuario = { email: emailValue, senha: senhaValue };
            usuarios.push(novoUsuario);

            // Salva de volta
            localStorage.setItem('usuarios', JSON.stringify(usuarios));

            alert("Cadastro realizado com sucesso!");
            formCadastro.reset();
        }
    });
}


// =======================
// --- LOGIN ---
// =======================
const formLogin = document.getElementById('form-login');
if (formLogin) {
    const erroLoginEmail = document.getElementById('erro-usuario-login');
    const erroLoginSenha = document.getElementById('erro-senha-login');

    formLogin.addEventListener('submit', (event) => {
        event.preventDefault();
        console.log("Tentativa de login interceptada!");

        const emailLogin = document.getElementById('email').value.trim();
        const senhaLogin = document.getElementById('senha').value.trim();

        // Recupera todos os usuários
        const usuarios = JSON.parse(localStorage.getItem('usuarios')) || [];
        console.log("Usuários no localStorage:", usuarios);

        if (usuarios.length === 0) {
            alert("Nenhum usuário cadastrado");
            return;
        }

        // Procura se existe um usuário com o mesmo email e senha
        const usuarioEncontrado = usuarios.find(u => u.email === emailLogin && u.senha === senhaLogin);

        if (usuarioEncontrado) {
            alert("Login realizado com sucesso!");
            // Aqui você pode salvar o usuário logado
            localStorage.setItem('usuarioLogado', JSON.stringify(usuarioEncontrado));
            console.log("Usuário logado:", usuarioEncontrado);
        } else {
            if (erroLoginEmail) erroLoginEmail.textContent = 'Email ou senha incorretos!';
            if (erroLoginSenha) erroLoginSenha.textContent = 'Email ou senha incorretos!';

            document.getElementById('email').classList.add('input-error');
            document.getElementById('senha').classList.add('input-error');
        }
    });
}
