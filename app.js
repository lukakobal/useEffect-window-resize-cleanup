import { useState, useEffect } from "react";
import "./styles.css";

export default function App() {
  const [width, setWidth] = useState(window.innerWidth);

  useEffect(() => {
    function handleResize() {
      setWidth(window.innerWidth);
    }

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return (
    <div className="container">
      <h1>React 82 – useEffect & resize</h1>
      <p>Širina okna:</p>
      <strong>{width}px</strong>
    </div>
  );
}
