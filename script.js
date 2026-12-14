
"use strict";

// Validação do telefone
function validarTelefone(valor) {
  const digitos = valor.replace(/\D/g, "");
  return digitos.length === 10 || digitos.length === 11;
}

// Validação do e-mail
function validarEmail(valor) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(valor);
}

// Validação do CPF
function validarCPF(valor) {
  const digitos = valor.replace(/\D/g, "");

  if (digitos.length !== 11 || /^(\d)\1{10}$/.test(digitos)) {
    return false;
  }

  let soma = 0;

  for (let i = 0; i < 9; i++) {
    soma += Number(digitos[i]) * (10 - i);
  }

  let resto = (soma * 10) % 11;
  if (resto === 10) resto = 0;

  if (resto !== Number(digitos[9])) return false;

  soma = 0;

  for (let i = 0; i < 10; i++) {
    soma += Number(digitos[i]) * (11 - i);
  }

  resto = (soma * 10) % 11;
  if (resto === 10) resto = 0;

  return resto === Number(digitos[10]);
}

// Validação da data de nascimento
function validarDataNascimento(valor) {
  if (!valor) return false;

  const data = new Date(valor + "T00:00:00");
  const hoje = new Date();
  hoje.setHours(0, 0, 0, 0);

  return !isNaN(data.getTime()) && data <= hoje;
}

// Exibição das mensagens de erro
function mostrarErro(campo, mensagem, valido) {
  mensagem.hidden = valido;
  campo.classList.toggle("campo-invalido", !valido);
  campo.setAttribute("aria-invalid", String(!valido));
}

// Validação do formulário
function validarFormulario() {
  const nome = document.getElementById("nome-completo");
  const data = document.getElementById("data-nascimento");
  const cpf = document.getElementById("cpf");
  const sexo = document.getElementById("sexo");
  const email = document.getElementById("email");
  const telefone = document.getElementById("telefone");
  const termos = document.getElementById("aceite-termos");

  let primeiroInvalido = null;

  function verificar(campo, valido, mensagem) {
    mostrarErro(campo, mensagem, valido);

    if (!valido && !primeiroInvalido) {
      primeiroInvalido = campo;
    }
  }

  verificar(nome, nome.value.trim().length >= 3, criarMensagem(nome, "Informe seu nome completo."));
  verificar(data, validarDataNascimento(data.value), document.getElementById("erro-data-nascimento"));
  verificar(cpf, validarCPF(cpf.value), document.getElementById("erro-cpf"));
  verificar(sexo, sexo.value !== "", criarMensagem(sexo, "Selecione uma opção."));
  verificar(email, validarEmail(email.value), document.getElementById("erro-email"));
  verificar(telefone, validarTelefone(telefone.value), document.getElementById("erro-telefone"));

  if (!termos.checked) {
    alert("Você precisa aceitar os termos e condições.");
    if (!primeiroInvalido) primeiroInvalido = termos;
  }

  if (primeiroInvalido) {
    primeiroInvalido.focus();
    return;
  }

  alert("Inscrição realizada com sucesso!");
}

function criarMensagem(campo, texto) {
  let mensagem = document.getElementById("erro-" + campo.id);

  if (!mensagem) {
    mensagem = document.createElement("p");
    mensagem.id = "erro-" + campo.id;
    mensagem.className = "mensagem-erro";
    campo.parentElement.appendChild(mensagem);
  }

  mensagem.textContent = texto;
  return mensagem;
}

// Botão Fazer inscrição
document.getElementById("fazer-inscricao")
  .addEventListener("click", validarFormulario);

// Impede o envio padrão do formulário
document.getElementById("formulario-inscricao")
  .addEventListener("submit", function(evento) {
    evento.preventDefault();
    validarFormulario();
  });


