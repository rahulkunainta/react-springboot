import Header from "./components/Header.jsx";
// import {Header1} from  "./components/Header.jsx";
// import ClassHeader from "./components/ClassHeader.jsx";
import Footer from "./components/footer/Footer.jsx";
import React from "react";
import { Outlet } from "react-router-dom";
import { useNavigation } from "react-router-dom";

function App() {
  const navigation = useNavigation();

  return (
    // <React.Fragment>
    <>
      <Header />
      {navigation.state === "loading" ? (
        <div className="flex justify-center items-center min-h-[760px]">
          <span className="text-2xl font-semibold text-primary dark:light">
            Loading...
          </span>
        </div>
      ) : (
        <Outlet />
      )}

      <Footer />
    </>
    // </React.Fragment>
  );
}

export default App;
