import { useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "../components/Navbar";
import ThemeContext from "../context/Themecontext";
import About from "../pages/About";
import Contact from "../pages/Contact";
import Home from "../pages/Home";

function App() {
  const [theme, setTheme] = useState("light");
  const [userName , setUserName] = useState(null);
  const [loginStatus, setLoginStatus] = useState(false);

  const handleLoginToggle = () => {
    if (!loginStatus) {
      const name = prompt("Please enter your name:");
      setUserName(name || "Guest");
      setLoginStatus(true);
    } else {
      setUserName(null);
      setLoginStatus(false);
    }
  };

  const toggleTheme = () => {
    setTheme((prevTheme) => (prevTheme === "light" ? "dark" : "light"));
  };

  const themeColor = {
    backgroundColor: theme === "light" ? "#fff" : "#333",
    color: theme === "light" ? "#000" : "#fff",
    height: "100vh",
    margin: 0,
    padding: "20px",
    transition: "background-color 0.3s, color 0.3s ease-in-out",
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme , userName, setUserName, loginStatus, setLoginStatus:handleLoginToggle }}>
      <div style={themeColor}>
        <BrowserRouter>
          <Navbar />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </BrowserRouter>
      </div>
    </ThemeContext.Provider>
  );
}
export default App;