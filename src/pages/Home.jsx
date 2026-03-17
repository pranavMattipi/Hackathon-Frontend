import { useNavigate } from "react-router-dom";

export default function Home() {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col items-center justify-center h-[80vh]">
      <h1 className="text-4xl font-bold mb-6">
        Disease Surveillance Dashboard
      </h1>

      <button
        className="bg-blue-600 text-white px-6 py-3 rounded-lg"
        onClick={() => navigate("/dashboard")}
      >
        Open Dashboard
      </button>
    </div>
  );
}