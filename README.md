# Sistema de Registro de Paradas de Máquina (Monitoramento de Produção) 🏭⏱️

Este é um sistema interativo desenvolvido em Node.js para simular o controle de eficiência e monitoramento de tempo de parada (*downtime*) em linhas de produção industriais.

O foco principal do projeto foi aplicar conceitos práticos de lógica de programação voltados à resolução de problemas reais de chão de fábrica (como gestão de setups, manutenção e cálculo de OEE).

## 🚀 Funcionalidades

- **Abertura de Paradas:** Registro instantâneo de paradas por máquina (ex: Injetoras, Prensas) e motivo (Troca de molde, Manutenção corretiva, Falta de insumo).
- **Relatório em Tempo Real:** Listagem dinâmica do status atual de todas as máquinas monitoradas no turno.
- **Retorno de Produção & Cálculo de Tempo:** Encerramento do chamado com cálculo automatizado em minutos do tempo total em que a máquina ficou parada, utilizando carimbos de tempo reais (*timestamps*).

## 💻 Tecnologias Utilizadas

- **JavaScript (ES6+)**
- **Node.js** (Ambiente de execução)
- **API readline** (Interface de comunicação via terminal)
- **Git & GitHub** (Versionamento de código)

## 🧠 Aprendizados Aplicados

- Estruturas de dados complexas e dinâmicas utilizando **Arrays** e **Objetos**.
- Manipulação de tempo real através do objeto nativo `Date` e `Date.now()`.
- Lógica matemática para tratamento e conversão de dados (Milissegundos para Minutos com formatação decimal `.toFixed()`).
