import "./App.css";
import "./Components/Loading";
import Loading from "./Components/Loading";
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import Register from "./Components/Register";
import OtpVerify from "./Components/OtpVerify";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Loading />} />
        <Route path="/register" element={<Register />} />
        <Route path="/otp-verify" element={<OtpVerify />} />
      </Routes>
    </Router>
  );
}

export default App;
