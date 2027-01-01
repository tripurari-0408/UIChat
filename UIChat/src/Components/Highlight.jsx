import { useRef } from "react";
import "../App.css";
import profileAvatar from "../PNG_512/profile.png";
import profileAvatar1 from "../PNG_512/profile_emerald_gold.png";
import profileAvatar2 from "../PNG_512/profile_orange_navy.png";
import profileAvatar3 from "../PNG_512/profile_purple_lime.png";
import profileAvatar4 from "../PNG_512/profile_royal_blue_yellow.png";
import profileAvatar5 from "../PNG_512/profile_slate_magenta.png";
import profileAvatar6 from "../PNG_512/profile_teal_coral.png";
import arrowright from "../PNG_512/arrow-right.png";

const USERS = [
  { id: "self", name: "Your Update", isSelf: true, avatar: profileAvatar },
  { id: "u1", name: "User01", avatar: profileAvatar1 },
  { id: "u2", name: "User02", avatar: profileAvatar2 },
  { id: "u3", name: "User03", avatar: profileAvatar3 },
  { id: "u4", name: "User04", avatar: profileAvatar4 },
  { id: "u5", name: "User05", avatar: profileAvatar5 },
  { id: "u6", name: "User06", avatar: profileAvatar6 },
];

function Highlight() {
  const scrollRef = useRef(null);

  const handleScrollRight = () => {
    const el = scrollRef.current;
    if (!el) return;

    const nearEnd = el.scrollLeft + el.clientWidth >= el.scrollWidth - 4;
    el.scrollTo({
      left: nearEnd ? 0 : el.scrollLeft + el.clientWidth * 0.8,
      behavior: "smooth",
    });
  };
  return (
    <main className="bg-amber-100 flex items-center justify-center min-h-screen p-4">
      <div className="w-full max-w-80 p-4 rounded-4xl border-2 border-black bg-white overflow-hidden">
        <h1 className="font-extrabold text-lg mb-2">highlight updates</h1>

        <div className="flex items-center mt-4 gap-2">
          <div
            ref={scrollRef}
            className="flex items-start gap-3 overflow-x-auto scroll-smooth flex-1 min-w-0"
          >
            {USERS.map((item) => (
              <button
                key={item.id}
                type="button"
                className="flex flex-col items-center gap-1.5 shrink-0 w-16"
              >
                <div className="relative w-16 h-16 pt-4">
                  <img
                    className={`w-10 h-10 rounded-full object-cover ${
                      item.isSelf ? "" : "ring-2 ring-purple-500 ring-offset-2"
                    }`}
                    src={item.avatar}
                    alt={item.name}
                  />
                </div>
                <span className="text-xs text-gray-700 truncate w-full text-center">
                  {item.name}
                </span>
              </button>
            ))}
          </div>
          <button
            type="button"
            onClick={handleScrollRight}
            aria-label="Scroll updates right"
            className="shrink-0 p-1 text-purple-600 hover:opacity-80"
          >
            <img className="w-5 h-5 object-contain" src={arrowright} alt="" />
          </button>
        </div>
      </div>
    </main>
  );
}

export default Highlight;
