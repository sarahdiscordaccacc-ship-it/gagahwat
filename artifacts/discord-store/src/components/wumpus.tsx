export function Wumpus({ className }: { className?: string }) {
  return (
    <div className={`animate-float ${className}`}>
      <svg
        viewBox="0 0 200 200"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full drop-shadow-[0_0_15px_rgba(255,255,255,0.3)]"
      >
        <path
          d="M100 20C60 20 40 50 40 90C40 130 30 160 30 170C30 175 35 180 40 180C45 180 50 175 55 170C65 160 75 165 85 170C95 175 105 175 115 170C125 165 135 160 145 170C150 175 155 180 160 180C165 180 170 175 170 170C170 160 160 130 160 90C160 50 140 20 100 20Z"
          fill="white"
        />
        <circle cx="75" cy="85" r="8" fill="black" />
        <circle cx="125" cy="85" r="8" fill="black" />
        <path
          d="M35 110C35 110 20 115 20 125C20 135 35 130 35 130"
          stroke="white"
          strokeWidth="12"
          strokeLinecap="round"
        />
        <path
          d="M165 110C165 110 180 115 180 125C180 135 165 130 165 130"
          stroke="white"
          strokeWidth="12"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
}
