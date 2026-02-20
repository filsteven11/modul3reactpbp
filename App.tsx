import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";
import LoginPage from "./pages/LoginPage";
import MenuPage from "./MenuPage";
import Postlist from "./Postlist";
import Learninghooks from "./learninghooks";

function App() {
  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<LoginPage />} />
          <Route path="/menu" element={<MenuPage />} />
          <Route path="/posts" element={<Postlist />} />
          <Route path="/learning" element={<Learninghooks />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}

export default App;
