import { useState } from 'react'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import {
  createLibrary,
  deleteLibrary,
  fetchLibraries,
  updateLibrary,
} from '../Services/LibrariesService'
import {
  createBook,
  deleteBook,
  fetchBooks,
  updateBook,
} from '../Services/BooksService'

const emptyLibrary = { name: '', location: '' }
const emptyBook = { name: '', category: '' }

export default function LibrariesPage() {
  const queryClient = useQueryClient()
  const [selectedLibraryId, setSelectedLibraryId] = useState(null)
  const [libraryForm, setLibraryForm] = useState(emptyLibrary)
  const [bookForm, setBookForm] = useState(emptyBook)
  const [editingLibraryId, setEditingLibraryId] = useState(null)
  const [editingBookId, setEditingBookId] = useState(null)

  const { data: libraries = [], isLoading, error } = useQuery({
    queryKey: ['libraries'],
    queryFn: fetchLibraries,
  })

  const { data: books = [], isLoading: booksLoading } = useQuery({
    queryKey: ['books', selectedLibraryId],
    queryFn: () => fetchBooks(selectedLibraryId),
    enabled: !!selectedLibraryId,
  })

  const invalidateLibraries = () =>
    queryClient.invalidateQueries({ queryKey: ['libraries'] })

  const invalidateBooks = () =>
    queryClient.invalidateQueries({ queryKey: ['books', selectedLibraryId] })

  const libraryMutation = useMutation({
    mutationFn: async () => {
      if (editingLibraryId) {
        await updateLibrary(editingLibraryId, libraryForm)
      } else {
        await createLibrary(libraryForm)
      }
    },
    onSuccess: () => {
      setLibraryForm(emptyLibrary)
      setEditingLibraryId(null)
      invalidateLibraries()
    },
  })

  const deleteLibraryMutation = useMutation({
    mutationFn: deleteLibrary,
    onSuccess: () => {
      if (selectedLibraryId) setSelectedLibraryId(null)
      invalidateLibraries()
    },
  })

  const bookMutation = useMutation({
    mutationFn: async () => {
      if (!selectedLibraryId) return
      if (editingBookId) {
        await updateBook(selectedLibraryId, editingBookId, bookForm)
      } else {
        await createBook(selectedLibraryId, bookForm)
      }
    },
    onSuccess: () => {
      setBookForm(emptyBook)
      setEditingBookId(null)
      invalidateBooks()
    },
  })

  const deleteBookMutation = useMutation({
    mutationFn: (bookId) => deleteBook(selectedLibraryId, bookId),
    onSuccess: invalidateBooks,
  })

  const startEditLibrary = (lib) => {
    setEditingLibraryId(lib.id)
    setLibraryForm({ name: lib.name, location: lib.location })
  }

  const startEditBook = (book) => {
    setEditingBookId(book.id)
    setBookForm({ name: book.name, category: book.category })
  }

  if (isLoading) return <p className="p-4">Cargando bibliotecas…</p>
  if (error) return <p className="p-4 text-red-600">Error al cargar bibliotecas. ¿Iniciaste sesión?</p>

  return (
    <div className="p-4 space-y-8">
      <h1 className="text-2xl font-semibold">Bibliotecas y libros</h1>

      <section className="bg-white rounded-lg shadow p-4">
        <h2 className="text-lg font-medium mb-3">
          {editingLibraryId ? 'Editar biblioteca' : 'Nueva biblioteca'}
        </h2>
        <form
          className="flex flex-wrap gap-2 items-end"
          onSubmit={(e) => {
            e.preventDefault()
            libraryMutation.mutate()
          }}
        >
          <input
            className="border rounded px-3 py-2"
            placeholder="Nombre"
            value={libraryForm.name}
            onChange={(e) =>
              setLibraryForm({ ...libraryForm, name: e.target.value })
            }
            required
          />
          <input
            className="border rounded px-3 py-2"
            placeholder="Ubicación"
            value={libraryForm.location}
            onChange={(e) =>
              setLibraryForm({ ...libraryForm, location: e.target.value })
            }
            required
          />
          <button
            type="submit"
            disabled={libraryMutation.isPending}
            className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 disabled:opacity-50"
          >
            {editingLibraryId ? 'Guardar' : 'Agregar'}
          </button>
          {editingLibraryId && (
            <button
              type="button"
              className="px-4 py-2 rounded border"
              onClick={() => {
                setEditingLibraryId(null)
                setLibraryForm(emptyLibrary)
              }}
            >
              Cancelar
            </button>
          )}
        </form>

        <table className="w-full mt-4 text-left border-collapse">
          <thead>
            <tr className="border-b">
              <th className="py-2">ID</th>
              <th>Nombre</th>
              <th>Ubicación</th>
              <th className="text-right">Acciones</th>
            </tr>
          </thead>
          <tbody>
            {libraries.map((lib) => (
              <tr key={lib.id} className="border-b">
                <td className="py-2">{lib.id}</td>
                <td>{lib.name}</td>
                <td>{lib.location}</td>
                <td className="text-right space-x-2 py-2">
                  <button
                    type="button"
                    className="text-blue-600 hover:underline"
                    onClick={() => setSelectedLibraryId(lib.id)}
                  >
                    Libros
                  </button>
                  <button
                    type="button"
                    className="text-amber-600 hover:underline"
                    onClick={() => startEditLibrary(lib)}
                  >
                    Editar
                  </button>
                  <button
                    type="button"
                    className="text-red-600 hover:underline"
                    onClick={() => deleteLibraryMutation.mutate(lib.id)}
                  >
                    Eliminar
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      {selectedLibraryId && (
        <section className="bg-white rounded-lg shadow p-4">
          <h2 className="text-lg font-medium mb-3">
            Libros — biblioteca #{selectedLibraryId}
          </h2>

          <form
            className="flex flex-wrap gap-2 items-end"
            onSubmit={(e) => {
              e.preventDefault()
              bookMutation.mutate()
            }}
          >
            <input
              className="border rounded px-3 py-2"
              placeholder="Título"
              value={bookForm.name}
              onChange={(e) =>
                setBookForm({ ...bookForm, name: e.target.value })
              }
              required
            />
            <input
              className="border rounded px-3 py-2"
              placeholder="Categoría"
              value={bookForm.category}
              onChange={(e) =>
                setBookForm({ ...bookForm, category: e.target.value })
              }
              required
            />
            <button
              type="submit"
              disabled={bookMutation.isPending}
              className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700 disabled:opacity-50"
            >
              {editingBookId ? 'Guardar libro' : 'Agregar libro'}
            </button>
            {editingBookId && (
              <button
                type="button"
                className="px-4 py-2 rounded border"
                onClick={() => {
                  setEditingBookId(null)
                  setBookForm(emptyBook)
                }}
              >
                Cancelar
              </button>
            )}
          </form>

          {booksLoading ? (
            <p className="mt-4">Cargando libros…</p>
          ) : (
            <table className="w-full mt-4 text-left border-collapse">
              <thead>
                <tr className="border-b">
                  <th className="py-2">ID</th>
                  <th>Título</th>
                  <th>Categoría</th>
                  <th className="text-right">Acciones</th>
                </tr>
              </thead>
              <tbody>
                {books.length === 0 && (
                  <tr>
                    <td colSpan={4} className="py-4 text-gray-500">
                      Sin libros en esta biblioteca.
                    </td>
                  </tr>
                )}
                {books.map((book) => (
                  <tr key={book.id} className="border-b">
                    <td className="py-2">{book.id}</td>
                    <td>{book.name}</td>
                    <td>{book.category}</td>
                    <td className="text-right space-x-2 py-2">
                      <button
                        type="button"
                        className="text-amber-600 hover:underline"
                        onClick={() => startEditBook(book)}
                      >
                        Editar
                      </button>
                      <button
                        type="button"
                        className="text-red-600 hover:underline"
                        onClick={() => deleteBookMutation.mutate(book.id)}
                      >
                        Eliminar
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </section>
      )}
    </div>
  )
}
