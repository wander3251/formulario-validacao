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

// Centraliza a apresentação para reutilização nas próximas validações.
function atualizarErro(campo, mensagem, valido) {
  mensagem.hidden = valido;
  campo.classList.toggle("campo-invalido", !valido);
  campo.setAttribute("aria-invalid", String(!valido));
}

function configurarValidacao(campo, mensagem, validar) {
  let erroIdentificado = false;

  function verificar() {
    const valido = validar(campo.value);
    if (!valido) {
      erroIdentificado = true;
    }
    atualizarErro(campo, mensagem, valido);
  }

  campo.addEventListener("blur", verificar);
  campo.addEventListener("input", () => {
    if (erroIdentificado) {
      verificar();
    }
  });

  campo.form.addEventListener("reset", () => {
    erroIdentificado = false;
    mensagem.hidden = true;
    campo.classList.remove("campo-invalido");
    campo.removeAttribute("aria-invalid");
  });
}

configurarValidacao(
  document.getElementById("telefone"),
  document.getElementById("erro-telefone"),
  validarTelefone
);

configurarValidacao(
  document.getElementById("email"),
  document.getElementById("erro-email"),
  validarEmail
);

const mensagemErroCPF = document.getElementById("erro-cpf");
mensagemErroCPF.textContent = "Insira um CPF válido";
configurarValidacao(
  document.getElementById("cpf"),
  mensagemErroCPF,
  validarCPF
);
