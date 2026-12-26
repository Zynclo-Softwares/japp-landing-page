import { Route, Routes } from 'react-router-dom';
import PageNotFound from './lib/PageNotFound';
import Landing from './pages/Landing.jsx';

// The router comes from main.jsx in the browser and entry-server.jsx at build time.
export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Landing />} />
      <Route path="/index.html" element={<Landing />} />
      <Route path="*" element={<PageNotFound />} />
    </Routes>
  );
}
