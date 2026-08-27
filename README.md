# Calculadora de Combustível

Aplicação web estática para dividir o custo do combustível de uma viagem.

## Desenvolvimento

Entrar no ambiente:

```bash
nix develop
```

ou, sem flakes:

```bash
nix-shell -p git nodejs
```

Instalar dependências:

```bash
npm install
```

Correr testes:

```bash
npm test
```

Correr typecheck:

```bash
npm run typecheck
```

Ambiente de desenvolvimento:

```bash
npm run dev
```

Build de produção:

```bash
npm run build
```

O build gera `dist/index.html` como ficheiro único, pronto para abrir no browser.
