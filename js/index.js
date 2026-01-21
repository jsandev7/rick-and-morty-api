import { getAllCharacters } from "./api.js";
import { renderCharacter } from "./modules/renderCharacters.js";

const URL_GET_CHARACTERS = 'https://rickandmortyapi.com/api/character'

const allCharactersData =  await getAllCharacters(URL_GET_CHARACTERS)

console.log(allCharactersData.results)

const container = document.querySelector(".character-container")

for(let i = 0; i < allCharactersData.results.length; i++) {
  console.log(allCharactersData.results[i])
  container.appendChild(renderCharacter(allCharactersData.results[i]))
}