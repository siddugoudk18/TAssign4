import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import HomePage from "./pages/HomePage";
import UsersPage from "./pages/UsersPage";
import PostsPage from "./pages/PostsPage";

function App() {
  return (
    <BrowserRouter>
      <nav
        style={{
          display: "flex",
          justifyContent: "center",
          gap: "30px",
          margin: "20px 0",
          fontSize: "18px",
        }}
      >
        <Link to="/" style={{ textDecoration: "none", color: "purple" }}>
          Home
        </Link>
        <Link to="/users" style={{ textDecoration: "none", color: "purple" }}>
          Users
        </Link>
        <Link to="/posts" style={{ textDecoration: "none", color: "purple" }}>
          Posts
        </Link>
      </nav>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/users" element={<UsersPage />} />
        <Route path="/posts" element={<PostsPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;

