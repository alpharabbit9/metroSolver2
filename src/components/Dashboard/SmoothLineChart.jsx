import { motion } from "framer-motion";

export default function SmoothLineChart() {
  return (
    <div className="relative h-64 w-full bg-white rounded-xl shadow-sm p-4">
      <svg viewBox="0 0 400 200" className="w-full h-full">
        {/* Smooth Line Path */}
        <motion.path
          d="M10 150 C 60 120, 100 130, 130 100 C 160 70, 200 80, 230 90 C 260 100, 290 60, 320 80 C 350 100, 370 70, 390 50"
          fill="transparent"
          stroke="#7C3AED"
          strokeWidth="2.5"
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 2, ease: "easeInOut" }}
        />

        {/* Example Dot & Tooltip */}
        <circle cx="130" cy="100" r="4" fill="#7C3AED" />
        <foreignObject x="100" y="50" width="100" height="50">
          <div className="bg-white shadow-md text-xs text-gray-700 px-3 py-1 rounded-md border w-fit">
            Job Open 320
          </div>
        </foreignObject>
      </svg>

      {/* X-axis labels */}
      <div className="absolute bottom-2 left-8 right-8 flex justify-between text-xs text-gray-500">
        {["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"].map((m) => (
          <span key={m}>{m}</span>
        ))}
      </div>

      {/* Y-axis labels */}
      <div className="absolute top-4 bottom-8 left-0 flex flex-col justify-between text-xs text-gray-500">
        {["100%", "90%", "70%", "50%", "30%", "10%"].map((p) => (
          <span key={p}>{p}</span>
        ))}
      </div>
    </div>
  );
}
