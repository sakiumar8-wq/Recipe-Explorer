import { Routes, Route } from "react-router-dom";
import "./App.css";
import Navbar from "./components/Navbar";
import Home from "./Pages/Home";
import Explore from "./Pages/Explore";
import Favourites from "./Pages/Favourites";
import Footer from "./components/Footer";
import RecipeDetails from "./components/RecipeDetails";

function App() {
  return (
    <section className="bg-main-background  ">
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/explore" element={<Explore />} />
        <Route path="/favourites" element={<Favourites />} />
        <Route path="/recipes/:id" element={<RecipeDetails />} />
      </Routes>
      <Footer />
    </section>
  );
}

export default App;
