import { Route, Routes } from 'react-router-dom';
import PageNotFound from './lib/PageNotFound';
import Landing from './pages/Landing.jsx';
import GuidesIndex from './pages/guides/GuidesIndex.jsx';
import AiApplySafely from './pages/guides/AiApplySafely.jsx';
import CompareTools from './pages/guides/CompareTools.jsx';
import TailorResume from './pages/guides/TailorResume.jsx';
import TrackApplications from './pages/guides/TrackApplications.jsx';
import WorkdayApplications from './pages/guides/WorkdayApplications.jsx';
import Testers from './pages/testers/Testers.jsx';

// The router comes from main.jsx in the browser and entry-server.jsx at build time.
export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Landing />} />
      <Route path="/index.html" element={<Landing />} />
      <Route path="/guides" element={<GuidesIndex />} />
      <Route path="/guides/tailor-resume-to-job-post" element={<TailorResume />} />
      <Route path="/guides/ai-job-application-tools-compared" element={<CompareTools />} />
      <Route path="/guides/fill-out-workday-applications-faster" element={<WorkdayApplications />} />
      <Route path="/guides/can-ai-apply-to-jobs-for-you" element={<AiApplySafely />} />
      <Route path="/guides/track-job-applications" element={<TrackApplications />} />
      <Route path="/testers" element={<Testers />} />
      <Route path="*" element={<PageNotFound />} />
    </Routes>
  );
}
