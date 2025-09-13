import { useContext } from 'react'
import Themecontext from '../context/Themecontext';

function Dashboard() {
    const { theme, toggleTheme } = useContext(Themecontext);
    return (
        <div>
            <h1>Dashboard : {theme}</h1>
            <button onClick={toggleTheme} style={{ 
                padding: '10px',
                backgroundColor: theme === "light" ? "#555" : "#4CAF50",
                color: "#fff", border: "none",
                borderRadius: "5px",
                cursor: "pointer" ,
                transition: "background-color 0.3s, color 0.3s ease-in-out"
                }}>
                {theme === "light" ? "🌙Dark Mode" : "☀️Light Mode"}
            </button>
        </div>
    )
}

export default Dashboard
