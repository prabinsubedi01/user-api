
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useUsers } from '../hooks/useUsers'
import { useCreateUser } from '../hooks/useCreateUser'
import { useUiStore } from '../store/ui'

export default function Users() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')

  // Zustand UI state
  const view = useUiStore((s) => s.view)
  const search = useUiStore((s) => s.search)
  const setView = useUiStore((s) => s.setView)
  const setSearch = useUiStore((s) => s.setSearch)

  // TanStack Query server state
  const {
    data: users,
    isPending,
    isError,
    error,
    refetch,
    isFetching,
  } = useUsers()

  const createMutation = useCreateUser()

  function handleSubmit(e) {
    e.preventDefault()

    createMutation.mutate(
      { name, email },
      {
        onSuccess: () => {
          setName('')
          setEmail('')
        },
      }
    )
  }

  if (isPending) {
  return (
    <div className="p-6 space-y-6" role="status" aria-label="Loading users">
      <h1 className="text-2xl font-bold">Users</h1>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {[1, 2, 3].map((item) => (
          <div
            key={item}
            className="h-40 rounded-lg border p-4 animate-pulse space-y-4"
          >
            <div className="h-5 w-1/2 rounded bg-gray-200" />
            <div className="h-4 w-full rounded bg-gray-200" />
            <div className="h-4 w-3/4 rounded bg-gray-200" />
          </div>
        ))}
      </div>

      <span className="sr-only">Loading users...</span>
    </div>
  )
}

  if (isError) {
    return (
      <div>
        <p role="alert">Failed: {error.message}</p>
        <button onClick={() => refetch()}>Retry</button>
      </div>
    )
  }

  // Search users
  const filteredUsers = users.filter((user) =>
    user.name.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Users</h1>

      {/* Add User Form */}
      <form
        onSubmit={handleSubmit}
        className="mb-8 p-4 border rounded-lg space-y-3"
      >
        <h2 className="text-xl font-semibold">Add User</h2>

        <input
          type="text"
          placeholder="Enter name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
          className="w-full border p-2 rounded"
        />

        <input
          type="email"
          placeholder="Enter email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          className="w-full border p-2 rounded"
        />

        <button
          type="submit"
          disabled={createMutation.isPending}
          className="bg-blue-600 text-white px-4 py-2 rounded disabled:opacity-50"
        >
          {createMutation.isPending ? 'Adding...' : 'Add User'}
        </button>

        {createMutation.isError && (
          <p role="alert" className="text-red-600">
            Failed: {createMutation.error.message}
          </p>
        )}

        {createMutation.isSuccess && (
          <p className="text-green-600">
            User added successfully!
          </p>
        )}
      </form>

      {/* Search and View Toggle */}
      <div className="flex flex-wrap gap-3 mb-6">
        <input
          type="text"
          placeholder="Search users by name..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="border p-2 rounded flex-1"
        />

        <button
          onClick={() => setView('grid')}
          className="border px-4 py-2 rounded"
          aria-pressed={view === 'grid'}
        >
          Grid View
        </button>

        <button
          onClick={() => setView('list')}
          className="border px-4 py-2 rounded"
          aria-pressed={view === 'list'}
        >
          List View
        </button>
      </div>

      {isFetching && <small>Refreshing...</small>}

      {/* Users Display */}
      <div
        className={
          view === 'grid'
            ? 'grid gap-4 sm:grid-cols-2 lg:grid-cols-3'
            : 'flex flex-col gap-3'
        }
      >
        {filteredUsers.map((user) => (
          <div
            key={user.id}
            className="border rounded-lg p-4 shadow-sm"
          >
            <h2 className="font-bold text-lg">{user.name}</h2>
            <p>{user.email}</p>
            <p>{user.phone}</p>
            <p>{user.website}</p>

            <Link
              to={`/users/${user.id}`}
              className="text-blue-600 underline mt-2 inline-block"
            >
              View Details
            </Link>
          </div>
        ))}
      </div>

      {filteredUsers.length === 0 && (
        <p className="mt-4">No users found.</p>
      )}
    </div>
  )
}
