const form = document.getElementById('form-cadastro');
const inputEmailUsuario = document.getElementById('email-usuario');
const inputSenhaUsuario = document.getElementById('senha-usuario');
const msgErroEmail = document.getElementById('msg-erro-usuario');
const msgErroSenha = document.getElementById('msg-erro-senha');

form.addEventListener('submit', (event)=> {
    event.preventDefault();
    console.log("Tentativa de erro interceptada!");

    let emailValido = false;
    let senhaValida = false;

    const emailValue = inputEmailUsuario.value;

    if(emailValue === ""){
        msgErroEmail.textContent = 'Insira seu email!';
        inputEmailUsuario.classList.add('input-error');
        emailValido = false;
    } else {
        msgErroEmail.textContent = "";
        inputEmailUsuario.classList.remove('input-error');
        emailValido = true;
    }

     const senhaValue = inputSenhaUsuario.value;

    if(senhaValue === ""){
        msgErroSenha.textContent = 'Crie uma senha válida!';
        inputSenhaUsuario.classList.add('input-error');
        senhaValida = false;
    } else {
        msgErroSenha.textContent = "";
        inputSenhaUsuario.classList.remove('input-error');
        senhaValida = true;
    }

    if(senhaValida && emailValido){
        console.log("Dados do formulário válidos! Enviando para o servidor...");

        const emailMascarado = emailValue.replace(/(.{2})(.*)(@.*)/,
        (match, inicio, meio, dominio) => inicio + "*".repeat(meio.length) + dominio
    );

        const senhaMascarada = "*".repeat(senhaValue.length)

        console.log(`Email: ${emailMascarado}`);
        console.log(`Senha: ${senhaMascarada}`);


         const usuario = { emailValue, senhaValue};
        localStorage.setItem('usuario', JSON.stringify(usuario));

        alert("Cadastro realizado com sucesso!");
        form.reset();
    }
    //teste se foi cadastrado

//     // Recupera os dados do usuário
// const usuarioSalvo = JSON.parse(localStorage.getItem('usuario'));
// console.log(usuarioSalvo);

// // Verifica email e senha
// if (usuarioSalvo) {
//     console.log("Email:", usuarioSalvo.email);
//     console.log("Senha:", usuarioSalvo.senha);
// } else {
//     console.log("Nenhum usuário cadastrado.");
// }

    
})

// login 

const formLogin = document.getElementById('form-login');
const emailLogin = document.getElementById('email').value;
const senhaLogin = document.getElementById('senha').value;
const erroLoginEmail = document.getElementById('erro-login-email');
const erroLoginSenha = document.getElementById('erro-login-senha');

formLogin.addEventListener('submit', (event) =>{
    event.preventDefault()

const usuario = JSON.parse(localStorage.getItem('usuario'));

if(!usuario){
    alert("Nenhum um usuario cadastrado");
    return
}

if(usuario.emailLogin === emailValue && usuario.senhaLogin === senhaValue){
    alert("Login realizado com sucesso!");
}else {
    erroLoginEmail.textContent = 'Email ou senha incorretos!'
    emailLogin.classList.add('input-error');
}

})



