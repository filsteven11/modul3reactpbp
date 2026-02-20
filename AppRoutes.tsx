import { Routes, Route } from "react-router-dom";
import LoginPage from "../pages/LoginPage";
import MenuPage from "../MenuPage";
import Postlist from "../Postlist";
import AddEditPage from "../pages/AddEditPage";
import LearningHooks from "../learninghooks";

const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<MenuPage />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/menu" element={<MenuPage />} />
      <Route path="/posts" element={<Postlist />} />
      <Route path="/add" element={<AddEditPage />} />
       <Route path="/learning" element={<LearningHooks />} />
    </Routes>
  );
};

export default AppRoutes;
