import Sidebar from "../components/layout/Sidebar";
import Topbar from "../components/layout/Topbar";
import KnowledgeGrid from "../components/knowledge/KnowledgeGrid";
import Modal from "../components/ui/Modal";
import useModal from "../hooks/useModal";

export default function KnowledgeBase() {
  const { isOpen, open, close } = useModal();

  return (
    <div className="flex h-screen bg-gray-100">
      <Sidebar />

      <div className="flex-1 flex flex-col">
        <Topbar />

        <div className="p-6 flex-1">
          {/* Header */}
          <div className="flex justify-between items-center mb-6">
            <h1 className="text-lg font-semibold text-gray-800">
              Knowledge Base
            </h1>

            <div className="flex items-center gap-3">
              
              {/* Search */}
              <div className="relative">
                <input
                  placeholder="Search..."
                  className="border border-gray-300 pl-10 pr-4 py-2 rounded-md text-sm w-64 bg-white focus:outline-none focus:ring-1 focus:ring-gray-300"
                />
                <span className="absolute left-3 top-2.5 text-gray-400 text-sm">
                  🔍
                </span>
              </div>

              {/* Button */}
              <button
                onClick={open}
                className="bg-primary hover:bg-indigo-700 text-white px-4 py-2 rounded-md text-sm shadow-sm transition"
              >
                + Create New
              </button>
            </div>
          </div>

          {/* Grid Container (FIXED) */}
          <div className="bg-white border border-gray-200 rounded-xl p-5 shadow-sm">
            <KnowledgeGrid />
          </div>

          {/* Footer */}
          <div className="flex justify-between items-center text-sm text-gray-500 mt-6 px-1">
            <span>6 rows</span>

            <div className="flex items-center gap-6">
              <span>Rows per page: 10</span>
              <span>page 1 of 1</span>

              <div className="flex gap-2 opacity-40">
                <button>{"<<"}</button>
                <button>{"<"}</button>
                <button>{">"}</button>
                <button>{">>"}</button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Modal */}
      <Modal isOpen={isOpen} onClose={close} />
    </div>
  );
}