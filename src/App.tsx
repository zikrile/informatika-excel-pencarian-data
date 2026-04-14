import { useState } from "react";
import Layout from "./components/Layout";
import Home from "./pages/Home";
import Sumifs from "./pages/Sumifs";
import Countifs from "./pages/Countifs";
import Pivot1D from "./pages/Pivot1D";
import Pivot2D from "./pages/Pivot2D";
import Vlookup from "./pages/Vlookup";
import Hlookup from "./pages/Hlookup";

export default function App() {
  const [currentPage, setCurrentPage] = useState("home");

  const renderPage = () => {
    switch (currentPage) {
      case "home":
        return <Home navigate={setCurrentPage} />;
      case "sumifs":
        return <Sumifs />;
      case "countifs":
        return <Countifs />;
      case "pivot1d":
        return <Pivot1D />;
      case "pivot2d":
        return <Pivot2D />;
      case "vlookup":
        return <Vlookup />;
      case "hlookup":
        return <Hlookup />;
      default:
        return <Home navigate={setCurrentPage} />;
    }
  };

  return (
    <Layout currentPage={currentPage} navigate={setCurrentPage}>
      {renderPage()}
    </Layout>
  );
}
