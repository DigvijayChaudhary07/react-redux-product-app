import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchProducts } from "./productSlice";
import { useNavigate } from "react-router-dom";

export default function ProductList() {
  const dispatch = useDispatch();
  const { list } = useSelector((state) => state.products);
  const navigate = useNavigate();

  useEffect(() => {
    dispatch(fetchProducts());
  }, []);

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <div className="max-w-5xl mx-auto bg-white p-6 rounded shadow">

        <div className="flex justify-between mb-4">
          <h2 className="text-xl font-bold">Products</h2>
          <button
            onClick={() => navigate("/crud")}
            className="bg-green-500 text-white px-4 py-2 rounded"
          >
            CRUD Page
          </button>
        </div>

        <table className="w-full border">
          <thead>
            <tr className="bg-gray-200">
              <th className="p-2">Title</th>
              <th className="p-2">Price</th>
            </tr>
          </thead>

          <tbody>
            {list.map((p) => (
              <tr key={p.id}>
                <td className="p-2">{p.title}</td>
                <td className="p-2">${p.price}</td>
              </tr>
            ))}
          </tbody>
        </table>

      </div>
    </div>
  );
}