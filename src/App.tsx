import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import NetflixTitle from "./NetflixTitle";
import Browse from "./browse/browse";
import Layout from "./Layout";
import ProfilePage from "./profilePage/ProfilePage";
import WorkPermit from "./pages/WorkPermit";
import WorkExperience from "./pages/WorkExperience";
import Recommendations from "./pages/Recommendations";
import Skills from "./pages/Skills";
import Projects from "./pages/Projects";
import ContactMe from "./pages/ContactMe";
import Music from "./pages/Music";
import Reading from "./pages/Reading";
import Blogs from "./pages/Blogs";
import Certifications from "./pages/Certifications";
import PlacesVisited from "./pages/PlacesVisited";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Netflix Intro */}
        <Route path="/" element={<NetflixTitle />} />

        {/* Profile Selection */}
        <Route path="/browse" element={<Browse />} />

        {/* Profile Landing Page */}
        <Route
          path="/profile/:profileName"
          element={
            <Layout>
              <ProfilePage />
            </Layout>
          }
        />

        {/* All Section Pages with Layout */}
        <Route
          path="/work-permit"
          element={
            <Layout>
              <WorkPermit />
            </Layout>
          }
        />
        <Route
          path="/work-experience"
          element={
            <Layout>
              <WorkExperience />
            </Layout>
          }
        />
        <Route
          path="/recommendations"
          element={
            <Layout>
              <Recommendations />
            </Layout>
          }
        />
        <Route
          path="/skills"
          element={
            <Layout>
              <Skills />
            </Layout>
          }
        />
        <Route
          path="/projects"
          element={
            <Layout>
              <Projects />
            </Layout>
          }
        />
        <Route
          path="/contact-me"
          element={
            <Layout>
              <ContactMe />
            </Layout>
          }
        />
        <Route
          path="/music"
          element={
            <Layout>
              <Music />
            </Layout>
          }
        />
        <Route
          path="/reading"
          element={
            <Layout>
              <Reading />
            </Layout>
          }
        />
        <Route
          path="/blogs"
          element={
            <Layout>
              <Blogs />
            </Layout>
          }
        />
        <Route
          path="/certifications"
          element={
            <Layout>
              <Certifications />
            </Layout>
          }
        />
        <Route
          path="/places-visited"
          element={
            <Layout>
              <PlacesVisited />
            </Layout>
          }
        />

        {/* Catch all - redirect to home */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
