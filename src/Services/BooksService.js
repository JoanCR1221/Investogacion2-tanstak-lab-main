import { client } from './AuthService'

export async function fetchBooks(libraryId) {
  const res = await client.get(`/api/libraries/${libraryId}/books`)
  return res.data
}

export async function createBook(libraryId, book) {
  const res = await client.post(`/api/libraries/${libraryId}/books`, book)
  return res.data
}

export async function updateBook(libraryId, bookId, book) {
  await client.put(`/api/libraries/${libraryId}/books/${bookId}`, {
    ...book,
    id: bookId,
    libraryId,
  })
}

export async function deleteBook(libraryId, bookId) {
  await client.delete(`/api/libraries/${libraryId}/books/${bookId}`)
}
