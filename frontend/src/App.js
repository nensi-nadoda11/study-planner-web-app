import "./App.css";
import "./Components/Loading";
import Loading from "./Components/Loading";
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import Register from "./Components/Register";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Loading />} />
        <Route path="/register" element={<Register />} />
      </Routes>
    </Router>
  );
}

export default App;
