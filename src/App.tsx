import  { useEffect, useRef, useState  } from "react";
import "./App.css"

function App() {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const keysPressed = useRef<{ [key: string]: boolean }>({});

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      keysPressed.current[e.key] = true;
    };

    const handleKeyUp = (e: KeyboardEvent) => {
      keysPressed.current[e.key] = false;
    };

    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("keyup", handleKeyUp);

    const interval = setInterval(() => {
      setPosition((prev) => {
        let newX = prev.x;
        let newY = prev.y;

        if (keysPressed.current["ArrowUp"] || keysPressed.current["w"]) {
          newY -= 5;
        }
        if (keysPressed.current["ArrowDown"] || keysPressed.current["s"]) {
          newY += 5;
        }
        if (keysPressed.current["ArrowLeft"] || keysPressed.current["a"]) {
          newX -= 5;
        }
        if (keysPressed.current["ArrowRight"] || keysPressed.current["d"]) {
          newX += 5;
        }

        return { x: newX, y: newY };
      });
    }, 30); // runs ~33 times per second

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("keyup", handleKeyUp);
      clearInterval(interval);
    };
  }, []);

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      {/* Rectangle */}
      <div
        style={{
          position: "relative",
          width: "100px",
          height: "100px",
          backgroundColor: "blue",
          transform: `translate(${position.x}px, ${position.y}px)`,
        }}
      ></div>

      <p style={{ marginTop: "20px" }}>
        Use Arrow Keys or WASD to move (hold for continuous movement)
      </p>
    </div>
  );
}

export default App;