// src/App.jsx
import { useState } from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";

// Mock farmer data
const farmer = {
  name: "Ramesh Kumar",
  location: "Kanpur, UP",
  crops: ["Wheat", "Banana"],
  score: 350,
  streak: 7,
};

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-green-50 text-gray-800">
        {/* Header */}
        <header className="p-4 bg-green-700 text-white flex justify-between items-center">
          <h1 className="text-xl font-bold">🌱 AgriQuest</h1>
          <nav className="space-x-4">
            <Link to="/" className="hover:underline">Home</Link>
            <Link to="/missions" className="hover:underline">Missions</Link>
            <Link to="/dashboard" className="hover:underline">Dashboard</Link>
            <Link to="/leaderboard" className="hover:underline">Leaderboard</Link>
            <Link to="/community" className="hover:underline">Community</Link>
            <Link to="/profile" className="hover:underline">Profile</Link>
          </nav>
        </header>

        {/* Main Content */}
        <main className="p-6">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/missions" element={<Missions />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/leaderboard" element={<Leaderboard />} />
            <Route path="/community" element={<Community />} />
            <Route path="/profile" element={<Profile />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

function Home() {
  return (
    <section className="text-center py-12">
      <h2 className="text-3xl font-bold mb-4">Gamify Your Farming Journey</h2>
      <p className="mb-6 max-w-xl mx-auto">
        Learn sustainable practices through interactive missions, earn rewards, and connect with your farming community.
      </p>
      <Link to="/missions" className="bg-green-600 text-white px-6 py-2 rounded-lg shadow hover:bg-green-700">
        Start Missions
      </Link>
    </section>
  );
}

function Missions() {
  const [completed, setCompleted] = useState({});

  const tasks = [
    { id: 1, title: "Mulching Banana Fields", reward: "50 XP", progress: 60 },
    { id: 2, title: "Switch to Bio-Pesticides", reward: "100 XP", progress: 20 },
    { id: 3, title: "Alternate Wetting in Paddy", reward: "80 XP", progress: 100 },
  ];

  return (
    <section>
      <h2 className="text-2xl font-bold mb-4">🎯 Active Missions</h2>
      <ul className="space-y-4">
        {tasks.map(task => (
          <li key={task.id} className="p-4 bg-white rounded-xl shadow">
            <div className="flex justify-between items-center mb-2">
              <span>{task.title}</span>
              <span className="text-green-600 font-semibold">{task.reward}</span>
            </div>
            {/* Progress Bar */}
            <div className="w-full bg-gray-200 rounded-full h-2 mb-2">
              <div className="bg-green-600 h-2 rounded-full" style={{ width: `${task.progress}%` }}></div>
            </div>
            {/* Claim Button */}
            {task.progress === 100 && !completed[task.id] && (
              <button
                onClick={() => setCompleted({ ...completed, [task.id]: true })}
                className="mt-2 bg-green-600 text-white px-4 py-1 rounded-lg hover:bg-green-700"
              >
                Claim Reward
              </button>
            )}
            {completed[task.id] && <span className="text-sm text-green-700">✅ Reward Claimed</span>}
          </li>
        ))}
      </ul>
    </section>
  );
}

function Dashboard() {
  return (
    <section>
      <h2 className="text-2xl font-bold mb-4">📊 Your Progress</h2>
      <div className="bg-white p-6 rounded-xl shadow mb-6">
        <p>Sustainability Score: <span className="font-bold text-green-600">{farmer.score}</span></p>
        <p>Level: <span className="font-bold">Soil Guardian 🌍</span></p>
        <p>Streak: <span className="font-bold text-green-600">{farmer.streak} days 🔥</span></p>
      </div>
      {/* XP Progress */}
      <div className="bg-gray-200 rounded-full h-3 mb-6">
        <div className="bg-green-600 h-3 rounded-full" style={{ width: "70%" }}></div>
      </div>
      <div className="grid grid-cols-3 gap-4">
        <div className="bg-green-100 p-4 rounded-xl text-center">🌱 Soil Saver</div>
        <div className="bg-green-100 p-4 rounded-xl text-center">💧 Water Warrior</div>
        <div className="bg-green-100 p-4 rounded-xl text-center">🌾 Crop Protector</div>
      </div>
    </section>
  );
}

function Leaderboard() {
  const farmers = [
    { name: "Ramesh", score: 500 },
    { name: "Sita", score: 450 },
    { name: "Arjun", score: 400 },
  ];

  return (
    <section>
      <h2 className="text-2xl font-bold mb-4">🏆 Leaderboard</h2>
      <ul className="space-y-4">
        {farmers.map((f, i) => (
          <li key={i} className="p-4 bg-white rounded-xl shadow flex justify-between">
            <span>{i + 1}. {f.name}</span>
            <span className="text-green-600 font-semibold">{f.score} pts</span>
          </li>
        ))}
      </ul>
    </section>
  );
}

function Community() {
  const posts = [
    { farmer: "Sita", message: "Tried mulching today 🌱 soil looks better already!", time: "2h ago" },
    { farmer: "Arjun", message: "Saved 100L water using alternate irrigation 💧", time: "1d ago" },
  ];
  return (
    <section>
      <h2 className="text-2xl font-bold mb-4">👨‍🌾 Community Feed</h2>
      <ul className="space-y-4">
        {posts.map((p, i) => (
          <li key={i} className="p-4 bg-white rounded-xl shadow">
            <p className="font-bold">{p.farmer}</p>
            <p>{p.message}</p>
            <p className="text-sm text-gray-500">{p.time}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}

function Profile() {
  return (
    <section>
      <h2 className="text-2xl font-bold mb-4">👤 Farmer Profile</h2>
      <div className="bg-white p-6 rounded-xl shadow">
        <p><strong>Name:</strong> {farmer.name}</p>
        <p><strong>Location:</strong> {farmer.location}</p>
        <p><strong>Crops:</strong> {farmer.crops.join(", ")}</p>
        <p><strong>Achievements:</strong> Soil Saver, Water Warrior</p>
      </div>
    </section>
  );
}

export default App;
