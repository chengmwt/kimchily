import "./App.css";
import Nav from "./components/Nav";
import Home from "./components/Home";
import KimchiMenu from "./components/KimchiMenu";
import FoodMenu from "./components/FoodMenu"
import Order from "./components/Order";
import About from "./components/About";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import Snowfall from "react-snowfall";

function App() {
  return (
    <>
      <Snowfall
        style={{
          position: 'fixed',
          width: '100vw',
          height: '100vh',
          zIndex: 9999,
          pointerEvents: 'none', // Ensures users can still click buttons/links underneath
        }}
        snowflakeCount={150}
      />

      <Nav />
      <Home />
      <About />
      <KimchiMenu />
      <FoodMenu />
      <Order />
      <Contact />
      <Footer />
    </>
  );
}

export default App;
