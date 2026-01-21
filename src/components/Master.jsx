import { Link, useLocation } from "react-router-dom";
import { useState } from "react";
import "../components/styles.css";


function Master() {
  const location = useLocation();

  // 1) State variable with default value
  const [message, setMessage] = useState("saj");

  return (
    <>
      <div className="head">
        {/* 6) Pass typed message using state */}
        <Link to="/" state={{ course: message }}>Main</Link>
        <Link to="/home" state={{ course: message }}>Home</Link>
        <Link to="/about" state={{ course: message }}>About</Link>
        <Link to="/contact" state={{ course: message }}>Contact</Link>

        <h1>This is the main page u know!!!!</h1>

        {/* 5) Textbox */}
        <input
          type="text"
          placeholder="Enter Message"
          style={{
            width: 400,
            height: 100,
            padding: 10,
            color: "blue",
            backgroundColor: "yellow",
            fontSize: 20,
          }}
          value={message}
          onChange={(e) => {
                    setMessage(e.target.value);
                    localStorage.setItem("msg", e.target.value);
                    localStorage.setItem("msg1", e.target.value);
                }}
        />
      </div>

      {/* Display received value */}
      <p>I'm belongs to --- {location.state?.course}</p>
    </>
  );
}

export default Master;