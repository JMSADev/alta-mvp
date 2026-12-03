# ALTA · MVP de front-end

**ALTA (Análise Logística de Treinamento e Aptidão)** é um SaaS para agendar os treinamentos obrigatórios das NRs sem atrapalhar os turnos de produção, com avisos aos colaboradores pelo WhatsApp.

Este repositório tem o protótipo visual das telas para desktop. Os dados são fictícios e não há back-end.

**Ver online:** https://jmsadev.github.io/alta-mvp/

## Telas

| Tela | Arquivo |
| --- | --- |
| Painel | `painel.html` |
| Agenda × turnos | `agenda.html` |
| Vencimentos (NRs e ASOs) | `vencimentos.html` |
| Presença (QR Code e chamada) | `presenca.html` |
| Notificações (WhatsApp) | `notificacoes.html` |
| Colaboradores | `colaboradores.html` |
| Instrutores | `instrutores.html` |
| Salas | `salas.html` |

## Como rodar

O menu lateral é montado pelo `layout.js`, então abra as telas por um servidor local em vez de abrir o arquivo direto:

```bash
node server.js
```

Depois acesse http://localhost:4321.

## Estrutura

- `styles.css`: design system (cores, espaçamentos, tipografia Inter e componentes)
- `layout.js`: menu lateral e utilidades compartilhadas
- `logo-alta.png` e `logo-alta-nome.png`: ícone e nome da marca
