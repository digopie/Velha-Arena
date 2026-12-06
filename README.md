# Velha Arena — Jogo da Velha

Aplicação móvel de jogo da velha para Android e iOS, com autenticação por e-mail, partidas contra o computador, ranking global e duelos online por turnos. Cada vitória no modo single-player vale 10 pontos; derrotas e empates não alteram a pontuação.

## Integrantes

| Nome completo | Usuário GitHub | E-mail cadastrado no GitHub |
|---|---|---|
| Diego Oliveira Peixoto | [@digopie](https://github.com/digopie) | diegoop060@gmail.com |

**Professor:** [Will Ricardo dos Santos Machado]

## Expo Go

<!-- EXPO_GO_START -->

![QR Code de execução do Velha Arena no Expo Go](PRESENTATION/qrcode.png)

[Abra o Velha Arena no Expo Snack](https://snack.expo.dev/-QJW1uwCteuRYl4AsSyUw) para acessar o app com login online.

<!-- EXPO_GO_END -->

## Tecnologias

React Native, JavaScript, Expo SDK 58, Expo Go, Firebase JS SDK, Firebase Authentication, Cloud Firestore, AsyncStorage, Node.js e GitHub.

## Configuração facilitada no Windows

Use `CONFIGURAR_WINDOWS.bat` para inserir a configuração Web do Firebase, os dados dos integrantes e a URL do GitHub, e depois `INICIAR_WINDOWS.bat` para instalar dependências, testar e iniciar o Expo. Também é possível usar `npm run configurar` dentro de SRC.

## Instalação e execução no VS Code (Windows, macOS ou Linux)

1. Instale o Node.js 22.13 ou superior, VS Code e Expo Go no telefone.
2. Abra o terminal do VS Code na pasta do repositório. Execute:
   ```bash
   cd SRC
   npm install
   npx expo install --fix
   npx expo-doctor
   ```
3. O projeto `velha-arena` já está criado e configurado. Siga os passos 4 a 6 somente se quiser usar outro projeto Firebase.
4. Em Authentication > Sign-in method, habilite E-mail/senha.
5. Em Firestore Database, crie um banco de dados em modo de produção. Na aba Regras, substitua as regras por todo o conteúdo de `SRC/bd/firestore.rules` e clique em Publicar.
6. Em Configurações do projeto > Geral > Seus aplicativos, registre um aplicativo Web (ícone `</>`), sem precisar configurar Hosting. Copie os seis valores do objeto firebaseConfig para `SRC/src/services/firebase.js`. São identificadores de cliente do Firebase; jamais use uma conta de serviço ou chave privada no aplicativo/repositório.
7. Execute `npx expo start` no terminal. Se o celular e o computador não estiverem na mesma rede, use `npx expo start --tunnel`. No iPhone, escaneie pela câmera; no Android, pelo Expo Go. O QR do servidor local/túnel deixa de funcionar quando o servidor é desligado.

## Como jogar

- Cadastre-se com nome de jogador, e-mail e senha de no mínimo seis caracteres. O e-mail e a senha são geridos pelo Authentication; não são guardados na coleção pública de ranking.
- Escolha Jogar. Você é X e o computador é O. O jogador inicia a partida. O computador alterna jogadas aleatórias e táticas, permitindo que o usuário vença.
- Cada partida concluída é salva em uma transação remota; somente vitória soma 10 pontos. Espere a confirmação antes de começar outra.
- Abra Ranking para conferir a classificação em tempo real. Com nove ou mais jogadores, são exibidos quatro acima, você e quatro abaixo sempre que essas posições existem. Nas extremidades, o lado disponível completa até nove. Empates são ordenados pelo UID. São considerados jogadores com partidas concluídas e o usuário autenticado.
- Escolha Duelo. Crie uma sala e compartilhe seu código com outro usuário. No segundo aparelho, o usuário entra com outra conta, seleciona Duelo e informa o código. A sala é sincronizada remotamente. Cada usuário joga apenas em sua vez, e pode criar e retomar múltiplas salas pelo menu Minhas partidas. O ranking single-player não contabiliza os duelos.

## Arquitetura

```text
VelhaArena/
├── README.md
├── PRESENTATION/
│   ├── qrcode.png
│   └── ROTEIRO.md
└── SRC/
    ├── App.js
    ├── index.js
    ├── app.json
    ├── package.json
    ├── firebase.json
    ├── src/
    │   ├── components/ui.js
    │   ├── screens/AuthScreen.js
    │   ├── screens/GameScreen.js
    │   ├── screens/RankingScreen.js
    │   ├── screens/MultiplayerScreen.js
    │   ├── services/firebase.js
    │   ├── services/players.js
    │   ├── services/rooms.js
    │   ├── utils/game.js
    │   └── utils/ranking.js
    ├── bd/
    │   ├── firestore.rules
    │   ├── firestore.indexes.json
    │   └── MODELO.md
    └── tests/
```

A camada de apresentação é separada da lógica de jogo e da persistência. `App.js` acompanha o estado de autenticação e controla a navegação. `ui.js` fornece botões, campos e tabuleiro reutilizáveis. As telas controlam o estado com hooks. As funções puras de jogo e ranking podem ser testadas sem instalar React Native. Os serviços Firebase centralizam autenticação, transações e ouvintes em tempo real. O modelo de banco e as regras de acesso estão em `SRC/bd/`.


## Ambiente de demonstração

O Firebase Emulator Suite permite rodar o app com contas fictícias e testar as mesmas regras do Firestore. Na pasta `SRC`, após `npm ci`, execute em terminais separados:

```bash
npx firebase-tools emulators:start --project demo-tictac-arena --only auth,firestore --import bd/exportacao-emulador
```

```bash
EXPO_PUBLIC_FIREBASE_EMULATOR_HOST=127.0.0.1 npx expo start --web
```

No PowerShell, use `$env:EXPO_PUBLIC_FIREBASE_EMULATOR_HOST = "127.0.0.1"` antes de iniciar o Expo. Crie suas contas no emulador para testar. A exportação contém documentos fictícios do Firestore.
