export default function Button({ children, onClick }) {
  return (
    <button
      onClick={onClick}
      className="bg-primary text-white px-4 py-2 rounded-lg hover:bg-indigo-700"
    >
      {children}
    </button>
  );
}