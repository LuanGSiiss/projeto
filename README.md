# Gestão de Estoque Loja

Este projeto é uma aplicação multicontainer voltada ao controle, cadastro e consulta de produtos em estoque para uma loja. Desenvolvido como parte prática da disciplina de Cloud Computing .

O objetivo é simular um ambiente real de Cloud Computing e DevOps através de múltiplos containers conectados entre si.

## Tecnologias Utilizadas

* **Front-end:** HTML5, CSS3 (Layout Responsivo e UI Moderna), JavaScript Vanilla (Fetch API)
* **Back-end:** Node.js, Express.js
* **Banco de Dados:** PostgreSQL 15 (Alpine) 
* **Containerização & Orquestração:** Docker e Docker Compose

## Arquitetura da Solução

A solução simula um ambiente real de produção através de uma infraestrutura multicontainer isolada em rede bridge:

* **estoque_app (Aplicação Node.js):** Responsável por servir a interface web na porta 3000 e processar as requisições de cadastro (`POST /api/produtos`) e listagem (`GET /api/produtos`).
* **estoque_db_server (Banco de Dados PostgreSQL):** Container dedicado ao armazenamento e gerenciamento persistente dos dados. A aplicação possui um mecanismo de *retry* que aguarda a inicialização completa do banco para firmar a conexão.

## Variáveis de Ambiente & Portas

### Portas Utilizadas
* **Aplicação:** `3000:3000` (Exposta localmente para acesso no navegador)
* **Banco de Dados:** `5432:5432` (Exposta localmente e acessível internamente na rede do Docker)

### Variáveis de Configuração
As credenciais de comunicação mapeadas no ambiente através do Docker Compose são:
* `DB_HOST=db` (Aponta para o DNS interno do serviço de banco de dados)
* `DB_USER=estoque_user`
* `DB_PASSWORD=estoque_pass`
* `DB_NAME=estoque_db`

## Persistência de Dados

A infraestrutura conta com um volume Docker nomeado chamado `dados_estoque_pg`. Ele mapeia diretamente o diretório `/var/lib/postgresql/data` do container, garantindo que todos os produtos cadastrados no estoque permaneçam salvos e íntegros mesmo se os containers forem derrubados (`docker compose down`) e recriados posteriormente.

## Instruções de Execução

Siga o passo a passo abaixo para clonar, buildar e inicializar todo o ambiente:

### 1. Pré-requisitos
Certifique-se de possuir o **Docker Desktop** instalado e em execução na sua máquina. No Windows, certifique-se de rodar o terminal com privilégios de Administrador.

### 2. Clonar o Repositório
```bash
git clone https://github.com/LuanGSiiss/projeto.git
cd projeto

#buildar
docker compose build

#rodar
docker compose up -d

#desligar
docker compose down
