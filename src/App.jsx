import { Link, Route, Routes } from "react-router-dom";
import "./App.css";
import Login from "./pages/login.jsx";
import Register from "./pages/register.jsx";
import Dashboard from "./pages/dashboard.jsx";

function App() {
  return (
    <div className="flex flex-col  justify-center min-h-screen bg-gray-900 text-white">
      <Routes>
        <Route
          path="/"
          element={
            <div className="text-center">
              <h1 className="text-4xl font-bold mb-4">Welcome to the App</h1>
              <p className="mb-8">Please log in or register to continue.</p>
              <Link
                to="/login"
                className="rounded-md bg-indigo-500 px-3.5 py-2.5 text-sm font-semibold text-white shadow-xs hover:bg-indigo-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500"
              >
                Get started
              </Link>
            </div>
          }
        />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/dashboard" element={<Dashboard  />} />
      </Routes>
    </div>
  );
}

export default App;
