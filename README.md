# 📦 Gestão de Estoque - Loja

[cite_start]Este projeto é uma aplicação multicontainer voltada ao controle, cadastro e consulta de produtos em estoque para uma loja[cite: 5, 18, 72, 73]. [cite_start]Desenvolvido como parte prática da disciplina de Cloud Computing do curso de Sistemas de Informação da UNIDAVI[cite: 1, 2, 3].

[cite_start]O objetivo é simular um ambiente real de Cloud Computing e DevOps através de múltiplos containers conectados entre si[cite: 6].

## 🚀 Tecnologias Utilizadas

* [cite_start]**Front-end:** HTML5, CSS3 (Layout Responsivo e UI Moderna), JavaScript Vanilla (Fetch API) [cite: 16, 29, 74]
* [cite_start]**Back-end:** Node.js, Express.js [cite: 21, 74]
* [cite_start]**Banco de Dados:** PostgreSQL 15 (Alpine) [cite: 55, 74]
* [cite_start]**Containerização & Orquestração:** Docker e Docker Compose [cite: 3, 13, 74]

## 🏗️ Arquitetura da Solução

[cite_start]A solução simula um ambiente real de produção através de uma infraestrutura multicontainer isolada em rede bridge[cite: 6, 47, 75]:

* [cite_start]**estoque_app (Aplicação Node.js):** Responsável por servir a interface web na porta 3000 [cite: 9, 78] [cite_start]e processar as requisições de cadastro (`POST /api/produtos`) e listagem (`GET /api/produtos`)[cite: 18].
* [cite_start]**estoque_db_server (Banco de Dados PostgreSQL):** Container dedicado ao armazenamento e gerenciamento persistente dos dados[cite: 10, 52, 60]. [cite_start]A aplicação possui um mecanismo de *retry* que aguarda a inicialização completa do banco para firmar a conexão[cite: 50].

## 🔐 Variáveis de Ambiente & Portas

### Portas Utilizadas
* [cite_start]**Aplicação:** `3000:3000` (Exposta localmente para acesso no navegador) [cite: 78]
* **Banco de Dados:** `5432:5432` (Exposta localmente e acessível internamente na rede do Docker) [cite: 78]

### Variáveis de Configuração
As credenciais de comunicação mapeadas no ambiente através do Docker Compose são[cite: 49, 79]:
* `DB_HOST=db` (Aponta para o DNS interno do serviço de banco de dados)
* `DB_USER=estoque_user`
* `DB_PASSWORD=estoque_pass`
* `DB_NAME=estoque_db`

## 💾 Persistência de Dados

[cite_start]A infraestrutura conta com um volume Docker nomeado chamado `dados_estoque_pg`[cite: 12, 48]. [cite_start]Ele mapeia diretamente o diretório `/var/lib/postgresql/data` do container [cite: 59][cite_start], garantindo que todos os produtos cadastrados no estoque permaneçam salvos e íntegros mesmo se os containers forem derrubados (`docker compose down`) e recriados posteriormente[cite: 60].

## 📦 Instruções de Execução

[cite_start]Siga o passo a passo abaixo para clonar, buildar e inicializar todo o ambiente[cite: 76, 77, 80]:

### 1. Pré-requisitos
Certifique-se de possuir o **Docker Desktop** instalado e em execução na sua máquina. No Windows, certifique-se de rodar o terminal com privilégios de Administrador.

### 2. Clonar o Repositório
```bash
git clone 
cd projeto