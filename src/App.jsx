import { useMemo, useState } from "react";

export default function App() {
  const defaultHabits = [
    "Wake Up at 7 AM",
    "Fajr / Sobh Pray",
    "Dhuhr Pray",
    "Asr Pray",
    "Maghrib Pray",
    "Isha Pray",
    "Workout",
    "Work",
    "Reading",
    "Shower",
    "No Social Media",
  ];

  const [loggedIn, setLoggedIn] = useState(false);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const [habits, setHabits] = useState(
    defaultHabits.map((h, i) => ({
      name: h,
      done: i % 2 === 0,
    }))
  );

  const score = useMemo(() => {
    return Math.round(
      (habits.filter((h) => h.done).length / habits.length) * 100
    );
  }, [habits]);

  const toggleHabit = (index) => {
    const updated = [...habits];
    updated[index].done = !updated[index].done;
    setHabits(updated);
  };

  if (!loggedIn) {
    return (
      <div className="min-h-screen bg-black text-white flex items-center justify-center p-8">
        <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-10 w-full max-w-md">
          <h1 className="text-5xl font-black mb-2">
            SIGMA <span className="text-zinc-500">HABITS</span>
          </h1>

          <p className="text-zinc-500 mb-8">
            Personal productivity operating system.
          </p>

          <div className="space-y-4">
            <input
              placeholder="Username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="w-full bg-black border border-zinc-700 rounded-2xl px-5 py-4 outline-none"
            />

            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-black border border-zinc-700 rounded-2xl px-5 py-4 outline-none"
            />

            <button
              onClick={() => {
                if (username && password) {
                  setLoggedIn(true);
                }
              }}
              className="w-full bg-white text-black py-4 rounded-2xl font-black"
            >
              ENTER SYSTEM
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black text-white p-8">
      <div className="flex justify-between items-center mb-10">
        <div>
          <h1 className="text-6xl font-black">Dashboard</h1>
          <p className="text-zinc-500 mt-2">
            Welcome back, {username}
          </p>
        </div>

        <div className="bg-zinc-900 border border-zinc-800 rounded-3xl px-8 py-6">
          <p className="text-zinc-500 text-sm">TODAY SCORE</p>
          <h2 className="text-5xl font-black mt-2">{score}%</h2>
        </div>
      </div>

      <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-8">
        <h2 className="text-3xl font-black mb-8">Daily Habits</h2>

        <div className="space-y-4">
          {habits.map((habit, index) => (
            <div
              key={index}
              className="bg-black border border-zinc-800 rounded-2xl p-5 flex items-center justify-between"
            >
              <div className="flex items-center gap-4">
                <button
                  onClick={() => toggleHabit(index)}
                  className={`w-8 h-8 rounded-xl border-2 ${
                    habit.done
                      ? "bg-white border-white"
                      : "border-zinc-600"
                  }`}
                />

                <h3 className="text-xl font-bold">{habit.name}</h3>
              </div>

              <span className="text-zinc-500 font-bold">
                {habit.done ? "DONE" : "PENDING"}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
