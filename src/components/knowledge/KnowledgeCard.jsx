export default function KnowledgeCard({ data }) {
  return (
    <div className="bg-white border rounded-xl p-4 relative hover:shadow-sm">

      <div className="absolute top-3 right-3 text-gray-400 cursor-pointer">
        ⋮
      </div>

      <h3 className="font-semibold text-gray-800 mb-1">
        {data.title}
      </h3>

      <p className="text-sm text-gray-500">
        {data.description}
      </p>

      <div className="border-t mt-4 pt-3 text-xs text-gray-400">
        Created On: {data.date}
      </div>
    </div>
  );
}