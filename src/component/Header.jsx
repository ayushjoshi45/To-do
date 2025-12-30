import React, { useEffect, useState } from "react";

function Header() {
  const [task, setTask] = useState("");
  const [disc, setDisc] = useState("");

  const [tadi, setTadi] = useState(() => {
    const saved = localStorage.getItem("todos");
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(tadi));
  }, [tadi]);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!task.trim()) return alert("Title is required");
    if (!disc.trim()) return alert("Description is required");

    setTadi((prev) => [
      ...prev,
      {
        task,
        disc,
        createdAt: new Date().toLocaleString(),
      },
    ]);

    setTask("");
    setDisc("");
  };

  return (
    <div className="min-h-screen w-full bg-gradient-to-b from-slate-900 via-indigo-900 to-purple-900 px-6 py-10 flex justify-center">
      <div className="w-full max-w-6xl grid grid-cols-1 md:grid-cols-2 gap-10">

        {/* FORM CARD */}
        <div className="bg-white/10 backdrop-blur-xl border border-white/20 shadow-2xl rounded-3xl p-8">
          <h2 className="text-white text-4xl font-extrabold mb-3">
            Create Task
          </h2>
          <p className="text-white/70 mb-6">
            Add title and description — keep track of what matters ✨
          </p>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="text-white/80 text-sm mb-2 block">
                Task Title
              </label>
              <input
                type="text"
                value={task}
                onChange={(e) => setTask(e.target.value)}
                placeholder="Eg: Complete Assignment..."
                className="w-full px-5 py-3 rounded-xl bg-white/90 border border-white/60 outline-none focus:ring-4 focus:ring-indigo-300"
              />
            </div>

            <div>
              <label className="text-white/80 text-sm mb-2 block">
                Description
              </label>
              <textarea
                value={disc}
                onChange={(e) => setDisc(e.target.value)}
                placeholder="Explain the task in few lines…"
                rows="5"
                className="w-full px-5 py-3 rounded-xl bg-white/90 border border-white/60 outline-none focus:ring-4 focus:ring-purple-300"
              />
            </div>

            <button className="w-full py-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold shadow-lg hover:shadow-xl transition-all active:scale-95">
              Add Task
            </button>
          </form>
        </div>

        {/* TASK LIST */}
        <div className="space-y-5 overflow-y-auto max-h-[75vh] pr-2">
          <h3 className="text-white text-3xl font-bold">Your Tasks</h3>

          {tadi.length === 0 && (
            <div className="bg-white/10 backdrop-blur-lg border border-white/20 rounded-2xl p-6 text-white/80 text-lg">
              No tasks yet — start adding some ✨
            </div>
          )}

          {tadi.map((item, index) => (
            <div
              key={index}
              className="bg-white/15 backdrop-blur-xl border border-white/30 rounded-2xl p-6 shadow-xl hover:scale-[1.01] transition-all"
            >
              <div className="flex justify-between items-start mb-2">
                <h1 className="text-2xl font-bold text-white">
                  {item.task}
                </h1>

                <span className="text-xs text-white/60">
                  {item.createdAt}
                </span>
              </div>

              <p className="text-white/80">{item.disc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Header;
