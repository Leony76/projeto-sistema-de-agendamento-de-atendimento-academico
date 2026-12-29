# 🎓 Sistema de Agendamento de Atendimento Acadêmico Online

Aplicação web para organizar e gerenciar o agendamento de atendimentos
acadêmicos entre estudantes e professores. O sistema centraliza a
consulta de professores e disciplinas, o envio e acompanhamento de
solicitações, o gerenciamento de agendas e salas e a visualização de
informações administrativas.

## 🔗 Repositório:

https://github.com/Leony76/projeto-sistema-de-agendamento-de-atendimento-academico

## ✨ Funcionalidades

O sistema possui três perfis de acesso: **Estudante** ,
**Professor** e **Gestor**. Cada perfil possui
funcionalidades adequadas às suas responsabilidades.

## 🔐 Autenticação e cadastro

- Login com senha para os três tipos de usuário.
- Estudantes acessam utilizando o RA e a senha.
- Professores e gestores acessam utilizando o e-mail e a senha.
- Cadastro público de estudantes com nome completo, RA, e-mail e
  senha.
- Cadastro de professores e gestores realizado pela área
  administrativa.
- Envio de senha temporária por e-mail ao cadastrar um usuário pela
  gestão, conforme o fluxo apresentado na interface.
- Suporte a primeiro acesso com senha temporária.

## 📃 Áreas por perfil

### 👨‍🎓 Estudante

- Painel inicial com resumo dos agendamentos realizados, solicitações
  pendentes e próximo atendimento.
- Consulta de professores, disciplinas vinculadas e dias disponíveis.
- Pesquisa e filtragem de professores e agendamentos.
- Solicitação de atendimento informando data, horário e motivo.
- Acompanhamento do status das solicitações.
- Consulta ao histórico de atendimentos.
- Visualização de informações do professor e do atendimento, como
  disciplina, sala, data e horário.

### 👨‍🏫 Professor

- Painel com resumo da agenda, solicitações pendentes e próximo
  atendimento.
- Visualização da agenda de atendimentos confirmados.
- Consulta às solicitações enviadas pelos estudantes.
- Aceitação ou rejeição de solicitações.
- Organização da disponibilidade por dia da semana, turno e intervalo
  de horários.
- Registro do resultado do atendimento, permitindo marcá-lo como
  concluído ou não comparecido.
- Consulta ao histórico de atendimentos.

### 🧑‍💼 Gestor

- Painel administrativo com indicadores de agendamentos, solicitações,
  estudantes e professores.
- Listagem e pesquisa de usuários cadastrados.
- Cadastro de estudantes, professores e gestores.
- Acesso a relatórios com informações sobre agendamentos,
  solicitações, salas e usuários.
- Gerenciamento das salas de atendimento, incluindo disponibilidade.
- Visualização de informações gerais para auxiliar a administração do
  sistema.

## 🔄 Fluxo de agendamento

#### **1.** O estudante acessa a área de agendamento e consulta os professores disponíveis.
    
#### **2.** Seleciona um professor e verifica as disciplinas e os dias em que ele disponibiliza atendimentos.

#### **3.** Escolhe uma data e um horário disponível e informa o motivo do atendimento.

#### **4.** A solicitação fica pendente até que o professor a avalie.

#### **5.** O professor aceita ou rejeita a solicitação.

#### **6.** Quando aceita, o atendimento passa a compor a agenda confirmada.

#### **7.** Após o atendimento, o professor pode registrá-lo como concluído ou indicar que o estudante não compareceu.

#### **8.** Os atendimentos registrados podem ser consultados no histórico.

## 📌 Situações de um agendamento

O sistema define os seguintes estados para os agendamentos:

| Estado | Descrição |
| :---: | :--- |
| A confirmar | Solicitação aguardando avaliação do professor. |
| Aceito | Solicitação aceita pelo professor. |
| Rejeitado | Solicitação rejeitada pelo professor. |
| Confirmado | Atendimento confirmado na agenda. |
| Cancelado | Atendimento cancelado. |
| Finalizado | Atendimento realizado e concluído. |
| Não comparecido | Estudante não compareceu ao atendimento. |

## 🧰 Tecnologias utilizadas

### Front-end

| Tecnologia | Uso |
| :---: | :--- |
| React 19  | Construção da interface. |
| TypeScript | Tipagem estática. |
| Vite | Servidor de desenvolvimento e build. |
| Tailwind CSS 4 | Estilização. |
| React Router | Navegação entre páginas. |
| Axios | Comunicação HTTP com a API. |
| React Hook Form e Zod | Formulários e validação. |
| React Calendar | Componente de calendário. |
| React Icons | Ícones da interface. |

### Back-end

