# Manifesto de Qualidade (Quality as Code)

Este documento formaliza os padrões de qualidade de software adotados pela equipe
no Projeto Integrador. Todas as regras abaixo são aplicadas automaticamente pela
esteira de CI/CD (`.github/workflows/quality-gate.yml`) a cada Pull Request para a
branch `main`. Código que não atender a estes critérios é **bloqueado fisicamente**
no merge.

## 1. Linter (Analisador Estático)

- **Ferramenta escolhida:** [ESLint](https://eslint.org/) (v9, _flat config_).
- **Justificativa:** o projeto é desenvolvido em **JavaScript (Node.js)**, e o ESLint
  é o padrão de mercado para análise estática nessa linguagem.
- **Configuração:** `eslint.config.js`, partindo do conjunto `@eslint/js` recomendado,
  com regras adicionais que reprovam o build em caso de:
  variáveis não utilizadas (`no-unused-vars`), símbolos não definidos (`no-undef`),
  comparações não estritas (`eqeqeq`), uso de `var` (`no-var`) e ausência de
  `const` quando aplicável (`prefer-const`).
- **Execução local:** `npm run lint` (correção automática com `npm run lint:fix`).

## 2. Suíte de Testes Automatizados

- **Ferramenta escolhida:** [Jest](https://jestjs.io/) (v29).
- **Justificativa:** framework de testes mais consolidado do ecossistema JavaScript,
  com suporte nativo a asserções, mocks e relatório de cobertura.
- **Execução local:** `npm test` (roda os testes **e** mede a cobertura).
- **Localização dos testes:** arquivos `*.test.js` ao lado do código de produção em `src/`.

## 3. Threshold de Cobertura de Testes

- **Limite mínimo travado:** **80%** para _statements_, _branches_, _functions_ e _lines_.
- **Onde está travado:** `jest.config.js`, na chave `coverageThreshold.global`. Caso a
  cobertura fique abaixo de 80%, o Jest retorna _exit code_ diferente de zero,
  reprovando o job no GitHub Actions e bloqueando o merge.
- **Calibração para IA/ML:** caso o projeto venha a incorporar componentes
  probabilísticos de IA/ML — cujo comportamento não é determinístico e portanto
  mais difícil de cobrir integralmente com testes — o threshold dos módulos
  afetados poderá ser calibrado para **60%**, conforme recomendado por
  **Bernardo et al. (2024)**.

---

## Resumo Operacional

| Pilar                | Ferramenta | Comando         | Critério de bloqueio                     |
| -------------------- | ---------- | --------------- | ---------------------------------------- |
| Análise estática     | ESLint     | `npm run lint`  | Qualquer erro de lint                    |
| Testes automatizados | Jest       | `npm test`      | Qualquer teste falhando                  |
| Cobertura            | Jest       | `npm test`      | Cobertura global abaixo de 80% (60% IA/ML) |

> **Referência:** Bernardo et al. (2024) — calibração de thresholds de cobertura para
> sistemas com componentes probabilísticos de IA/ML.
