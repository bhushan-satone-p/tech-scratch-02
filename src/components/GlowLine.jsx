import { motion } from "framer-motion";

const GlowLine = (props) => {
  return (
    <>
      <svg
        className="absolute inset-0 w-[50%] h-[50%] pointer-events-none"
        // viewBox="0 0 680 1400"
        preserveAspectRatio="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <circle cx="590" cy="100" r="6" fill="#c1f17e" />
        <circle
          cx="590"
          cy="100"
          r="13"
          fill="none"
          stroke="#c1f17e"
          stroke-width="1"
          opacity="0.35"
        />
        <circle cx="90" cy="380" r="6" fill="#c1f17e" />
        <circle
          cx="90"
          cy="380"
          r="13"
          fill="none"
          stroke="#c1f17e"
          stroke-width="1"
          opacity="0.35"
        />
        <circle cx="590" cy="660" r="6" fill="#c1f17e" />
        <circle
          cx="590"
          cy="660"
          r="13"
          fill="none"
          stroke="#c1f17e"
          stroke-width="1"
          opacity="0.35"
        />
        <circle cx="90" cy="940" r="6" fill="#c1f17e" />
        <circle
          cx="90"
          cy="940"
          r="13"
          fill="none"
          stroke="#c1f17e"
          stroke-width="1"
          opacity="0.35"
        />
        <circle cx="590" cy="1180" r="6" fill="#c1f17e" />
        <circle
          cx="590"
          cy="1180"
          r="13"
          fill="none"
          stroke="#c1f17e"
          stroke-width="1"
          opacity="0.35"
        />
        <path
          d="
            M 590 100
            C 590 240, 90 240, 90 380
            C 90 520, 590 520, 590 660
            C 590 800, 90 800, 90 940
            C 90 1080, 590 1220, 590 1220
            "
          fill="none"
          stroke="#c1f17e"
          stroke-width="1.5"
          stroke-opacity="0.5"
        />
      </svg>

      {/* ----- ----- not in code ----- ----- */}
      <div className="absolute none z-10 top-0">
        <svg
          width={718}
          height={2000}
          viewBox="0 0 718 2359"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          {...props}
        >
          <path
            d="M700.001 0C700.001 131.5 51.5007 63.5001 28.5007 520.5C9.27777 902.452 684.501 732 700.001 1162.5C715.501 1593 84.5007 1205.5 0.500732 1680.5C10.0007 1880 600.001 2000 600.001 2000"
            strokeWidth='4'
            stroke="url(#paint0_linear_273_171)"
          />
          <motion.path
            style={{ pathLength: props?.scale }}
            d="M700.001 0C700.001 131.5 51.5007 63.5001 28.5007 520.5C9.27777 902.452 684.501 732 700.001 1162.5C715.501 1593 84.5007 1205.5 0.500732 1680.5C10.0007 1880 600.001 2040 700.001 2040"
            stroke="#bef264"
            strokeWidth="2"
            strokeLinecap="round"
            className="drop-shadow-[0_0_12px_rgba(163, 230, 53, 1)]"
          />
          <defs>
            <linearGradient
              id="paint0_linear_273_171"
              x1={358.751}
              y1={0}
              x2={358.751}
              y2={2358}
              gradientUnits="userSpaceOnUse"
            >
              <stop stopColor="#c1f17e" />
              <stop offset={1} stopColor="#6f8b49" stopOpacity={0} />
            </linearGradient>
          </defs>
        </svg>
      </div>
    </>
  );
};

export default GlowLine;
