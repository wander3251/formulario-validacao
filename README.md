# Formulário com Validação

Projeto educacional desenvolvido para o Desafio 2 do Programa Trilhas. A proposta é construir uma interface responsiva de inscrição a partir de uma referência no Figma e praticar HTML, CSS e validação de dados com JavaScript no navegador.

**[Acessar a demonstração online](https://wander3251.github.io/formulario-validacao/)**

O projeto é estático, não possui backend, não armazena dados e não realiza inscrições reais. Para que as validações funcionem, o JavaScript deve estar habilitado no navegador.

## Objetivo educacional

O desafio reúne práticas de estruturação semântica de formulários, estilização responsiva, eventos JavaScript e regras básicas de validação. O foco é exercitar a lógica no lado do cliente e a colaboração por Git, não implementar uma solução de cadastro em produção.

## Tecnologias utilizadas

- HTML5
- CSS3
- JavaScript puro
- Google Fonts (Poppins)
- Git e GitHub
- GitHub Pages para a demonstração online

## Funcionalidades implementadas

- Campos para nome completo, data de nascimento, CPF, sexo, e-mail, telefone e aceite dos termos.
- Validação conjunta acionada pelo botão **Fazer inscrição** e por eventos `submit` do formulário.
- Mensagens de erro visuais para os campos inválidos e atributo `aria-invalid` atualizado pelo JavaScript.
- Foco no primeiro campo inválido, na ordem: nome, data, CPF, sexo, e-mail, telefone e termos.
- Alerta quando os termos não foram aceitos e alerta de sucesso quando todos os critérios são atendidos.
- Botão **Cancelar** do tipo `reset`, que restaura os valores originais dos controles do formulário.
- Layout em duas colunas em telas maiores e painel institucional acima do formulário em telas menores.

## Regras atuais de validação

- **Nome:** exige ao menos três caracteres após remover espaços no início e no fim. Não verifica se há mais de um nome.
- **Data de nascimento:** exige um valor não vazio que possa ser interpretado por `Date` e que não seja futuro. A implementação não confere separadamente a existência de cada dia do calendário; datas normalizadas pelo JavaScript podem ser aceitas.
- **CPF:** remove todos os caracteres que não são dígitos, exige 11 dígitos, rejeita sequências repetidas e calcula os dois dígitos verificadores. Não consulta cadastros oficiais.
- **Sexo:** exige que uma opção diferente da opção vazia inicial seja selecionada.
- **E-mail:** usa uma expressão regular básica que exige texto antes e depois de `@` e ao menos um ponto após o domínio. Não confirma a existência da caixa postal nem cobre todos os formatos inválidos possíveis.
- **Telefone:** remove todos os caracteres não numéricos e aceita o resultado com 10 ou 11 dígitos. Não valida DDD, operadora ou caracteres originalmente digitados.
- **Termos:** exige que a caixa de seleção esteja marcada; quando não está, apresenta um alerta do navegador.

Não há atributos HTML `required`; a validação depende do JavaScript. O envio nativo é impedido pelo listener de `submit` e não há envio de dados mesmo quando o formulário é válido.

## Comportamento das validações

As verificações não ocorrem durante a digitação nem ao sair de cada campo. Elas acontecem quando a pessoa clica em **Fazer inscrição** ou quando um evento `submit` é disparado. O listener de `submit` cobre submissões acionadas pelo teclado quando o navegador gera esse evento; a submissão implícita com Enter deve ser conferida manualmente nos navegadores-alvo, pois não há botão `type="submit"` no formulário.

Para cada campo inválido, o script exibe ou cria uma mensagem, aplica a classe `campo-invalido` e define `aria-invalid="true"`. Quando uma nova validação considera o campo válido, a mensagem é ocultada e a classe é removida. O botão **Cancelar** apenas executa o reset nativo: não há listener para limpar mensagens, classes ou atributos de erro já exibidos.

## Acessibilidade e responsividade

- O formulário usa `main`, `section`, `header`, `fieldset`, `legend` e `label`.
- Os campos de data, CPF, e-mail e telefone possuem regiões de erro associadas com `aria-describedby`; mensagens criadas dinamicamente para nome e sexo não recebem essa associação.
- Os estados de foco visível e erro possuem tratamento em CSS.
- As imagens institucionais possuem textos alternativos.
- O layout usa CSS Grid, Flexbox e media queries para 1024 px, 768 px e 480 px.

## Estrutura de diretórios

```text
formulario-validacao/
├── assets/
│   ├── illustration.svg            # Ilustração institucional
│   └── logo.png                    # Logomarcas
├── referencias/
│   ├── Desafio 2 - Trilhas 3.svg   # Referência visual
│   └── Ícones.svg                  # Referência de ícones
├── index.html                      # Estrutura do formulário
├── style.css                       # Estilos, responsividade e estados visuais
├── script.js                       # Validações, mensagens e alertas
└── README.md
```

## Como executar localmente

1. Clone o repositório:

   ```bash
   git clone https://github.com/wander3251/formulario-validacao.git
   cd formulario-validacao
   ```

2. Abra `index.html` em um navegador com JavaScript habilitado. Não há dependências para instalar nem etapa de compilação.

## Decisões de desenvolvimento

HTML, estilos e lógica foram separados em arquivos próprios. A interface utiliza as imagens institucionais fornecidas e adapta o painel lateral para dispositivos menores. As mensagens de erro de nome e sexo são criadas pelo JavaScript quando necessárias; as dos demais campos já existem no HTML.

## Colaboração

O trabalho foi realizado em dupla, com uso de Git e branches. A branch `feat/interface` concentrou a interface e a responsividade; `feat/validacoes` concentrou as validações. As contribuições foram integradas à `main` por merges que preservam o histórico e a autoria.

O Codex foi utilizado como ferramenta de apoio ao desenvolvimento e às verificações.

## Testes e limitações

Nesta versão, não há suíte de testes automatizados versionada nem configuração de testes no repositório. A verificação de sintaxe de `script.js` com `node --check` foi executada nesta revisão. Também foram executados, isoladamente, casos das funções de validação para telefone, e-mail, CPF e data de nascimento; esses casos confirmaram as regras e limitações descritas neste README.

O README anterior mencionava 58 testes automatizados e simulações de interface. Eles são registros históricos de uma versão anterior e não podem ser reproduzidos a partir do estado atual do repositório, pois seus arquivos de teste não estão disponíveis.

Permanecem pendentes testes manuais em navegador, incluindo o comportamento da tecla Enter, o reset após mensagens de erro, calendários nativos, leitores de tela e diferentes tamanhos de tela. Os alertas do navegador não substituem mensagens de erro associadas visualmente ao aceite dos termos. Os textos de Termos e Condições e Política de Privacidade são informativos e não apontam para documentos reais.

## Integrantes

- **Wanderson Campos Soares** — planejamento, configuração do ambiente, HTML, CSS, responsividade, integração e documentação. [GitHub](https://github.com/wander3251)
- **Jamilly Barbosa Pereira Rodrigues** — JavaScript, validações, mensagens de erro e testes das validações. [GitHub](https://github.com/JamillyBarbosa683)
