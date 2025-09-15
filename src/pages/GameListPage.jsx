import { Link } from "react-router-dom";

const games = [
  { id: 1, title: "Flappy Bird Clone" },
  { id: 2, title: "2048 Game" },
  { id: 3, title: "Snake Game" },
];

export default function GameListPage() {
  return (
    <div className="p-4 overflow-y-auto h-full">
      <h2 className="text-lg font-bold mb-4">Game List</h2>
      <div className="space-y-4">
        {games.map((game) => (
          <Link
            key={game.id}
            to={`/game/${game.id}`}
            className="block p-4 border rounded-lg shadow hover:bg-gray-100"
          >
            {game.title}
          </Link>
        ))}
      </div>
    </div>
  );
}
