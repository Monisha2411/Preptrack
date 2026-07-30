import { useEffect, useState } from "react";
import api from "../services/api";

function DsaTracker() {
  const [formData, setFormData] = useState({
    title: "",
    platform: "",
    difficulty: "",
    topic: "",
  });

  const [problems, setProblems] = useState<any[]>([]);
  const [editingId, setEditingId] = useState("");

  const handleChange = (e: any) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const fetchProblems = async () => {
    const res = await api.get("/dsa");
    setProblems(res.data);
  };

  useEffect(() => {
    fetchProblems();
  }, []);

  const handleSubmit = async (e: any) => {
    e.preventDefault();

    if (editingId) {
      await api.put(`/dsa/${editingId}`, formData);
      alert("Problem Updated Successfully!");
      setEditingId("");
    } else {
      await api.post("/dsa", formData);
      alert("Problem Added Successfully!");
    }

    setFormData({
      title: "",
      platform: "",
      difficulty: "",
      topic: "",
    });

    fetchProblems();
  };

  return (
    <div className="max-w-5xl mx-auto p-8">

      <h1 className="text-4xl font-bold text-center mb-8 text-blue-700">
        DSA Tracker
      </h1>

      <form
        onSubmit={handleSubmit}
        className="bg-white shadow-lg rounded-xl p-6 space-y-4"
      >

        <input
          type="text"
          name="title"
          placeholder="Problem Title"
          value={formData.title}
          onChange={handleChange}
          className="border rounded-lg p-3 w-full"
        />

        <select
          name="platform"
          value={formData.platform}
          onChange={handleChange}
          className="border rounded-lg p-3 w-full"
        >
          <option value="">Select Platform</option>
          <option>LeetCode</option>
          <option>CodeChef</option>
          <option>Codeforces</option>
          <option>HackerRank</option>
          <option>GeeksforGeeks</option>
        </select>

        <select
          name="difficulty"
          value={formData.difficulty}
          onChange={handleChange}
          className="border rounded-lg p-3 w-full"
        >
          <option value="">Select Difficulty</option>
          <option>Easy</option>
          <option>Medium</option>
          <option>Hard</option>
        </select>

        <select
          name="topic"
          value={formData.topic}
          onChange={handleChange}
          className="border rounded-lg p-3 w-full"
        >
          <option value="">Select Topic</option>
          <option>Arrays</option>
          <option>Strings</option>
          <option>Linked List</option>
          <option>Stack</option>
          <option>Queue</option>
          <option>Trees</option>
          <option>Graphs</option>
          <option>Binary Search</option>
          <option>Dynamic Programming</option>
          <option>Greedy</option>
        </select>

        <button
          className="bg-blue-600 hover:bg-blue-700 text-white w-full py-3 rounded-lg font-semibold"
        >
          {editingId ? "Update Problem" : "Add Problem"}
        </button>

      </form>

      <div className="grid md:grid-cols-2 gap-6 mt-8">

        {problems.map((problem: any) => (

          <div
            key={problem.id}
            className="bg-white shadow-lg rounded-xl p-5"
          >

            <h2 className="text-xl font-bold mb-3">
              {problem.title}
            </h2>

            <p>
              <strong>Platform:</strong> {problem.platform}
            </p>

            <p>
              <strong>Topic:</strong> {problem.topic}
            </p>

            <p className="mt-2">
              <span
                className={`px-3 py-1 rounded-full text-white text-sm ${
                  problem.difficulty === "Easy"
                    ? "bg-green-500"
                    : problem.difficulty === "Medium"
                    ? "bg-yellow-500"
                    : "bg-red-500"
                }`}
              >
                {problem.difficulty}
              </span>
            </p>

            <div className="flex gap-3 mt-5">

              <button
                onClick={() => {
                  setEditingId(problem.id);

                  setFormData({
                    title: problem.title,
                    platform: problem.platform,
                    difficulty: problem.difficulty,
                    topic: problem.topic,
                  });
                }}
                className="bg-yellow-500 hover:bg-yellow-600 text-white px-4 py-2 rounded-lg"
              >
                Edit
              </button>

              <button
                onClick={async () => {
                  await api.delete(`/dsa/${problem.id}`);
                  fetchProblems();
                }}
                className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg"
              >
                Delete
              </button>

            </div>

          </div>

        ))}

      </div>

    </div>
  );
}

export default DsaTracker;