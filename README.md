## 1. Descrição do projeto

O CourseSphere é uma aplicação web de gestão de cursos e aulas.

O sistema permite:

- Registro e autenticação de usuários
- Criação e gerenciamento de cursos
- Criação e gerenciamento de aulas
- Controle de permissões (apenas o criador pode editar/excluir)
- Consumo de API externa
- Comunicação entre frontend e backend via API REST

---

## 2. Stack Utilizada

### Backend
- Ruby on Rails
- PostgreSQL
- Devise
- Devise JWT
- Rack CORS

### Frontend
- React
- Vite
- React Router
- Axios

---

## 3. Autenticação

- Sistema baseado em JWT
- Login com email e senha
- Token armazenado no localStorage
- Rotas protegidas no frontend
- Apenas usuários autenticados acessam cursos e aulas

---

## 4. Funcionalidades Principais

### Usuário
- Cadastro (nome, email, senha)
- Email único
- Validações básicas
- Login e logout

### Cursos

**Campos:**
- name (obrigatório)
- description
- start_date
- end_date (≥ start_date)

**Regras:**
- Cada curso pertence a um usuário (criador)
- Apenas o criador pode editar ou excluir

### Aulas

**Campos:**
- title (mínimo 3 caracteres)
- status (draft ou published)
- video_url (opcional)
- course_id

**Regras:**
- Toda aula pertence a um curso
- Apenas o criador pode gerenciar aulas
- Usuários não criadores veem apenas aulas publicadas

---

## 5. Recursos Implementados

- CRUD completo de cursos
- CRUD de aulas (create, update, delete, list por curso)
- Filtro por status (draft/published)
- Consumo de API pública externa
- Exibição de erros de validação
- Proteção de rotas no frontend
- API REST retornando JSON

---

## 6. Como Rodar o Projeto

### Backend
```
cd backend
bundle install
rails db:create
rails db:migrate
rails s
```

A API ficará disponível em:

http://localhost:3000

---

### Frontend
```
cd frontend
npm install
npm run dev
```

Aplicação disponível em:

http://localhost:5173

---

## 7. Estrutura

Projeto separado em:

- backend/ → API Rails
- frontend/ → Aplicação React
