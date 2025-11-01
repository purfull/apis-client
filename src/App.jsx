import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom";
// import NavBar from "./components/NavBar";
import { useEffect, useRef, useState } from "react";
import Dashboard from "./pages/Dashboard";
import APIs from "./pages/APIs";
import Logs from "./pages/Logs";
import Profile from "./pages/Profile";
import Docs from "./pages/Docs";

function App() {
  const navRef = useRef(null);
  const [navHeight, setNavHeight] = useState(0);

  // useEffect(() => {
  //   const navHeight = document.getElementsByClassName("navbar")[0]
  //     console.log(navHeight.offsetHeight);
      
  //     setNavHeight(navHeight.offsetHeight);
  // }, []);
  return (
    <Router>
      {/* <NavBar /> */}
      <div className="" 
      // style={{paddingTop: navHeight}}
      > {/* padding for navbar space */}
        
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/apis" element={<APIs />} />
          <Route path="/logs" element={<Logs />} />
          <Route path="/docs" element={<Docs />} />
          {/* <Route path="/pricing" element={<Pricing />} /> */}
          <Route path="/profile" element={<Profile />} />
          {/* <Route path="/docs" element={<Docs />} />
          <Route path="*" element={<NotFound />} /> */}
          {/* <Route path="/project/:id" element={<Project />} />
          <Route path="*" element={<NotFound />} /> */}
        </Routes>
      </div>
      {/* <Footer /> */}
    </Router>
  );
}

export default App;
