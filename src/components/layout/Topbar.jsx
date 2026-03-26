export default function Topbar() {
  return (
    <div className="bg-gradient-to-r from-[#1E1B4B] via-[#2E2A72] to-[#4F46E5] text-white px-6 py-3 flex items-center justify-between shadow-sm">

      {/* Left Section */}
      <div className="flex items-center gap-3">
        <span className="font-semibold text-lg">Workspace</span>

        <div className="bg-white/20 px-3 py-1 rounded-md text-sm cursor-pointer">
          Workspace 1 ▼
        </div>
      </div>

      {/* Center Search */}
      <div className="w-[380px]">
        <input
          type="text"
          placeholder="Search..."
          className="w-full bg-white/20 px-4 py-2 rounded-md text-sm placeholder-white outline-none focus:ring-1 focus:ring-white/40"
        />
      </div>

      {/* Right Section */}
      <div className="flex items-center gap-4">
        
        {/* Bell Icon (emoji fallback) */}
        <span className="text-lg cursor-pointer">🔔</span>

        {/* Avatar */}
        <div className="w-9 h-9 bg-white text-black rounded-full flex items-center justify-center text-sm font-semibold">
          GK
        </div>
      </div>
    </div>
  );
}