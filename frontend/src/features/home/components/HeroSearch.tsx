import { useNavigate } from "react-router-dom";
import { FOCUS_RING_DARK, PRESSABLE } from "@/motion/pressable";

/** Browse uses the signed-in customer's saved location preference. */
export function HeroSearch() {
  const navigate = useNavigate();

  return (
    <div className="w-full max-w-[490px] rounded-pill border border-bolder-line-soft bg-white p-1.5 shadow-search">
      <button
        type="button"
        onClick={() => navigate("/browse")}
        className={`w-full rounded-pill bg-bolder-rose-action px-6 py-3 text-[14px] font-semibold text-white shadow-button transition-[background-color,transform] duration-micro ease-standard hover:-translate-y-0.5 hover:bg-bolder-rose-deep motion-reduce:hover:translate-y-0 ${PRESSABLE} ${FOCUS_RING_DARK}`}
      >
        Explore Flowers
      </button>
    </div>
  );
}
