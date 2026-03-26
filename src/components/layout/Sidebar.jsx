import {
  LayoutDashboard,
  Cpu,
  Library,
  FileText,
  Server,
  List,
  Zap,
  Briefcase,
  Activity,
  Shield,
  Database,
  Key,
  Building,
  Link2,
} from "lucide-react";

export default function Sidebar() {
  return (
    <div className="w-64 bg-white border-r px-4 py-6 text-sm">

      {/* MY PROJECTS */}
      <div className="mb-6">
        <p className="text-gray-400 text-xs mb-3">MY PROJECTS</p>
        <ul className="space-y-3">
          <li className="flex items-center gap-2 text-gray-600">
            <LayoutDashboard size={16} /> Agents
          </li>
          <li className="flex items-center gap-2 text-gray-600">
            <Cpu size={16} /> AI Models
          </li>
          <li className="flex items-center gap-2 text-gray-600">
            <Library size={16} /> Library
          </li>
        </ul>
      </div>

      {/* ORCHESTRATOR */}
      <div className="mb-6">
        <p className="text-gray-400 text-xs mb-3">ORCHESTRATOR</p>
        <ul className="space-y-3">
          <li className="flex items-center gap-2 text-gray-600">
            <FileText size={16} /> Published
          </li>
          <li className="flex items-center gap-2 text-gray-600">
            <Server size={16} /> Machines
          </li>
          <li className="flex items-center gap-2 text-gray-600">
            <List size={16} /> Queues
          </li>
          <li className="flex items-center gap-2 text-gray-600">
            <Zap size={16} /> Triggers
          </li>
          <li className="flex items-center gap-2 text-gray-600">
            <Briefcase size={16} /> Jobs
          </li>
          <li className="flex items-center gap-2 text-gray-600">
            <Activity size={16} /> Executions
          </li>
          <li className="flex items-center gap-2 text-gray-600">
            <Shield size={16} /> Vault
          </li>

          {/* ACTIVE */}
          <li className="flex items-center gap-2 bg-indigo-100 text-primary px-3 py-2 rounded-lg font-medium border-l-[3px] border-primary">
            <Database size={16} /> Knowledge Base
          </li>

          <li className="flex items-center gap-2 text-gray-600">
            <Key size={16} /> Key Store
          </li>
        </ul>
      </div>

      {/* ADMIN */}
      <div>
        <p className="text-gray-400 text-xs mb-3">ADMIN</p>
        <ul className="space-y-3">
          <li className="flex items-center gap-2 text-gray-600">
            <Building size={16} /> Tenant
          </li>
          <li className="flex items-center gap-2 text-gray-600">
            <Link2 size={16} /> Integrations
          </li>
        </ul>
      </div>
    </div>
  );
}