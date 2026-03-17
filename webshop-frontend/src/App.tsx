import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Products from "./pages/Product";
import ProductDetail from "./pages/ProductDetail";
import Users from "./pages/Users";
import ManageProducts from "./pages/ManageProducts";
import Navbar from "./components/Navbar";

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Products />} />
        <Route path="/login" element={<Login />} />
        <Route path="/product/:id" element={<ProductDetail />} />
        <Route path="/users" element={<Users />} />
        <Route path="/products/manage" element={<ManageProducts />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;