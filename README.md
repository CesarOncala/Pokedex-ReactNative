# Pokédex em React Native

[![CI](https://github.com/CesarOncala/Pokedex-ReactNative/actions/workflows/ci.yml/badge.svg)](https://github.com/CesarOncala/Pokedex-ReactNative/actions/workflows/ci.yml)

Pokédex para Android, iOS e web feita em React Native com Expo, que busca os dados na [PokéAPI](https://pokeapi.co/) e mostra status, sprites, golpes, jogos e a cadeia de evolução de cada Pokémon.

Desenvolvido por César Henrique Alves Oncala.

> 🇺🇸 English version below.

## Funcionalidades

- Busca de Pokémon pela barra no topo, com autocompletar: a lista de nomes é carregada da PokéAPI uma única vez e até 5 sugestões aparecem conforme a digitação. O Pokémon é carregado ao tocar numa sugestão ou quando o texto bate exatamente com um nome.
- Se a busca falhar (nome inexistente ou sem conexão), aparece uma mensagem e o Pokémon atual continua na tela.
- Card do Pokémon com nome, espécie, número na Pokédex, tipos, habilidades, altura, peso, itens, status base e a descrição em inglês.
- Opção de trocar a imagem principal pela versão shiny.
- Seções expansíveis com sprites, golpes, jogos em que aparece e evoluções.
- Na seção de evoluções, tocar numa evolução anterior ou seguinte abre aquele Pokémon.
- Favoritos: "Mark as Favorite" salva o Pokémon no aparelho (AsyncStorage); a aba Favorites lista os favoritos, abre o Pokémon ao tocar e permite remover.
- O app abre mostrando o Pokémon nº 467 (Magmortar).
- As abas Teams e Trainer mostram uma tela "Coming soon" no mesmo tema escuro.

## Tecnologias

React Native 0.88 · Expo SDK 58 · TypeScript (strict) · React Native Paper 5 (tema MD2) · Context API + hooks · AsyncStorage · PokéAPI · Jest + Testing Library · ESLint + Prettier · GitHub Actions

## Arquitetura

```
App.tsx                      providers (Paper, favoritos, Pokémon atual) + navegação
src/
  api/                       cliente HTTP (fetch + cache em memória) e tipos da PokéAPI
  domain/                    view model e funções puras (sprites, evolução, espécie, descrição...)
  services/pokemonService    chamadas à PokéAPI e montagem do view model
  hooks/                     usePokemon (carregamento ignorando respostas antigas), usePokemonNames
  context/                   PokemonContext (Pokémon atual) e FavoritesContext (persistido)
  navigation/                barra de navegação inferior (4 abas)
  screens/                   Pokédex, Favorites e "Coming soon"
  components/                Autocomplete, SearchPokemon, PokeCard (Header, Body, Footer), EmptyState
  theme/                     cores e tema MD2
```

## Decisões

- **Visual preservado:** o app foi desenhado com React Native Paper 4 (Material Design 2). O Paper 5 usa Material 3 por padrão, então o tema MD2 é definido explicitamente e as cores e estilos originais foram mantidos.
- **Um cliente HTTP só:** `fetch` com cache em memória por URL. Requisições iguais em andamento são compartilhadas e falhas não ficam no cache.
- **Menos requisições:** a lista de nomes vem numa única chamada (`?limit=100000`), a espécie é buscada uma vez por Pokémon e os sprites das evoluções são buscados em paralelo.
- **Sem requisições parciais:** o autocompletar não chama a API a cada tecla; só carrega quando há um nome válido, evitando 404.
- **Respostas fora de ordem:** só a última busca é aplicada; respostas antigas são ignoradas.
- **Idioma por nome, não por posição:** espécie e descrição são escolhidas pelo idioma (`en`), com fallback, e a descrição é limpa (quebras de linha e caracteres de controle dos jogos).
- **Lógica pura testável:** seleção de sprites, busca recursiva de sprites, cadeia de evolução, espécie/descrição e capitalização ficam em `src/domain/helpers.ts`, com testes unitários.

## Como rodar

Requer Node.js 22.13+ (LTS).

```bash
npm install
npm start          # expo start: escaneie o QR code com o Expo Go (Android/iOS)
npm run web        # abre a versão web no navegador
```

Também dá para usar `npm run android` / `npm run ios` com um emulador.

## Testes e qualidade

```bash
npm test                 # Jest (jest-expo) + Testing Library
npm run test:coverage    # com cobertura
npm run lint             # ESLint (config Expo) + Prettier
npm run typecheck        # TypeScript
npm run export:web       # gera o bundle web em dist/
```

O CI (GitHub Actions) roda lint, typecheck, testes com cobertura, `expo-doctor` e o export web a cada push e pull request.

## Screenshots

Capturas feitas num Asus Zenfone Max Plus M2.

<img src="https://user-images.githubusercontent.com/52250904/161066902-e64e0af1-2568-4b32-a07c-7a1446bc2bed.png" width="500">

<img src="https://user-images.githubusercontent.com/52250904/161066908-a556e9c9-cbb8-4638-9597-cfbff8bb573e.png" width="500">

<img src="https://user-images.githubusercontent.com/52250904/161066911-194e5cca-5bc9-47fd-adfe-0d9d36c2c822.png" width="500">

<img src="https://user-images.githubusercontent.com/52250904/161066913-e5645f94-97b3-41e7-9e82-8e86ee512985.png" width="500">

---

## 🇺🇸 English

A Pokédex for Android, iOS and the web built with React Native and Expo, using data from the [PokéAPI](https://pokeapi.co/). Built by César Henrique Alves Oncala.

**Features:** search by name with autocomplete (names loaded once, up to 5 suggestions; a Pokémon loads when you pick a suggestion or type an exact name), a visible error message that keeps the current Pokémon when a search fails, a card with species, Pokédex number, types, abilities, size, held items, base stats and the English description, a shiny toggle, expandable sections for evolutions (tap one to open it), sprites, moves and games, and favorites saved on the device (AsyncStorage) and listed in the Favorites tab. The app opens on Pokémon #467 (Magmortar). The Teams and Trainer tabs show a "Coming soon" screen in the same dark theme.

**Stack:** React Native 0.88 · Expo SDK 58 · TypeScript (strict) · React Native Paper 5 (MD2 theme) · Context API + hooks · AsyncStorage · PokéAPI · Jest + Testing Library · ESLint + Prettier · GitHub Actions.

**Decisions:**

- The original look (React Native Paper 4, Material Design 2) is preserved by setting Paper 5's MD2 theme explicitly and keeping the original colors and styles.
- One HTTP client: `fetch` with an in-memory cache per URL; identical in-flight requests are shared and failures are not cached.
- Fewer requests: names come from a single call (`?limit=100000`), the species is fetched once per Pokémon and evolution sprites are fetched in parallel.
- The autocomplete no longer calls the API on every keystroke, so partial names don't cause 404s; only the latest search is applied.
- Genus and description are picked by language name (`en`) with a fallback, and the game text is cleaned up.
- Pure logic (sprite selection, deep sprite search, evolution chain flattening, genus/description selection, capitalize) lives in `src/domain/helpers.ts` with unit tests.

**Run** (Node.js 22.13+): `npm install`, then `npm start` and scan the QR code with Expo Go, or `npm run web` for the browser.

**Test:** `npm test`, `npm run test:coverage`, `npm run lint`, `npm run typecheck`, `npm run export:web`. CI runs all of them plus `expo-doctor` on every push and pull request. Screenshots are above.
