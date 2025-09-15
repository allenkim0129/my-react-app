import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import TopTabs from "./components/TopTabs";
import BottomNav from "./components/BottomNav";
import HomePage from "./pages/HomePage";
import GameListPage from "./pages/GameListPage";
import GameDetailPage from "./pages/GameDetailPage";
import HistoryPage from "./pages/HistoryPage";
import RemixPage from "./pages/RemixPage";

import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap-icons/font/bootstrap-icons.css';
import './App.css'; // your custom styles

export default function App() {
  return (
    <Router>
      <div className="page-wrapper">
        <TopTabs />
        <div className="flex-grow-1 overflow-hidden">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/games" element={<GameListPage />} />
            <Route path="/game/:id" element={<GameDetailPage />} />
            <Route path="/history" element={<HistoryPage />} />
            <Route path="/remix" element={<RemixPage />} />
          </Routes>
        </div>
        <BottomNav />
      </div>
    </Router>
  );
}