| Tecnologia | Uso |
| :---: | :--- |
| Node.js | Ambiente de execução. |
| Express 5 | Criação da API REST. |
| TypeScript | Tipagem estática. |
| Prisma 7 | ORM e acesso ao banco de dados. |
| PostgreSQL | Banco de dados relacional. |
| JWT (jsonwebtoken) | Autenticação baseada em tokens. |
| Bcrypt | Hash de senhas. |
| Nodemailer | Envio de e-mails. |
| Zod | Validação de dados. |
| express-rate-limit | Limitação de requisições. |

### Testes e ferramentas

| Tecnologia | Uso |
| :---: | :--- |
| Jest e Supertest | Testes automatizados da API. |
| ts-jest | Integração entre Jest e TypeScript. |
| ESLint | Análise estática do código. |

## 🗃️ Organização dos dados

O banco de dados *PostgreSQL* é gerenciado pelo *Prisma*. Entre as principais entidades estão:

| Entidade | Responsabilidade |
| :---: | :--- |
| ```User``` | Dados comuns de autenticação e identificação dos usuários. |
| ```Student``` | Dados específicos do estudante, incluindo RA. |
| ```Professor``` |  Perfil do professor e seus relacionamentos com disciplinas, agenda e disponibilidade. |
| ```Manager``` | Perfil de gestor do sistema. |
| ```Discipline``` | Disciplinas associadas aos professores. |
| ```ProfessorAvailability``` | Dias, turnos e intervalos de horários disponibilizados pelo professor. |
| ```Room``` | Salas utilizadas nos atendimentos e seu estado de disponibilidade. |
| ```Appointment``` | Solicitações e agendamentos entre estudantes e professores. |
| ```History``` | Registro histórico relacionado aos atendimentos. |

O modelo também utiliza enums para representar os papéis dos usuários,
turnos, dias disponíveis, estados das salas e estados dos agendamentos.
Os campos de data de exclusão permitem registrar exclusões lógicas em
entidades que possuem esse controle.

## ⚙️ Configuração e execução local

### 📋 Pré-requisitos

- Node.js e npm.
- PostgreSQL.
- Git.

### 📥 1. Clonar o repositório

```bash
git clone https://github.com/Leony76/projeto-sistema-de-agendamento-de-atendimento-academico.git
cd projeto-sistema-de-agendamento-de-atendimento-academico
```

### 📦 2. Instalar as dependências

O projeto possui dependências separadas para front-end e back-end, além do pacote compartilhado na raiz.

#### **Dependências compartilhadas (raiz)**

```bash
npm install
```

#### **Back-end**

```bash
cd backend
npm install
```

#### **Front-end**

```bash
cd ../frontend
npm install
```

### 🔑 3. Configurar as variáveis de ambiente

Crie um arquivo ```.env``` dentro de ```backend/```:

```env
DATABASE_URL="postgresql://postgres:SUA_SENHA@localhost:5432/academic_appointments_schedule_system?schema=public"


JWT_SECRET="SUA_CHAVE_SECRETA"

FRONTEND_BASE_URL="http://localhost:5173"

EMAIL_USER="seu-email@gmail.com"
EMAIL_PASS="sua-senha-de-aplicativo"

PORT=3333
```

Crie também frontend/.env:

```env
VITE_FRONTEND_BASE_URL="http://localhost:3333/api"
```

Ajuste os dados de conexão do *PostgreSQL* de acordo com a configuração da
sua máquina. Para o envio de e-mails com *Gmail*, utilize uma senha de
aplicativo quando exigida pelo provedor; não coloque a senha pessoal da
conta no arquivo.

**Importante:** não compartilhe os arquivos ```.env``` nem envie
credenciais para o repositório. Mantenha os segredos fora do controle
de versão.

### 🛢️ 4. Preparar o banco de dados

Com o *PostgreSQL* em execução e o banco academic_appointments_schedule_system criado,entre na pasta ```backend/```
e execute os comandos do *Prisma* conforme a configuração de banco do
projeto:

```bash
npx prisma generate
npx prisma migrate dev
```

Se o projeto já possuir migrações versionadas, o comando ```migrate dev```
aplicará as migrações pendentes. Caso esteja configurando o banco pela
primeira vez, confira a configuração do *Prisma* antes de gerar uma nova
migração.

### ▶️ 5. Executar a aplicação

Abra dois terminais.

#### **Terminal 1 -> Back-end**

```bash
cd backend
npm run dev
```

A API ficará disponível na porta definida em ```PORT``` (por padrão, 3333).

#### **Terminal 2 -> Front-end**

```bash
cd frontend
npm run dev
```

O *Vite* disponibilizará a interface no endereço indicado no terminal, normalmente http://localhost:5173.

