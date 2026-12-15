# Formulário com Validação

Projeto educacional do Desafio 2 do Programa Trilhas. O objetivo é construir um formulário de inscrição responsivo e praticar a validação de dados no navegador, tomando o layout do Figma como referência visual.

**[Acessar a demonstração online](https://wander3251.github.io/formulario-validacao/)**

O projeto está hospedado no GitHub Pages. Para abrir o formulário, acesse o link acima diretamente em um navegador com JavaScript habilitado. A publicação e o acesso à página, ao CSS, ao JavaScript e às imagens foram verificados por respostas HTTP 200.

O formulário não possui backend, não armazena dados e não realiza inscrições reais. As validações dependem de JavaScript habilitado.

## Funcionalidades

- Campos de nome, data de nascimento, CPF, sexo, e-mail e telefone, além do aceite dos termos e condições.
- Validação de telefone, e-mail, CPF e data de nascimento ao sair de cada campo.
- Mensagens de erro abaixo dos campos, indicação visual e atualização durante a edição após a identificação de um erro.
- Verificação conjunta dos quatro campos pelo botão **Fazer inscrição**, com foco no primeiro campo inválido. Não há envio de dados quando estão válidos.
- Botão **Cancelar** para redefinir o formulário e limpar os estados de erro.
- Interface com duas colunas em telas maiores e painel compacto acima do formulário em telas menores.

## Tecnologias e estrutura

O projeto utiliza HTML5 semântico, CSS3 e JavaScript puro, sem frameworks. A fonte Poppins é carregada pelo Google Fonts, com uma fonte sans-serif alternativa caso esteja indisponível.

```text
formulario-validacao/
├── index.html                 # Estrutura e campos do formulário
├── style.css                  # Estilos e responsividade
├── script.js                  # Validações e mensagens
├── assets/
│   ├── illustration.svg      # Ilustração institucional
│   └── logo.png              # Logomarcas
├── referencias/
│   ├── Desafio 2 - Trilhas 3.svg
│   └── Ícones.svg
└── README.md
```

## Como executar localmente

1. Clone o repositório:

   ```bash
   git clone https://github.com/wander3251/formulario-validacao.git
   cd formulario-validacao
   ```

2. Abra o arquivo `index.html` em um navegador com JavaScript habilitado. Não é necessário instalar dependências para executar o projeto.

## Regras de validação

- **Telefone:** aceita dígitos, parênteses, espaços e hífen; após remover a formatação, exige 10 ou 11 dígitos, incluindo o DDD. Caracteres não permitidos são rejeitados antes da contagem.
- **E-mail:** exige um endereço completo, sem espaços, com parte local, `@` e domínio em formato válido. A existência da caixa postal não é consultada.
- **CPF:** aceita 11 dígitos ou a formatação tradicional completa; rejeita sequências de dígitos iguais e confere os dois dígitos verificadores pelo módulo 11. Não consulta cadastros.
- **Data de nascimento:** exige uma data existente no formato interno `AAAA-MM-DD`, considera anos bissextos e rejeita datas futuras usando a data local do dispositivo. Não há idade mínima ou máxima.

As mensagens usam os elementos já presentes no HTML. O JavaScript controla `hidden`, a classe `campo-invalido` e `aria-invalid`; o CSS apresenta os estados de erro e foco. O formulário impede o envio nativo enquanto o JavaScript está ativo.

## Decisões de desenvolvimento

HTML, estilos e lógica foram separados em arquivos próprios. As funções de validação são independentes e a apresentação dos erros é compartilhada entre os campos. A interface usa Grid e Flexbox; os ajustes para tablet e mobile são feitos por media queries. As imagens institucionais originais são utilizadas sem substituir o formulário pelo SVG de referência.

O trabalho foi realizado em dupla com Git e branches: `feat/interface` para a interface e `feat/validacoes` para as validações, integradas à `main` por merges que preservam o histórico e a autoria. O Codex foi utilizado como ferramenta de apoio ao desenvolvimento e às verificações.

## Testes e limitações

Foram executados 58 casos automatizados das funções: 9 de telefone, 10 de e-mail, 23 de CPF e 16 de data. Também foram exercitados, com elementos simulados, mensagens, validação conjunta, foco no primeiro erro, bloqueio do evento de envio e limpeza dos estados de erro. A sintaxe JavaScript foi verificada com `node --check`. Esses testes foram executados durante o desenvolvimento e não estão incluídos como suíte automatizada no repositório.

As verificações simuladas não substituem testes em navegador. A conferência manual da versão integrada, incluindo calendário nativo, Enter e reset, permanece pendente. Os testes não verificam a existência real de telefones, endereços de e-mail ou CPFs. Os textos de termos e política de privacidade são informativos e não apontam para documentos neste projeto.

## Integrantes

- **Wanderson Campos Soares** — planejamento, configuração do ambiente, HTML, CSS, responsividade, integração e documentação. [GitHub](https://github.com/wander3251)
- **Jamilly Barbosa Pereira Rodrigues** — JavaScript, validações, mensagens de erro e testes das validações. [GitHub](https://github.com/JamillyBarbosa683)
