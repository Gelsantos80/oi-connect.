# Monjauro Roxo Japones

Experiência web responsiva para reflexão sobre hábitos quotidianos e organização de uma rotina de bem-estar.

## Tecnologias
- React
- Vite
- Lucide React

## Desenvolvimento local
```bash
npm install
npm run dev
```

## Verificação de produção
```bash
npm run build
npm run preview
```

## Publicação
O workflow em `.github/workflows/deploy.yml` compila a aplicação e publica automaticamente no GitHub Pages a cada push para `main`.

Se for a primeira publicação, confirma em **Settings → Pages → Build and deployment** que a origem está configurada como **GitHub Actions**.

O checkout está intencionalmente desactivado até ser configurado um URL válido em `src/App.jsx`.

As respostas do questionário são mantidas apenas no estado da aplicação e não são enviadas para uma base de dados.
