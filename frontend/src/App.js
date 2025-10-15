import "./App.css";
import "./Components/Loading";
import Loading from "./Components/Loading";
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Loading />} />
      </Routes>
    </Router>
  );
}

export default App;
