import { useNavigate } from "react-router-dom";

export default function MenuPage() {
  const navigate = useNavigate();

  return (
    <div style={{ padding: 20 }}>
      <h2>Pilih Menu</h2>

      <button onClick={() => navigate("/posts")}>
        Buka Post List
      </button>

      <br /><br />

      <button onClick={() => navigate("/learning")}>
        Buka Learning Hooks
      </button>
    </div>
  );
}
