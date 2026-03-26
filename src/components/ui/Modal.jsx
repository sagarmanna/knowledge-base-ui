export default function Modal({ isOpen, onClose }) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/40 flex justify-end z-50">

      {/* Drawer */}
      <div className="w-[420px] bg-white h-full p-6 shadow-2xl flex flex-col justify-between animate-slide-in">

        {/* Top Section */}
        <div>
          {/* Header */}
          <div className="flex justify-between items-center mb-3">
            <h2 className="text-sm font-semibold text-gray-800">
              Create New Knowledge Base
            </h2>
            <button
              onClick={onClose}
              className="text-gray-500 hover:text-black"
            >
              ✕
            </button>
          </div>

          {/* Subtitle */}
          <p className="text-xs text-gray-500 mb-5">
            Best for quick answers from documents, websites and text files.
          </p>

          {/* Form */}
          <div className="space-y-4">
            
            {/* Name */}
            <div>
              <label className="text-sm font-medium">
                Name <span className="text-red-500">*</span>
              </label>
              <input
                placeholder="Name"
                className="w-full border border-gray-300 p-2 rounded-md mt-1 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>

            {/* Description */}
            <div>
              <label className="text-sm font-medium">
                Description
              </label>
              <textarea
                placeholder="Description"
                className="w-full border border-gray-300 p-2 rounded-md mt-1 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>

            {/* Vector Store */}
            <div>
              <label className="text-sm font-medium">
                Vector Store <span className="text-red-500">*</span>
              </label>
              <select className="w-full border border-gray-300 p-2 rounded-md mt-1 text-sm">
                <option>Qdrant</option>
              </select>
            </div>

            {/* Embedding Model */}
            <div>
              <label className="text-sm font-medium">
                LLM Embedding Model <span className="text-red-500">*</span>
              </label>
              <select className="w-full border border-gray-300 p-2 rounded-md mt-1 text-sm">
                <option>text-embedding-ada-002</option>
              </select>
            </div>
          </div>
        </div>

        {/* Bottom Button */}
        <button className="w-full bg-primary hover:bg-indigo-700 text-white py-2 rounded-md text-sm shadow-sm">
          Create
        </button>
      </div>
    </div>
  );
}