## 🐳 Execução com Docker

O projeto também pode ser executado utilizando *Docker* e *Docker Compose*, permitindo inicializar o front-end, back-end e banco de dados *PostgreSQL* em containers separados.

### 📋 Pré-requisitos

- [Docker Desktop](https://www.docker.com/products/docker-desktop/) instalado e em execução.
- Git.

### 📥 1. Clonar o repositório

```bash
git clone https://github.com/Leony76/projeto-sistema-de-agendamento-de-atendimento-academico.git
cd projeto-sistema-de-agendamento-de-atendimento-academico
```

### 🔑 2. Configurar as variáveis de ambiente

Crie o arquivo `backend/.env` e configure as variáveis necessárias para autenticação e envio de e-mails:

```env
JWT_SECRET="SUA_CHAVE_SECRETA"

EMAIL_USER="seu-email@gmail.com"
EMAIL_PASS="sua-senha-de-aplicativo"
```

As configurações de conexão com o *PostgreSQL* e os endereços utilizados entre os serviços são definidas no `docker-compose.yml`.

### 🏗️ 3. Construir as imagens

Na raiz do projeto, execute:

```bash
docker compose build
```

Esse comando constrói as imagens do front-end e back-end conforme as configurações dos respectivos *Dockerfiles*.

### ▶️ 4. Iniciar os containers

Execute:

```bash
docker compose up -d
```

O *Docker Compose* iniciará os seguintes serviços:

| Serviço | Descrição | Porta |
| :---: | :--- | :---: |
| `database` | Banco de dados PostgreSQL. | 5432 |
| `backend` | API desenvolvida com Express. | 3333 |
| `frontend` | Interface desenvolvida com React e Vite. | 5173 |

O back-end aguarda o banco de dados estar disponível e executa automaticamente os comandos necessários do Prisma para gerar o cliente, aplicar as migrações e executar o seed antes de iniciar a API.

### 🌐 5. Acessar a aplicação

Após a inicialização dos containers, acesse:

- **Front-end:** http://localhost:5173
- **Back-end:** http://localhost:3333

### 🛠️ 6. Comandos úteis

| Comando | Descrição |
| :--- | :--- |
| `docker compose up -d` | Inicia os containers em segundo plano. |
| `docker compose up -d --build` | Reconstrói as imagens e inicia os containers. |
| `docker compose down` | Para e remove os containers. |
| `docker compose ps` | Exibe o estado dos containers. |
| `docker compose logs -f` | Acompanha os logs de todos os serviços. |
| `docker compose logs -f backend` | Acompanha os logs do back-end. |
| `docker compose logs -f frontend` | Acompanha os logs do front-end. |
| `docker compose restart` | Reinicia os serviços. |

**Importante:** os dados do *PostgreSQL* são armazenados em um volume *Docker* chamado `postgres_data`, permitindo preservar o banco de dados mesmo após a remoção dos containers com `docker compose down`.

Para remover também os dados persistidos no banco, utilize:

```bash
docker compose down -v
```

**Atenção:** esse último comando remove os volumes associados ao Compose, incluindo os dados armazenados no PostgreSQL.

### 🧪 Scripts disponíveis

### **Back-end**

| Comando | Descrição |
| :---: | :--- |
| ```npm run dev ``` | Executa o servidor em modo de desenvolvimento com reinicialização automática. |
| ```npm run build``` | Compila o código TypeScript. |
| ```npm start``` | Executa a versão compilada. |
| ```npm test``` | Executa os testes com Jest. |
| ```npm run test:watch``` | Executa os testes em modo de observação. |
| ```npm run test:coverage``` | Executa os testes e gera relatório de cobertura. |

#### **Front-end**

| Comando | Descrição |
| :---: | :--- |
| ```npm run dev ``` | Inicia o servidor de desenvolvimento do Vite. |
| ```npm run build``` | Verifica os tipos TypeScript e gera a versão de produção. |
| ```npm run lint``` | Executa o ESLint. |
| ```npm run preview``` | Pré-visualiza a versão de produção gerada. |

## 🔒 Observações

- O acesso às funcionalidades é organizado de acordo com o papel do
  usuário.
- As senhas devem ser armazenadas com hash, e não em texto puro.
- As credenciais de banco de dados, JWT e e-mail devem ser
  configuradas por variáveis de ambiente.
- O funcionamento do envio de senha temporária depende da configuração
  válida do serviço de e-mail.
- Os comandos de migração devem ser executados no ambiente que tenha
  acesso ao banco PostgreSQL configurado.

## 👨‍💻 Autor

### *Leony Leandro Barros*

Projeto desenvolvido para fins de estudo e prática de desenvolvimento web full stack.