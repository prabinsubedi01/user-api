
export default function HelpModal({ onClose }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
      <div className="w-full max-w-md rounded-card bg-surface p-6 text-fg shadow-xl">
        <h2 className="mb-3 text-xl font-bold">
          Help & Support
        </h2>

        <p className="mb-5 text-muted">
          Welcome to our Book Store! You can browse books,
          view users, and manage your profile.
        </p>

        <button
          onClick={onClose}
          className="rounded-lg bg-blue-600 px-4 py-2 text-white"
        >
          Close
        </button>
      </div>
    </div>
  );
}

