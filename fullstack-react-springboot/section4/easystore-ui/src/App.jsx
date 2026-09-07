import Header from "./components/Header.jsx";
// import {Header1} from  "./components/Header.jsx";
// import ClassHeader from "./components/ClassHeader.jsx";
import Footer from "./components/footer/Footer.jsx";
import Home from "./components/Home.jsx";
import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import "./custom.scss";

function App() {
  return (
    // <React.Fragment>
    <>
      <Header />   
      <Home />
      <Footer />
    </>
    // </React.Fragment>
  );
}

export default App;
