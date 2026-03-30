import { Routes, Route } from "react-router-dom";
import Login from "./features/auth/Login";
import ProductList from "./features/products/ProductList";
import CrudPage from "./features/crud/CrudPage";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Login />} />
      <Route path="/products" element={<ProductList />} />
      <Route path="/crud" element={<CrudPage />} />
    </Routes>
  );
}

export default App;