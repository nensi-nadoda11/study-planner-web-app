import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import load from "../Assets/loading.png";
import "../Styles/Loading.css";
import { HashLoader } from "react-spinners";
/*import {
  Circles,
  RotatingSquare,
  Triangle,
  RevolvingDot,
  RotatingLines,
  RotatingTriangles,
  BallTriangle,
  CirclesWithBar,
  Blocks,
  Bars,
  FallingLines,
} from "react-loader-spinner";*/

const Loading = () => {
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
      navigate("/register");
    }, 6000);

    return () => clearTimeout(timer);
  }, [navigate]);

  if (!loading) {
    return null;
  }
  return (
    <div className="loading">
      <img src={load} alt="loading..." className="loading-logo" />
      <HashLoader color="#306ea4" loading={true} size={50} />
      {/*<Blocks
        height="50"
        width="50"
        color="#306ea4"
        ariaLabel="circles-loading"
        wrapperStyle={{}}
        wrapperClass=""
        visible={true}
      />*/}
    </div>
  );
};

export default Loading;
