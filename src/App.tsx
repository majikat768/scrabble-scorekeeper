import { Route, Routes } from "react-router";
import Home from "./Home/Home";
import Game from "./Game/Game";

function App() {
  return (
    <>
      <section id="center">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/game/:id" element={<Game/>} />
        </Routes>
      </section>
    </>
  );
}

export default App;
