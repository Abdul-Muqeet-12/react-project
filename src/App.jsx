import { Route, Routes } from "react-router";
import BookTrip from "./BookTrip";
import Category from "./Category";
import Destination from "./Destination";
import Footer from "./Footer";
import Logos from "./Logos";
import Subscribe from "./Subscribe";
import Testinomial from "./Testinomial";
import Navbar from "./Navbar";
import Header from "./Header";
import Home from "./Home";

function App() {
  return (
    <>
      <Navbar />
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/destination" element={<Destination />} />
        <Route path="/testinomial" element={<Testinomial />} />
        <Route path="/category" element={<Category />} />
        <Route path="/booktrip" element={<BookTrip />} />
        <Route path="/subscribe" element={<Subscribe />} />
      </Routes>

      <Footer />
    </>
  );
}

export default App;
