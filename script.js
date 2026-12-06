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
