# Horta comunitária — Guilherme

**Aluno:** Guilherme Orige Kernbichler  
**RA:** 26177877

Aplicação acadêmica de página única (SPA) para cadastrar canteiros de uma horta comunitária. Cada canteiro tem uma cultura, uma área em metros quadrados, uma estação de cultivo e um responsável.

## Meus parâmetros

O RA é **26177877**. Os resultados abaixo são os parâmetros individuais fornecidos para a atividade.

| Parâmetro | Cálculo | Resultado aplicado |
|---|---|---|
| A — Tema | dois ultimos = 77; 77 / 20 = 3, resto 17 | Horta comunitária, slug `canteiros`. Campos Cultura, Área (m²), Estação (Verão, Inverno, Ano todo) e Responsável. |
| B — Validação | antepenúltimo dígito = 8 | Cultura com até 30 caracteres e contador visível. |
| C — Visualização | 2 + 6 + 1 + 7 + 7 + 8 + 7 + 7 = 45; 45 / 6 = 7, resto 3 | Canteiros agrupados por estação, com um subtítulo para cada opção. |
| D — Navbar | quarto do final = 7; 7 / 4 = 1, resto 3 | Nome à esquerda, links à direita e quantidade junto ao link Canteiros. |
| Cor | três últimos = 877; 877 / 360 = 2, resto 157 | `hsl(157, 60%, 35%)` |

## Funcionalidades e rotas

| Rota | Página | Função |
|---|---|---|
| `/` | Home | Identifica o sistema e o aluno, mostra o total e oferece atalhos para cadastrar e consultar. |
| `/canteiros/novo` | Cadastro | Recebe os quatro campos obrigatórios, mostra o contador de Cultura e valida a área positiva, inclusive decimal. |
| `/canteiros` | Visualização | Mostra o total e os cards por estação. Indica grupos vazios e oferece um link de cadastro quando a horta está vazia. |
| `/canteiros/:id` | Detalhes do canteiro | Exibe o identificador e os quatro campos do registro, com retorno à visualização. Informa quando o ID não existe. |
| `*` | Página não encontrada | Apresenta o caminho solicitado e um link para a Home. |

A navbar destaca a rota ativa. O rodapé identifica o aluno e o RA em todas as páginas.

**O2 — Página de detalhes.** O link na área de dados de cada card abre os detalhes do canteiro por clique ou pela tecla Enter quando recebe foco. A página usa `useParams` para ler o ID na URL e `find` para localizar o registro no array recebido do App.

**O3 — Remoção de registros.** Cada card tem um botão Remover. Ao confirmar a remoção, a visualização passa o ID à função `removerRegistro` do App. A função usa `filter` para atualizar o estado, e os contadores passam a refletir o total restante. Cancelar mantém o canteiro na lista.

**O5 — Busca por cultura.** Na visualização, digitar parte do nome de uma cultura filtra os cards por estação e mostra a quantidade encontrada em relação ao total. A busca ignora maiúsculas, minúsculas e espaços nas extremidades do termo. O botão **Limpar busca** restaura todos os grupos. O texto da busca fica no estado local da página.

**O6 — Persistência dos registros.** Os canteiros ficam salvos no `localStorage` do navegador, sem backend ou banco de dados. Cadastros e remoções permanecem após F5 no mesmo navegador e endereço da aplicação. Ao remover o último canteiro, a lista vazia também fica salva. Se a chave `horta-comunitaria-26177877.canteiros` for apagada, os três exemplos voltam na próxima inicialização.

## Como executar

O projeto usa React, React Router, JavaScript com JSX e CSS puro. O Vite fornece o servidor de desenvolvimento e gera o build. O Oxlint verifica o código.

Use Node.js 22.12 ou superior com npm. Na raiz do repositório, instale as versões registradas em `package-lock.json` e inicie o servidor.

```bash
npm ci
npm run dev
```

Abra o endereço local indicado pelo Vite. Para conferir o código, gerar a versão de produção em `dist/` e servi-la localmente, execute:

```bash
npm run lint
npm run build
npm run preview
```

## Arquitetura e fluxo de dados

`main.jsx` monta o React no único `index.html` e envolve o `App` com `BrowserRouter`. Em `App.jsx`, `Routes` seleciona a página. A navbar e o rodapé ficam fora das rotas e acompanham a navegação.

1. Ao inicializar o estado, o `App` lê a chave do projeto e converte seu conteúdo com `JSON.parse`. Se a chave estiver ausente, a leitura falhar ou os dados forem inválidos, usa os três canteiros de exemplo. A quantidade calculada por `registros.length` chega à Home e à navbar via props.
2. No cadastro, cada campo acompanha um estado local. Ao salvar, o formulário evita o envio tradicional, valida os valores, converte a área em número e cria o registro com um ID de `Date.now()`.
3. O cadastro entrega o objeto à função `adicionarRegistro` recebida do `App`. A função acrescenta o canteiro com spread em uma atualização funcional do estado. Em seguida, `useNavigate` abre a visualização.
4. A visualização recebe o nome do sistema e o array atualizado via props. Percorre as estações com `map`, seleciona os canteiros com `filter` e usa o ID como chave de cada card.
5. Um `useEffect` com a dependência `[registros]` grava o array com `JSON.stringify` e `localStorage.setItem` na montagem e após cada alteração dos registros. Se o navegador impedir a gravação, o aplicativo continua funcionando em memória.
