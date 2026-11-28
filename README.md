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
| App.js | Importava `./src/screens/ProdutoScreen`, um arquivo que não existe (o real é `DetalheScreen.js`). O Metro falhava ao empacotar e o app nem abria. | Troquei o import para `./src/screens/DetalheScreen`. |
| App.js | A navegação não estava envolvida pelo `FavoritosProvider`. Assim `useFavoritos()` retornava `null` na ListaScreen e o app quebrava em `favoritos.includes(...)` logo ao abrir. | Envolvi o `NavigationContainer` com `<FavoritosProvider>`, ativando também a persistência dos favoritos no AsyncStorage. |
| src/screens/ListaScreen.js | Ao tocar no produto navegava com `{ id: item.id }`, mas a DetalheScreen lia `route.params.produtoId`. O detalhe buscava `undefined` (`/products/undefined`) e ficava preso no "carregando". | Passei a navegar com `{ produtoId: item.id }`, alinhando o parâmetro com o que a tela de detalhe espera. |

## Questao 2 - Avaliacoes no Firebase

- ID do meu projeto Firebase:

## Questao 3 - Credenciais fora do GitHub

O `firebaseConfig` foi movido para `src/services/firebaseConfig.js`, que passa a ser importado por
`src/services/firebase.js`. O arquivo esta listado no `.gitignore` (`src/services/firebaseConfig.js`),
portanto nao vai para o GitHub nem para o historico de commits.

Para rodar o projeto em outra maquina, basta criar `src/services/firebaseConfig.js` com os dados do
projeto Firebase. Esse arquivo e anexado separadamente na entrega do Teams, junto com o link do repositorio.

## Questao 4 - Problemas escondidos

| Arquivo | Problema | Risco | Como corrigi |
|---|---|---|---|
| | | | |
