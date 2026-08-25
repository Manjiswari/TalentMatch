import { BrowserRouter, Routes, Route } from "react-router";

import Home from "./pages/Home";
import Resume from "./pages/Resume";
import JobDescriptions from "./pages/JobDescription";
import Screening from "./pages/Screening";

import AppShell from "./components/AppShell";

function App() {
  return (
    <BrowserRouter>
      <AppShell>
        <Routes>
          <Route
            path="/"
            element={<Home />}
          />

          <Route
            path="/resumes"
            element={<Resume />}
          />

          <Route
            path="/job-descriptions"
            element={<JobDescriptions />}
          />

          <Route
            path="/screenings"
            element={<Screening />}
          />
        </Routes>
      </AppShell>
    </BrowserRouter>
  );
}

export default App;