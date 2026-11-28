# Catalogo - Prova A2 de Desenvolvimento Hibrido

App Expo herdado de outra equipe. Ele lista produtos da API https://dummyjson.com/products,
mostra o detalhe de cada produto com avaliacoes salvas no Firebase (Firestore) e permite favoritar.
A equipe saiu e o app nao roda mais.

## Aluno

- Nome: Pedro Felipe Rodrigues Vinha
- Matricula: 1250102565

## Como rodar

```bash
npm install
npx expo start
```

Depois abra no navegador (tecla `w`), no emulador Android (tecla `a`) ou no Expo Go pelo QR Code.

## Questao 1 - Defeitos que impediam o app de funcionar

| Arquivo | O que estava errado | Como corrigi |
|---|---|---|
| App.js | Importava `ProdutoScreen`, arquivo que nao existe. O app nem abria. | Troquei o import para `DetalheScreen`. |
| App.js | O `NavigationContainer` nao estava dentro do `FavoritosProvider`, entao os favoritos nao funcionavam e o app quebrava ao abrir. | Envolvi o `NavigationContainer` com `<FavoritosProvider>`. |
| ListaScreen.js | Enviava `id` para a tela de detalhe, mas a tela de detalhe esperava `produtoId`. O detalhe ficava preso no carregando. | Passei a enviar `{ produtoId: item.id }`. |

## Questao 2 - Avaliacoes no Firebase

- ID do meu projeto Firebase: `provadevhibrido`

As avaliacoes ficam na colecao `avaliacoes` do Cloud Firestore:

| Campo | Tipo | Exemplo |
|---|---|---|
| produtoId | numero | 1 |
| nota | numero (1 a 5) | 5 |
| comentario | texto | Produto excelente. |

A tela de detalhe consulta o Firestore atraves do `listarAvaliacoes()` em `src/services/avaliacoes.js`,
filtrando por `produtoId`. Foram cadastradas 2 avaliacoes para cada um dos 30 produtos.

## Questao 3 - Credenciais fora do GitHub

Movi o `firebaseConfig` para `src/services/firebaseConfig.js`, importado por `src/services/firebase.js`.
Esse arquivo esta no `.gitignore`, entao nunca vai para o GitHub nem aparece no historico de commits.
Na entrega do Teams, o `firebaseConfig.js` e anexado separadamente.

## Questao 4 - Problemas escondidos

| Arquivo | Problema | Risco | Como corrigi |
|---|---|---|---|
| DetalheScreen.js | (Robustez) O `setInterval` do `useEffect` nao era cancelado quando a tela fechava. Cada vez que abria o detalhe, um timer novo ficava rodando. | Depois de abrir 3 vezes, eram 3 timers disparando requisicoes a cada 30 segundos, mesmo fora da tela (vazamento de memoria). | Adicionei `return () => clearInterval(id)` no `useEffect` para cancelar o timer ao sair da tela. |
| sessao.js | (Seguranca) O token de sessao era facil de adivinhar (`tok_email_timestamp`) e ficava salvo em texto puro no `AsyncStorage`. | Qualquer um poderia forjar o token e se passar por outro usuario. | Agora o token e aleatorio (`crypto.randomUUID`) e salvo no `expo-secure-store` (armazenamento seguro do sistema). |

## Questao 5 - Carregando e erro na lista

A `ListaScreen` nao dava retorno nenhum enquanto buscava os produtos nem quando a API falhava.
Adicionei dois estados na tela:

- **Carregando**: enquanto a API busca os dados, a tela mostra `Carregando...` com um `ActivityIndicator`.
- **Erro**: se a API falhar (por exemplo, sem internet), a tela mostra uma mensagem de erro.

A logica ficou assim: `listarProdutos()` inicia com `carregando = true`; se der certo, mostra a lista;
se der erro, mostra a mensagem; em ambos os casos, `carregando` vai para `false` no `finally`.
