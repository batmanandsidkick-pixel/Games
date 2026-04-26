import { motion } from "framer-motion";

export default function MinecraftStyleSite() {
  const servers = [
    { name: "Survival Realm", status: "Online", players: "124/500" },
    { name: "Creative City", status: "Online", players: "89/300" },
    { name: "Hardcore Night", status: "Maintenance", players: "--" },
  ];

  const updates = [
    { title: "Nether Expansion", date: "April 20", text: "New biomes, rare ores, and stronger mobs added." },
    { title: "Guild System", date: "April 15", text: "Create guilds and build shared bases with friends." },
  ];

  const storeItems = [
    { name: "VIP Rank", price: "$4.99" },
    { name: "Elite Rank", price: "$9.99" },
    { name: "Legend Rank", price: "$19.99" },
  ];

  return (
    <div className="min-h-screen bg-neutral-950 text-white font-sans overflow-hidden">
      <div className="absolute inset-0 opacity-10 pointer-events-none">
        {[...Array(18)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-10 h-10 bg-green-500"
            style={{
              left: `${(i * 7) % 100}%`,
              top: `${(i * 11) % 100}%`,
            }}
            animate={{ y: [0, -12, 0] }}
            transition={{ duration: 4 + (i % 3), repeat: Infinity }}
          />
        ))}
      </div>

      <header className="relative border-b border-neutral-800 bg-neutral-900/95 p-6">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <div>
            <h1 className="text-4xl font-bold">BlockCraft</h1>
            <p className="text-neutral-400">A premium voxel gaming experience</p>
          </div>
          <button className="px-5 py-2 rounded-2xl bg-green-600 hover:bg-green-500 transition">Download Launcher</button>
        </div>
      </header>

      <section className="max-w-6xl mx-auto px-6 py-20 grid md:grid-cols-2 gap-10">
        <div>
          <p className="uppercase text-green-500 tracking-[0.25em] text-sm mb-3">Build. Survive. Explore.</p>
          <h2 className="text-5xl font-bold mb-6">Your world begins one block at a time.</h2>
          <p className="text-neutral-400 text-lg mb-8">Create worlds, survive dangerous nights, and join a thriving player community.</p>
          <div className="flex gap-4">
            <button className="px-6 py-3 rounded-2xl bg-green-600">Start Game</button>
            <button className="px-6 py-3 rounded-2xl border border-neutral-700">Community Hub</button>
          </div>
        </div>

        <div className="rounded-3xl bg-neutral-900 border border-neutral-800 p-8">
          <h3 className="text-2xl font-semibold mb-6">Live Server Status</h3>
          {servers.map((server) => (
            <div key={server.name} className="flex justify-between border-b border-neutral-800 pb-3 mb-3">
              <div>
                <p className="font-semibold">{server.name}</p>
                <p className="text-sm text-neutral-500">{server.status}</p>
              </div>
              <p className="text-green-400">{server.players}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-6 pb-16 grid md:grid-cols-2 gap-8">
        <div className="bg-neutral-900 rounded-3xl p-6 border border-neutral-800">
          <h3 className="text-2xl font-semibold mb-5">Player Login</h3>
          <div className="space-y-4">
            <input className="w-full bg-neutral-800 rounded-2xl p-3" placeholder="Username" />
            <input className="w-full bg-neutral-800 rounded-2xl p-3" type="password" placeholder="Password" />
            <button className="w-full py-3 rounded-2xl bg-green-600">Sign In</button>
          </div>
        </div>

        <div className="bg-neutral-900 rounded-3xl p-6 border border-neutral-800">
          <h3 className="text-2xl font-semibold mb-5">Latest News</h3>
          {updates.map((item) => (
            <div key={item.title} className="border-b border-neutral-800 pb-3 mb-3">
              <p className="font-semibold">{item.title}</p>
              <p className="text-sm text-green-400">{item.date}</p>
              <p className="text-neutral-400">{item.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-6 pb-16">
        <h3 className="text-2xl font-semibold mb-6">Game Screenshots</h3>
        <div className="grid md:grid-cols-3 gap-6">
          {[1, 2, 3].map((shot) => (
            <div key={shot} className="h-40 rounded-3xl bg-neutral-900 border border-neutral-800 flex items-center justify-center text-neutral-500">
              Screenshot {shot}
            </div>
          ))}
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-6 pb-16">
        <h3 className="text-2xl font-semibold mb-6">Server Store</h3>
        <div className="grid md:grid-cols-3 gap-6">
          {storeItems.map((item) => (
            <div key={item.name} className="bg-neutral-900 rounded-3xl p-6 border border-neutral-800 text-center">
              <p className="text-xl font-semibold mb-2">{item.name}</p>
              <p className="text-green-400 mb-4">{item.price}</p>
              <button className="px-5 py-2 rounded-2xl bg-green-600">Buy</button>
            </div>
          ))}
        </div>
      </section>

      <footer className="border-t border-neutral-800 text-center py-6 text-neutral-500">© 2026 BlockCraft. Inspired by classic voxel adventures.</footer>
    </div>
  );
}
