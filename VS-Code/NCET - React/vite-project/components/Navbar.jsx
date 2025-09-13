import { NavLink } from 'react-router-dom';
import ThemeContext from '../context/Themecontext';
import { useContext } from 'react';
function Navbar() {
  const { theme, toggleTheme , userName, setUserName, loginStatus, setLoginStatus } = useContext(ThemeContext);
  return (
    <nav style={{ 
      backgroundColor: theme === 'light' ? '#f0f0f0' : '#444',
      color: theme === 'light' ? '#000' : '#fff',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-around',
      boxShadow: '0 2px 4px rgba(0, 0, 0, 0.1)',
      transition: 'background-color 0.3s, color 0.3s ease-in-out',
      borderRadius: '10px',
      width: '100%',
    }}>
      <h2>🚀Welcome {userName}</h2>
      <NavLink
        to="/"
        style={({ isActive }) => ({
          fontWeight: isActive ? 'bold' : 'normal',
          color: isActive ? '#4CAF50' : theme === 'light' ? '#000' : '#fff',
          backgroundColor: isActive ? '#FAFAFA' : 'transparent',
          padding: isActive ? '0.5rem 1rem' : '0.5rem',
          borderRadius: isActive ? '5px' : '0',
          marginRight: '1rem',
          textDecoration: 'none',
        })}
      >
        Home
      </NavLink>
      <NavLink
        to="/about"
        style={({ isActive }) => ({
          fontWeight: isActive ? 'bold' : 'normal',
          color: isActive ? '#4CAF50' : theme === 'light' ? '#000' : '#fff',
          backgroundColor: isActive ? '#FAFAFA' : 'transparent',
          padding: isActive ? '0.5rem 1rem' : '0.5rem',
          borderRadius: isActive ? '5px' : '0',
          marginRight: '1rem',
          textDecoration: 'none',
        })}
      >
        About
      </NavLink>
      <NavLink
        to="/contact"
        style={({ isActive }) => ({
          fontWeight: isActive ? 'bold' : 'normal',
          color: isActive ? '#4CAF50' : theme === 'light' ? '#000' : '#fff',
          backgroundColor: isActive ? '#FAFAFA' : 'transparent',
          padding: isActive ? '0.5rem 1rem' : '0.5rem',
          borderRadius: isActive ? '5px' : '0',
          marginRight: '1rem',
          textDecoration: 'none',
        })}
      >
        Contact
      </NavLink>
      <button onClick={toggleTheme} style={{
        padding: '10px',
        backgroundColor: theme === "light" ? "#555" : "#4CAF50",
        color: "#fff", border: "none",
        borderRadius: "5px",
        cursor: "pointer",
        transition: "background-color 0.3s, color 0.3s ease-in-out"
      }}>
        {theme === "light" ? "🌙Dark Mode" : "☀️Light Mode"}
      </button>
      <button onClick={setLoginStatus} style={{
        padding: '10px',
        backgroundColor: loginStatus === false ? "green" : "red",
        color: "#fff", border: "none",
        borderRadius: "5px",
        cursor: "pointer",
        transition: "background-color 0.3s, color 0.3s ease-in-out"
      }}>
        {loginStatus === false ? "Login" : "Logout"}
      </button>
    </nav>
  );
}

export default Navbar;
