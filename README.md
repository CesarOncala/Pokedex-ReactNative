# Pokédex em React Native

Pokédex para Android e iOS feita em React Native com Expo, que busca os dados na [PokéAPI](https://pokeapi.co/) e mostra status, sprites, golpes, jogos e a cadeia de evolução de cada Pokémon.

> 🇺🇸 English version below.

## Funcionalidades

- Busca de Pokémon pela barra no topo, com autocompletar: a lista de nomes é carregada da PokéAPI e as sugestões aparecem conforme a digitação.
- Card do Pokémon com nome, espécie, tipos, habilidades, altura, peso, itens e status base.
- Opção de trocar a imagem principal pela versão shiny.
- Seções expansíveis com sprites, golpes, jogos em que aparece e evoluções.
- Na seção de evoluções, tocar numa evolução anterior ou seguinte abre aquele Pokémon.
- O app abre mostrando o Pokémon nº 467 (Magmortar).
- A barra inferior tem as abas Favorites, Teams e Trainer, que ainda são só placeholders.

## Tecnologias

React Native · Expo (SDK 43) · JavaScript · React Native Paper · Context API · Axios · PokéAPI

## Arquitetura

```
App.js
components/
  Route/            barra de navegação inferior (React Native Paper)
  Pokedex/          tela principal
  SearchPokemon/    busca + Autocomplete/
  PokeCard/         Header (nome, imagem, shiny), Body (dados e status), Footer (seções expansíveis)
  Contexts/         PokemonContext: Pokémon atual e função para trocar
services/
  PokemonDataService.jsx   chamadas à PokéAPI, formatação dos dados e montagem da cadeia de evolução
```

## Como rodar

```bash
npm install
npm start          # expo start
```

Abra no app Expo Go ou num emulador Android/iOS.

## Screenshots

Capturas feitas num Asus Zenfone Max Plus M2.

<img src="https://user-images.githubusercontent.com/52250904/161066902-e64e0af1-2568-4b32-a07c-7a1446bc2bed.png" width="500">

<img src="https://user-images.githubusercontent.com/52250904/161066908-a556e9c9-cbb8-4638-9597-cfbff8bb573e.png" width="500">

<img src="https://user-images.githubusercontent.com/52250904/161066911-194e5cca-5bc9-47fd-adfe-0d9d36c2c822.png" width="500">

<img src="https://user-images.githubusercontent.com/52250904/161066913-e5645f94-97b3-41e7-9e82-8e86ee512985.png" width="500">

---

## 🇺🇸 English

A Pokédex for Android and iOS built with React Native and Expo, using data from the PokéAPI. You can search by name with autocomplete, see a Pokémon's species, types, abilities, size, held items and base stats, switch to the shiny sprite, and browse expandable sections for sprites, moves, games and evolutions (tapping an evolution opens that Pokémon). Built with React Native Paper, the Context API and Axios. The Favorites, Teams and Trainer tabs are placeholders. Screenshots are above.

**Run:** `npm install` then `npm start` (Expo Go or an Android/iOS emulator).
