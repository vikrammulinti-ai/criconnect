import { BrowserRouter, Routes, Route } from 'react-router-dom';
import AppLayout from './components/layout/AppLayout';
import ProtectedRoute from './components/common/ProtectedRoute';
import Home from './pages/Home';
import Login from './pages/auth/Login';
import Register from './pages/auth/Register';
import Dashboard from './pages/Dashboard';
import Matches from './pages/matches/Matches';
import MatchDetails from './pages/matches/MatchDetails';
import LiveScoring from './pages/matches/LiveScoring';
import Teams from './pages/teams/Teams';
import Tournaments from './pages/tournaments/Tournaments';
import TournamentDetails from './pages/tournaments/TournamentDetails';
import Players from './pages/players/Players';
import SocialFeed from './pages/feed/SocialFeed';
import Recruitment from './pages/recruitment/Recruitment';
import Notifications from './pages/notifications/Notifications';
import CollegeLeaderboard from './pages/analytics/CollegeLeaderboard';
import AuctionRoom from './pages/auction/AuctionRoom';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<AppLayout />}>
          <Route index element={<Home />} />
          <Route path="login" element={<Login />} />
          <Route path="register" element={<Register />} />
          <Route path="matches" element={<Matches />} />
          <Route path="matches/:id" element={<MatchDetails />} />
          <Route
            path="matches/:id/score"
            element={
              <ProtectedRoute roles={['admin', 'organizer', 'scorer']}>
                <LiveScoring />
              </ProtectedRoute>
            }
          />
          <Route path="teams" element={<Teams />} />
          <Route path="tournaments" element={<Tournaments />} />
          <Route path="tournaments/:id" element={<TournamentDetails />} />
          <Route path="tournaments/:id/auction" element={<AuctionRoom />} />
          <Route path="players" element={<Players />} />
          <Route path="feed" element={<SocialFeed />} />
          <Route path="recruitment" element={<Recruitment />} />
          <Route path="colleges" element={<CollegeLeaderboard />} />
          <Route
            path="dashboard"
            element={
              <ProtectedRoute>
                <Dashboard />
              </ProtectedRoute>
            }
          />
          <Route
            path="notifications"
            element={
              <ProtectedRoute>
                <Notifications />
              </ProtectedRoute>
            }
          />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
