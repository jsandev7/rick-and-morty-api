export function renderCharacter(
  character = {
    image: 'Not found',
    name: 'Image not found',
  }) {
  const image = new Image()
  image.src = character.image
  image.alt = `An image of ${character.name}`
  return image
}