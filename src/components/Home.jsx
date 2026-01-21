import { useLocation } from "react-router-dom";
import { useState, useEffect } from "react";

function Home() {
  const location = useLocation();

    useEffect(() => {
        alert(localStorage.getItem("msg"));      
    }, []);

  return (
    <div className="page">
      <h1>Home Page</h1>
      <p>Course: {location.state?.course}</p>
    </div>
  );
}

export default Home;