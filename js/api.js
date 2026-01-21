export async function getAllCharacters(url) {
  try {
    const response = await fetch(url, { method: 'GET'})
    if(!response.ok) {
      throw new Error('Error in the API')
    }
    const data = await response.json()
    return data
  } catch (err) {
    console.log(err)
  } finally {
    console.log('Operation get all characters finished!')
  }
}