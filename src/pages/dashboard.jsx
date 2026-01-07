import { useLocation } from "react-router-dom";
import { Link } from "react-router-dom";
import { useState, useEffect } from "react";

function Dashboard() {
  const location = useLocation();
  const { email } = location.state || {};
  const [Name, setName] = useState("");

  useEffect(() => {
    fetch("http://localhost:5000/users")
      .then((response) => response.json())
      .then((data) => {
        const user = data.find((user) => user.email === email);
        if (!user) {
          alert("Unauthorized access. Please log in.");
          window.location.href = "/login";
        }
        console.log(user.name);
        setName(user.name);
        
      });
  }, [email]);
  if (!email) {
    return  null
  }

  return (
    <>
      <div className="text-center">
        <h1 className="text-4xl font-bold mb-4">Dashboard</h1>
        <p className="text-lg py-4">Welcome, {Name}!</p>
        <Link
          className="rounded-md bg-indigo-500 px-3.5 py-2.5 text-sm font-semibold text-white shadow-xs hover:bg-indigo-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500"
          to="/"
        >
          logout
        </Link>
      </div>
    </>
  );
}

export default Dashboard;
