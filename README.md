# Task Manager - Gerenciador de Tarefas

Uma aplicação moderna de gerenciamento de tarefas (To-Do List) projetada para oferecer uma experiência de uso fluida e organizada. O sistema permite o controle total sobre o ciclo de vida de tarefas, desde a criação até a conclusão e exclusão.

## 🚀 Funcionalidades

- **Listagem de Tarefas**: Visualização organizada em tabela com tooltips para visualização de textos longos.
- **Criação de Tarefas**: Interface intuitiva para adicionar título, descrição e data de vencimento com validação de dados.
- **Gestão de Status**: Alteração dinâmica entre os estados "Pendente", "Em andamento" e "Concluída".
- **Exclusão de Tarefas**: Remoção segura de registros com confirmação do usuário.
- **Persistência de Dados**: Integração com API para persistência das informações em tempo real.
- **Interface Responsiva**: Design limpo e adaptável, com feedbacks visuais baseados em status e carregamento.

## 🛠️ Tecnologias Utilizadas

- **Frontend**: [React 19](https://react.dev/), [TypeScript](https://www.typescriptlang.org/), [Vite](https://vitejs.dev/).
- **Estilização**: [Tailwind CSS 4](https://tailwindcss.com/), [Shadcn UI](https://ui.shadcn.com/) (baseado em Radix UI).
- **Gerenciamento de Estado & Fetching**: [TanStack Query v5](https://tanstack.com/query/latest).
- **Formulários**: [React Hook Form](https://react-hook-form.com/).
- **Ícones**: [Lucide React](https://lucide.dev/).
- **Backend Simulado**: [JSON Server](https://github.com/typicode/json-server).
- **Utilidades**: `date-fns` para manipulação de datas e `concurrently` para execução simultânea.

## 📋 Pré-requisitos

Antes de começar, você precisará ter instalado em sua máquina:

- [Node.js](https://nodejs.org/en/) (Recomendado: v18 ou superior)
- Gerenciador de pacotes **pnpm** (recomendado) ou **npm**.

## 🔧 Instalação e Execução

Siga os passos abaixo para rodar o projeto localmente:

1. **Clone o repositório:**

   ```bash
   git clone https://github.com/vmlof/task-manager.git
   cd task-manager
   ```

2. **Instale as dependências:**
   Você pode usar o **npm** (que já vem com o Node.js) ou o **pnpm**:

   ```bash
   pnpm install
   # ou
   npm install
   ```

3. **Inicie a aplicação:**
   Este projeto utiliza o pacote `concurrently` para rodar o servidor de dados e o frontend simultaneamente com um único comando:

   ```bash
   pnpm run app
   # ou
   npm run app
   ```

4. **Acesse no navegador:**
   - O Frontend estará disponível em: [http://localhost:5173](http://localhost:5173)
   - A API (JSON Server) estará rodando em: [http://localhost:8000](http://localhost:8000)

## 📁 Estrutura do Projeto

- `src/components`: Componentes reutilizáveis de UI (Shadcn) e componentes de negócio.
- `src/hooks`: Custom hooks (como `useTasks`) para abstrair a lógica de fetching e mutações.
- `src/types`: Definições de interfaces TypeScript para garantir type-safety.
- `data/tasks.json`: Arquivo que armazena os dados da API simulada.

---
