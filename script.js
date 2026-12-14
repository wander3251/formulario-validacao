"use strict";

// As funções de validação recebem o texto e devolvem true ou false.
function validarTelefone(valor) {
  if (!/^[0-9() -]+$/.test(valor)) {
    return false;
  }

  const digitos = valor.replace(/[() -]/g, "");
  return digitos.length === 10 || digitos.length === 11;
}

function validarEmail(valor) {
  const formatoEmail = /^[a-zA-Z0-9!#$%&'*+/=?^_`{|}~-]+(?:\.[a-zA-Z0-9!#$%&'*+/=?^_`{|}~-]+)*@(?:[a-zA-Z0-9](?:[a-zA-Z0-9-]*[a-zA-Z0-9])?\.)+[a-zA-Z]{2,}$/;
  return formatoEmail.test(valor);
}

function validarCPF(valor) {
  // Aceita somente os 11 dígitos ou a pontuação tradicional do CPF.
  if (!/^(?:\d{11}|\d{3}\.\d{3}\.\d{3}-\d{2})$/.test(valor)) {
    return false;
  }

  const digitos = valor.replace(/[.-]/g, "");
  if (/^(\d)\1{10}$/.test(digitos)) {
    return false;
  }

  function calcularDigito(quantidade) {
    let soma = 0;
    // Para 9 dígitos, os pesos vão de 10 a 2; para 10, de 11 a 2.
    for (let indice = 0; indice < quantidade; indice++) {
      soma += Number(digitos[indice]) * (quantidade + 1 - indice);
    }
    // Pelo módulo 11, restos 0 ou 1 resultam em 0; os demais, em 11 - resto.
    const resto = soma % 11;
    return resto < 2 ? 0 : 11 - resto;
  }

  return calcularDigito(9) === Number(digitos[9]) &&
    calcularDigito(10) === Number(digitos[10]);
}

function validarDataNascimento(valor) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(valor)) {
    return false;
  }

  const [ano, mes, dia] = valor.split("-").map(Number);
  if (ano === 0 || mes < 1 || mes > 12 || dia < 1) {
    return false;
  }

  // Um ano é bissexto quando é divisível por 4, exceto séculos não divisíveis por 400.
  const bissexto = ano % 4 === 0 && (ano % 100 !== 0 || ano % 400 === 0);
  const diasPorMes = [31, bissexto ? 29 : 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
  if (dia > diasPorMes[mes - 1]) {
    return false;
  }

  // Compara componentes locais, sem converter a data informada para UTC.
  const hoje = new Date();
  const anoAtual = hoje.getFullYear();
  const mesAtual = hoje.getMonth() + 1;
  const diaAtual = hoje.getDate();
  return ano < anoAtual ||
    (ano === anoAtual && (mes < mesAtual || (mes === mesAtual && dia <= diaAtual)));
}

// Centraliza a apresentação para reutilização nas próximas validações.
function atualizarErro(campo, mensagem, valido) {
  mensagem.hidden = valido;
  campo.classList.toggle("campo-invalido", !valido);
  campo.setAttribute("aria-invalid", String(!valido));
}

function configurarValidacao(campo, mensagem, validar, usarChange = false) {
  let erroIdentificado = false;

  function verificar() {
    const valido = validar(campo.value);
    if (!valido) {
      erroIdentificado = true;
    }
    atualizarErro(campo, mensagem, valido);
    return valido;
  }

  campo.addEventListener("blur", verificar);
  function atualizarAposErro() {
    if (erroIdentificado) {
      verificar();
    }
  }

  campo.addEventListener("input", atualizarAposErro);
  if (usarChange) {
    campo.addEventListener("change", atualizarAposErro);
  }

  campo.form.addEventListener("reset", () => {
    erroIdentificado = false;
    mensagem.hidden = true;
    campo.classList.remove("campo-invalido");
    campo.removeAttribute("aria-invalid");
  });

  return { campo, verificar };
}

const validacaoTelefone = configurarValidacao(
  document.getElementById("telefone"),
  document.getElementById("erro-telefone"),
  validarTelefone
);

const validacaoEmail = configurarValidacao(
  document.getElementById("email"),
  document.getElementById("erro-email"),
  validarEmail
);

const mensagemErroCPF = document.getElementById("erro-cpf");
mensagemErroCPF.textContent = "Insira um CPF válido";
const validacaoCPF = configurarValidacao(
  document.getElementById("cpf"),
  mensagemErroCPF,
  validarCPF
);

const mensagemErroDataNascimento = document.getElementById("erro-data-nascimento");
mensagemErroDataNascimento.textContent = "Insira uma data de nascimento válida";
const validacaoDataNascimento = configurarValidacao(
  document.getElementById("data-nascimento"),
  mensagemErroDataNascimento,
  validarDataNascimento,
  true
);

// A ordem acompanha a posição dos campos no formulário.
const validacoes = [validacaoDataNascimento, validacaoCPF, validacaoEmail, validacaoTelefone];

function validarFormulario() {
  let primeiroInvalido = null;

  for (const validacao of validacoes) {
    if (!validacao.verificar() && !primeiroInvalido) {
      primeiroInvalido = validacao.campo;
    }
  }

  if (primeiroInvalido) {
    primeiroInvalido.focus();
  }
}

document.getElementById("fazer-inscricao").addEventListener("click", validarFormulario);

// Bloqueia o envio nativo, inclusive quando acionado pelo teclado.
document.getElementById("formulario-inscricao").addEventListener("submit", (evento) => {
  evento.preventDefault();
  validarFormulario();
});console.log("JavaScript carregado!");
