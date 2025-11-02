import { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router";
import Sidebar from "./components/Sidebar";
import "./App.css";
import MainContent from "./components/MainContent";
import ProductPage from "./components/ProductPage";
import TopSellers from "./components/TopSellers";
import PopularBlogs from "./components/PopularBlogs";

function App() {
  const [count, setCount] = useState(0);

  return (
    <Router>
      <div className="flex h-screen">
        <Sidebar></Sidebar>
        <div className="rounded w-full flex justify-between flex-wrap">
          <Routes>
            <Route path="/" element={<MainContent></MainContent>}></Route>
            <Route
              path="/product/:id"
              element={<ProductPage></ProductPage>}
            ></Route>
          </Routes>
          <div>
            <TopSellers></TopSellers>
            <PopularBlogs></PopularBlogs>
          </div>
        </div>
      </div>
    </Router>
  );
}

export default App;
