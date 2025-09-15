import { useParams } from "react-router-dom";
import FloatingButtons from "../components/FloatingButtons";

export default function GameDetailPage() {
  const { id } = useParams();

  return (
    <div className="relative h-full bg-black">
      {/* Placeholder game area */}
      <div className="flex items-center justify-center h-full text-white">
        <p>🎮 Game {id} goes here</p>
      </div>

      {/* Floating action buttons */}
      <FloatingButtons />
    </div>
  );
}
