import KnowledgeCard from "./KnowledgeCard";
import { knowledgeData } from "../../constants/mockData";

export default function KnowledgeGrid() {
  return (
    <div className="grid grid-cols-3 gap-5">
      {knowledgeData.map((item, i) => (
        <KnowledgeCard key={i} data={item} />
      ))}
    </div>
  );
}