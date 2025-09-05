import { Route, Routes } from "react-router";
import "./App.css";
import HomePage from "./pages/HomePage";
import LiveMatchesPage from "./pages/LiveMatchesPage";
import SportsPage from "./pages/SportsPage";
import GamingPage from "./pages/GamingPage";
import GamesPage from "./pages/GamesPage";
import PageLayout from "./Layout/PageLayout";
import CreateBetPage from "./pages/CreateBetPage";

const App = () => {
  return (
    <div className="bg-[#15191f] h-full w-full min-h-[100vh]">
      <Routes>
        <Route element={<PageLayout />}>
          <Route index element={<HomePage />} />
          <Route path="/live-matches" element={<LiveMatchesPage />} />
          <Route path="/create-bet" element={<CreateBetPage />} />
          <Route path="/gaming" element={<GamingPage />} />
          <Route path="/sports" element={<SportsPage />} />
          <Route path="/games" element={<GamesPage />} />
        </Route>
      </Routes>
    </div>
  );
};

export default App;
