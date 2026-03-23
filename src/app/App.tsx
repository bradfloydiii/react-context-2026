import "./App.css";
import { NavLink, Navigate, Route, Routes } from "react-router-dom";
import AboutUsPage from "../features/aboutUs/AboutUsPage.tsx";
import UsersPage from "../features/users/UsersPage.tsx";

function App() {
  return (
    <div className="app-shell">
      <header className="app-header">
        <nav className="app-nav" aria-label="Main navigation">
          <NavLink
            to="/aboutus"
            className={({ isActive }) =>
              isActive ? "app-nav__link app-nav__link--active" : "app-nav__link"
            }
          >
            About Us
          </NavLink>
          <NavLink
            to="/users"
            className={({ isActive }) =>
              isActive ? "app-nav__link app-nav__link--active" : "app-nav__link"
            }
          >
            Users
          </NavLink>
        </nav>
      </header>

      <main className="app-content">
        <Routes>
          <Route path="/" element={<Navigate to="/aboutus" replace />} />
          <Route path="/aboutus" element={<AboutUsPage />} />
          <Route path="/users" element={<UsersPage />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;
