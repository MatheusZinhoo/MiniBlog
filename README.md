# MiniBlog

Blog em **React** com autenticação e banco de dados no **Firebase**. Usuários podem criar conta, entrar e acessar uma área restrita para publicar e gerenciar seus posts.

> Projeto de estudo, em desenvolvimento.

## Funcionalidades

- Cadastro e login com e-mail e senha (Firebase Authentication)
- Sessão do usuário compartilhada pela aplicação com Context API
- Rotas protegidas: criar post e dashboard só para quem está logado; login e cadastro só para quem não está
- Navegação entre páginas com React Router
- Firestore configurado para guardar os posts
- Estilos isolados por componente com CSS Modules

## Tecnologias

- React 18
- React Router 6
- Firebase (Authentication e Firestore)
- Hooks customizados (`useAuthentication`)
- CSS Modules

## Estrutura

```
src/
├── components/   Navbar e Footer
├── context/      AuthContext (usuário logado)
├── firebase/     configuração do Firebase
├── hooks/        useAuthentication (cadastro, login, logout)
└── pages/        Home, About, Login, Register, CreatePost, Dashboard
```

## Como rodar

```bash
git clone https://github.com/MatheusZinhoo/MiniBlog.git
cd MiniBlog
npm install
npm start
```

Abre em http://localhost:3000.

## Próximos passos

- Publicar, editar e excluir posts no Firestore
- Busca de posts por tag
- Página de detalhe do post
