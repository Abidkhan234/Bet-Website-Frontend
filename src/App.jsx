import { Route, Routes } from "react-router";
import "./App.css";
import HomePage from "./pages/HomePage";
import LiveMatchesPage from "./pages/LiveMatchesPage";
import SportsPage from "./pages/SportsPage";
import GamingPage from "./pages/GamingPage";
import GamesPage from "./pages/GamesPage";
import PageLayout from "./Layout/PageLayout";
import CreateBetPage from "./pages/CreateBetPage";
import ProfileDetailPage from "./pages/ProfileDetailPage";
import PageLayout3 from "./Layout/PageLayout3";
import MyBetsPage from "./pages/MyBetsPage";
import InvitationPage from "./pages/InvitationPage";
import DisputePage from "./pages/DisputePage";
import EarningWalletPage from "./pages/EarningWalletPage";
import PaymentInformationPage from "./pages/PaymentInformationPage";
import SettingPage from "./pages/SettingPage";
import NotificationPage from "./pages/NotificationPage";
import ChattingPage from "./pages/ChattingPage";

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
          <Route path="/chatting" element={<ChattingPage />} />
          <Route element={<PageLayout3 />}>
            <Route path="/profile-details" element={<ProfileDetailPage />} />
            <Route path="/my-bets" element={<MyBetsPage />} />
            <Route path="/my-invitations" element={<InvitationPage />} />
            <Route path="/my-disputes" element={<DisputePage />} />
            <Route path="/my-earning-wallet" element={<EarningWalletPage />} />
            <Route path="/setting" element={<SettingPage />} />
            <Route path="/notification" element={<NotificationPage />} />
            <Route
              path="/payment-information"
              element={<PaymentInformationPage />}
            />
          </Route>
        </Route>
      </Routes>
    </div>
  );
};

export default App;
