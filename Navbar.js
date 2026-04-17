import { Link } from "react-router-dom";

function Navbar() {

  const logout = () => {

    localStorage.removeItem("token");

    window.location = "/";
  };

  return (

    <nav>

      <h2>CosmoHub</h2>

      <Link to="/dashboard">Dashboard</Link>
      <Link to="/projects">Projects</Link>
      <Link to="/satellites">Satellites</Link>
      <Link to="/experiments">Experiments</Link>
      <Link to="/observations">Observations</Link>

      <button onClick={logout}>Logout</button>

    </nav>

  );
}

export default Navbar;