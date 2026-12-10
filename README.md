# Planner de Casamento

Eu sou Lucas Duran, fundador da Luduranoficiall. Eu criei este planner para o casal acompanhar teto de gastos, fornecedores, pagamentos, convidados com confirmação de presença e tarefas até o grande dia, sem depender de planilha solta.

## Preço

* Português: a partir de R$ 67.
* Inglês: from US$ 14.
* Espanhol: desde 12 €.

## O que eu entrego

* Dados do casamento com data, local e teto de gastos, com contagem de dias.
* Fornecedores com categoria, contato, valor total, valor pago, vencimento e situação de contratação.
* Saldo do teto, valor comprometido só com contratados e valor que falta pagar.
* Convidados com grupo, acompanhantes, confirmação de presença e mesa.
* Contagem de confirmados já somando os acompanhantes.
* Tarefas com prazo, responsável e conclusão.
* Edição, exclusão, CSV e impressão ou PDF pelo navegador.
* Página responsiva, navegável por teclado e sem biblioteca externa.

## Limite importante

Eu organizo os números que você digita. Eu não fecho contrato, não confiro cláusula e não substituo cerimonial, contador ou advogado. Confira cada contrato e cada vencimento no documento original.

## Privacidade honesta

Eu salvo os dados somente no localStorage do navegador usado, sem criptografia. Não há conta, servidor de dados, rastreador ou sincronização. Quem abrir o mesmo navegador no mesmo aparelho vê os registros, por isso eu peço para você não guardar senha nem documento aqui. Limpar os dados do navegador apaga os registros. O CSV serve como cópia manual.

## Como rodar

Abra `index.html` em um navegador moderno ou sirva a pasta com qualquer servidor estático. Não há etapa de instalação nem dependência de rede.

## Testes

Com Node instalado, rode:

```bash
node tests/test.js
```

A suíte cobre escape de HTML, datas, validações próprias deste nicho, resumo calculado e CSV seguro contra fórmula de planilha.

## Estrutura

* `index.html`: página e textos.
* `assets/styles.css`: visual responsivo e impressão.
* `assets/core.js`: regras puras e testáveis.
* `assets/app.js`: tela, eventos e localStorage.
* `tests/test.js`: testes em Node.
* `docs/arquitetura.md`: decisões e limites.

## Contato

Eu atendo por texto no WhatsApp: https://wa.me/5512996262600

Luduranoficiall. CNPJ MEI 65.222.435/0001-26.
