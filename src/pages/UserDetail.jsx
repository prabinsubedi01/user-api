
import { useParams, Link } from 'react-router-dom'
import { useUser } from '../hooks/useUsers'

export default function UserDetail() {
  const { id } = useParams()
  const {
    data: user,
    isPending,
    isError,
    error,
    refetch,
  } = useUser(id)

  if (isPending) {
    return <p role="status">Loading user...</p>
  }

  if (isError) {
    return (
      <div>
        <p role="alert">Failed: {error.message}</p>
        <button onClick={() => refetch()}>
          Retry
        </button>
      </div>
    )
  }

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">
        {user.name}
      </h1>

      <p>Email: {user.email}</p>
      <p>Phone: {user.phone}</p>
      <p>Website: {user.website}</p>
      <p>Company: {user.company.name}</p>

      <Link to="/users" className="text-blue-600 underline">
        Back to Users
      </Link>
    </div>
  )
}
