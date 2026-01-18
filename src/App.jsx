import React, { useState, useEffect } from "react";
import {
  Heart,
  Calendar,
  Camera,
  MessageCircle,
  Notebook,
  GalleryHorizontal,
  MemoryStick,
  Home,
} from "lucide-react";
import "./App.css";

function App() {
  const [days, setDays] = useState(0);
  const [activeSection, setActiveSection] = useState("home");
  const [floatingHearts, setFloatingHearts] = useState([]);

  useEffect(() => {
    const startDate = new Date("2025-07-05");
    const updateDays = () => {
      const today = new Date();
      const diff = Math.floor(
        (today.getTime() - startDate.getTime()) / (1000 * 60 * 60 * 24)
      );
      setDays(diff);
    };

    updateDays();
    const interval = setInterval(updateDays, 1000 * 60 * 60); // cek tiap jam
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      const newHeart = {
        id: Math.random(),
        left: Math.random() * 100,
        animationDuration: 3 + Math.random() * 2,
      };
      setFloatingHearts((prev) => [...prev.slice(-12), newHeart]);
    }, 900);

    return () => clearInterval(interval);
  }, []);

  const memories = [
    {
      title: "Pertemuan Pertama",
      date: "1 Januari 2024",
      desc: "Hari dimana semuanya dimulai...",
    },
    {
      title: "Kencan Pertama",
      date: "14 Februari 2024",
      desc: "Momen tak terlupakan bersama...",
    },
    {
      title: "Jalan-jalan",
      date: "25 Maret 2024",
      desc: "Petualangan indah kita...",
    },
  ];

  const loveNotes = [
    "Setiap hari bersamamu adalah hadiah terindah",
    "Kamu adalah alasan senyumku",
    "Bersamamu, rumah adalah dimana pun kita berada",
    "Cintaku tumbuh lebih kuat setiap hari",
  ];

  return (
    <div className="min-h-screen bg-linear-to-br from-pink-100 via-purple-100 to-rose-100 relative overflow-hidden">
      {floatingHearts.map((heart) => (
        <div
          key={heart.id}
          className="absolute text-pink-400 opacity-30 pointer-events-none"
          style={{
            left: `${heart.left}%`,
            animation: `fall ${heart.animationDuration}s linear`,
            top: "-40px",
          }}
        >
          <Heart className="w-4 h-4 sm:w-6 sm:h-6" fill="currentColor" />
        </div>
      ))}

      <style>{`
        @keyframes fall {
          to {
            transform: translateY(100vh) rotate(360deg);
            opacity: 0;
          }
        }
      `}</style>

      <div className="hidden sm:flex sticky top-0 z-50 bg-white/70 backdrop-blur-md shadow-sm">
        <div className="max-w-6xl mx-auto w-full flex justify-center gap-10 py-4">
          {[
            { label: "home", icon: Home, text: "Home" },
            { label: "gallery", icon: GalleryHorizontal, text: "Galeri" },
            { label: "memories", icon: MemoryStick, text: "Kenangan" },
            { label: "notes", icon: Notebook, text: "Notes" },
          ].map((item) => {
            const Icon = item.icon;
            const isActive = activeSection === item.label;

            return (
              <button
                key={item.label}
                onClick={() => setActiveSection(item.label)}
                className={`flex items-center gap-2 px-4 py-2 rounded-full transition ${
                  isActive
                    ? "bg-pink-100 text-pink-600 shadow-sm"
                    : "text-gray-600 hover:bg-gray-100"
                }`}
              >
                <Icon size={20} />
                <span className="font-medium">{item.text}</span>
              </button>
            );
          })}
        </div>
      </div>

      <main className="container mx-auto px-4 sm:px-6 py-8 sm:py-12">
        {/* HOME */}
        {activeSection === "home" && (
          <div className="text-center space-y-8">
            <div>
              <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-pink-600 to-purple-600">
                Kita Berdua
              </h1>
              <p className="text-lg sm:text-xl md:text-2xl text-gray-700 mt-2 font-semibold">
                Ari & Manda
              </p>
            </div>

            <div className="bg-white bg-opacity-70 backdrop-blur-sm rounded-3xl shadow-xl p-6 sm:p-8 md:p-12 max-w-2xl mx-auto">
              <div className="flex items-center justify-center gap-4 mb-6">
                <Calendar className="w-10 h-10 sm:w-12 sm:h-12 text-pink-600" />
                <div>
                  <p className="text-4xl sm:text-5xl font-bold text-pink-600">
                    {days}
                  </p>
                  <p className="text-sm sm:text-lg text-gray-600">
                    Hari Bersama
                  </p>
                </div>
              </div>
              <p className="text-gray-700 text-base sm:text-lg leading-relaxed">
                Setiap momen bersamamu adalah kenangan indah yang tak akan
                pernah terlupakan. Terima kasih telah menjadi bagian terpenting
                dalam hidupku.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6 max-w-3xl mx-auto">
              <div className="bg-white bg-opacity-60 backdrop-blur-sm rounded-2xl p-6 shadow-lg">
                <Heart
                  className="w-10 h-10 sm:w-12 sm:h-12 text-pink-500 mx-auto mb-3"
                  fill="currentColor"
                />
                <p className="text-gray-700 font-semibold">Ketulusan </p>
              </div>
              <div className="bg-white bg-opacity-60 backdrop-blur-sm rounded-2xl p-6 shadow-lg">
                <MessageCircle className="w-10 h-10 sm:w-12 sm:h-12 text-purple-500 mx-auto mb-3" />
                <p className="text-gray-700 font-semibold">Komunikasi</p>
              </div>
              <div className="bg-white bg-opacity-60 backdrop-blur-sm rounded-2xl p-6 shadow-lg">
                <Calendar className="w-10 h-10 sm:w-12 sm:h-12 text-pink-500 mx-auto mb-3" />
                <p className="text-gray-700 font-semibold">Komitmen</p>
              </div>
            </div>
          </div>
        )}

        {/* MEMORIES */}
        {activeSection === "memories" && (
          <div className="max-w-4xl mx-auto space-y-6">
            <h2 className="text-3xl sm:text-4xl font-bold text-center text-pink-600 mb-6">
              Kenangan Kita
            </h2>

            {memories.map((memory, idx) => (
              <div
                key={idx}
                className="bg-white bg-opacity-70 backdrop-blur-sm rounded-2xl shadow-xl p-5 sm:p-8"
              >
                <div className="flex gap-4 sm:gap-6">
                  <div className="flex items-center justify-center bg-pink-500 rounded-full w-12 h-12 sm:w-14 sm:h-14">
                    <Camera className="w-6 h-6 sm:w-7 sm:h-7 text-white" />
                  </div>

                  <div>
                    <h3 className="text-xl sm:text-2xl font-bold text-gray-800">
                      {memory.title}
                    </h3>
                    <p className="text-pink-600 font-semibold text-sm sm:text-base">
                      {memory.date}
                    </p>
                    <p className="text-gray-700 mt-2">{memory.desc}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* GALLERY */}
        {activeSection === "gallery" && (
          <div className="max-w-5xl mx-auto">
            <h2 className="text-3xl sm:text-4xl font-bold text-center text-pink-600 mb-6">
              Galeri Foto
            </h2>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 sm:gap-6">
              {[1, 2, 3, 4, 5, 6].map((i) => (
                <div
                  key={i}
                  className="aspect-square bg-gradient-to-br from-pink-300 to-purple-300 rounded-2xl shadow-lg flex items-center justify-center"
                >
                  <Camera className="w-12 h-12 sm:w-16 sm:h-16 text-white opacity-50" />
                </div>
              ))}
            </div>
          </div>
        )}

        {/* NOTES */}
        {activeSection === "notes" && (
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl sm:text-4xl font-bold text-center text-pink-600 mb-6">
              Catatan Cinta
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
              {loveNotes.map((note, idx) => (
                <div
                  key={idx}
                  className="bg-white bg-opacity-70 backdrop-blur-sm rounded-2xl shadow-xl p-6"
                >
                  <Heart
                    className="w-7 h-7 text-pink-500 mb-3"
                    fill="currentColor"
                  />
                  <p className="text-gray-700 italic text-base sm:text-lg">
                    "{note}"
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}
      </main>

      <div className="fixed bottom-0 inset-x-0 bg-white/80 backdrop-blur-md shadow-md flex justify-around py-2 sm:hidden">
        {[
          { label: "home", icon: Home },
          { label: "gallery", icon: GalleryHorizontal },
          { label: "memories", icon: MemoryStick },
          { label: "notes", icon: Notebook },
        ].map((item) => {
          const Icon = item.icon;
          const isActive = activeSection === item.label;

          return (
            <button
              key={item.label}
              onClick={() => setActiveSection(item.label)}
              className={`flex flex-col items-center justify-center w-full gap-1 ${
                isActive ? "text-pink-600" : "text-gray-500"
              }`}
            >
              <Icon size={22} />
              <span className="text-xs font-medium capitalize">
                {item.label}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

export default App;
