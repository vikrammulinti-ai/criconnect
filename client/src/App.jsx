import { BrowserRouter, Routes, Route } from 'react-router-dom';
import AppLayout from './components/layout/AppLayout';
import AuthBootstrap from './components/auth/AuthBootstrap';
import GuestRoute from './components/auth/GuestRoute';
import ProtectedRoute from './components/common/ProtectedRoute';
import Home from './pages/Home';
import Login from './pages/auth/Login';
import Register from './pages/auth/Register';
import Unauthorized from './pages/auth/Unauthorized';
import NotFound from './pages/auth/NotFound';
import Dashboard from './pages/Dashboard';
import Matches from './pages/matches/Matches';
import MatchDetails from './pages/matches/MatchDetails';
import LiveScoring from './pages/matches/LiveScoring';
import CreateMatch from './pages/matches/CreateMatch';
import StartMatch from './pages/matches/StartMatch';
import Teams from './pages/teams/Teams';
import CreateTeam from './pages/teams/CreateTeam';
import TeamDetails from './pages/teams/TeamDetails';
import Tournaments from './pages/tournaments/Tournaments';
import TournamentDetails from './pages/tournaments/TournamentDetails';
import CreateTournament from './pages/tournaments/CreateTournament';
import Players from './pages/players/Players';
import PlayerDetails from './pages/players/PlayerDetails';
import MyProfile from './pages/player/MyProfile';
import SocialFeed from './pages/feed/SocialFeed';
import Highlights from './pages/highlights/Highlights';
import Recruitment from './pages/recruitment/Recruitment';
import CreateRecruitment from './pages/recruitment/CreateRecruitment';
import RecruitmentDetails from './pages/recruitment/RecruitmentDetails';
import Notifications from './pages/notifications/Notifications';
import CollegeLeaderboard from './pages/analytics/CollegeLeaderboard';
import AuctionRoom from './pages/auction/AuctionRoom';

const organizer = ['admin', 'organizer'];
const scorer = ['admin', 'organizer', 'scorer'];
const playerRoles = ['admin', 'organizer', 'player', 'scorer'];

export default function App() {
  return (
    <BrowserRouter>
      <AuthBootstrap>
        <Routes>
          <Route element={<AppLayout />}>
            <Route index element={<Home />} />
            <Route path="login" element={<GuestRoute><Login /></GuestRoute>} />
            <Route path="register" element={<GuestRoute><Register /></GuestRoute>} />
            <Route path="unauthorized" element={<ProtectedRoute><Unauthorized /></ProtectedRoute>} />
            <Route path="matches" element={<Matches />} />
            <Route path="matches/new" element={<ProtectedRoute roles={scorer}><CreateMatch /></ProtectedRoute>} />
            <Route path="matches/:id" element={<MatchDetails />} />
            <Route path="matches/:id/start" element={<ProtectedRoute roles={scorer}><StartMatch /></ProtectedRoute>} />
            <Route path="matches/:id/score" element={<ProtectedRoute roles={scorer}><LiveScoring /></ProtectedRoute>} />
            <Route path="teams" element={<Teams />} />
            <Route path="teams/new" element={<ProtectedRoute><CreateTeam /></ProtectedRoute>} />
            <Route path="teams/:id" element={<TeamDetails />} />
            <Route path="tournaments" element={<Tournaments />} />
            <Route path="tournaments/new" element={<ProtectedRoute roles={organizer}><CreateTournament /></ProtectedRoute>} />
            <Route path="tournaments/:id" element={<TournamentDetails />} />
            <Route path="tournaments/:id/auction" element={<AuctionRoom />} />
            <Route path="players" element={<Players />} />
            <Route path="players/:id" element={<PlayerDetails />} />
            <Route path="feed" element={<ProtectedRoute><SocialFeed /></ProtectedRoute>} />
            <Route path="highlights" element={<ProtectedRoute><Highlights /></ProtectedRoute>} />
            <Route path="recruitment" element={<Recruitment />} />
            <Route path="recruitment/new" element={<ProtectedRoute roles={organizer}><CreateRecruitment /></ProtectedRoute>} />
            <Route path="recruitment/:id" element={<ProtectedRoute><RecruitmentDetails /></ProtectedRoute>} />
            <Route path="colleges" element={<CollegeLeaderboard />} />
            <Route path="dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
            <Route path="profile" element={<ProtectedRoute roles={playerRoles}><MyProfile /></ProtectedRoute>} />
            <Route path="notifications" element={<ProtectedRoute><Notifications /></ProtectedRoute>} />
            <Route path="*" element={<NotFound />} />
          </Route>
        </Routes>
      </AuthBootstrap>
    </BrowserRouter>
  );
}
