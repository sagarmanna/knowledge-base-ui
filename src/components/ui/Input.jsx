export default function Input({ placeholder }) {
  return (
    <input
      placeholder={placeholder}
      className="w-full border rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-primary"
    />
  );
}