export default function ButtonVariants() {
  return (
    <span className="flex gap-4">
      <button
        className="px-4 py-2 rounded-md text-white bg-green-500 hover:bg-green-600 transition duration-200"
      >
        Create
      </button>

      <button
        className="px-4 py-2 rounded-md text-white bg-orange-500 hover:bg-orange-600 transition duration-200"
      >
        Update
      </button>

      <button
        className="px-4 py-2 rounded-md text-white bg-red-500 hover:bg-red-600 transition duration-200"
      >
        Delete
      </button>
    </span>
  );
}