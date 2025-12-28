import React, { useEffect, useState } from "react";

function Header() {
  const [task, setTask] = useState("");
  const [disc, setDisc] = useState("");

  // Load from localStorage only once (prevents wiping on refresh)
  const [tadi, setTadi] = useState(() => {
    const saved = localStorage.getItem("todos");
    return saved ? JSON.parse(saved) : [];
  });

  // Save todos whenever they change
  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(tadi));
  }, [tadi]);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!task.trim()) {
      alert("Title is required");
      return;
    }

    if (!disc.trim()) {
      alert("Description is required");
      return;
    }

    setTadi((prev) => [...prev, { task, disc }]);
    setTask("");
    setDisc("");
  };

  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 flex items-center justify-center px-6 py-10">
      <div className="w-full max-w-6xl grid grid-cols-1 md:grid-cols-2 gap-10">

        {/* FORM */}
        <div className="backdrop-blur-xl bg-white/20 border border-white/30 rounded-2xl shadow-2xl p-8 hover:shadow-3xl transition-all duration-300">
          <h2 className="text-white text-3xl font-bold mb-6">
            Add New Task
          </h2>

          <form onSubmit={handleSubmit} className="space-y-4">
            <input
              type="text"
              value={task}
              onChange={(e) => setTask(e.target.value)}
              placeholder="Enter your task"
              className="w-full px-5 py-3 rounded-xl bg-white/80 border border-white/50 outline-none focus:ring-4 focus:ring-purple-300"
            />

            <textarea
              value={disc}
              onChange={(e) => setDisc(e.target.value)}
              placeholder="Detail description of task"
              rows="5"
              className="w-full px-5 py-3 rounded-xl bg-white/80 border border-white/50 outline-none focus:ring-4 focus:ring-pink-300"
            />

            <button className="w-full py-3 rounded-xl bg-black text-white font-semibold hover:scale-105 active:scale-95 transition-all">
              Submit
            </button>
          </form>
        </div>

        {/* TASK LIST */}
        <div className="overflow-y-auto max-h-[70vh] space-y-6">
          {tadi.map((item, index) => (
            <div
              key={index}
              className="bg-white/25 backdrop-blur-md border border-white/30 rounded-xl p-6 text-white shadow-xl hover:scale-[1.02] hover:shadow-2xl transition-all"
            >
              <h1 className="text-3xl font-bold mb-2">{item.task}</h1>
              <p className="text-lg opacity-90">{item.disc}</p>
            </div>
          ))}

          {tadi.length === 0 && (
            <p className="text-white/80 text-lg">
              No tasks yet — add one ✨
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

export default Header;
