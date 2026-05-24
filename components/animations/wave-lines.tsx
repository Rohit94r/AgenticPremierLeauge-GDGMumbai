export function WaveLines({ className = "" }: { className?: string }) {
  return (
    <div className={`pointer-events-none absolute inset-x-0 bottom-0 h-48 overflow-hidden ${className}`} aria-hidden="true">
      <svg className="h-full w-[160%] -translate-x-[18%]" viewBox="0 0 1600 260" fill="none" preserveAspectRatio="none">
        {Array.from({ length: 16 }).map((_, index) => (
          <path
            key={index}
            d={`M0 ${130 + index * 5} C 250 ${30 + index * 7}, 420 ${240 - index * 4}, 710 ${
              130 + index * 3
            } S 1160 ${30 + index * 8}, 1600 ${142 + index * 4}`}
            stroke={index % 4 === 0 ? "#F472B6" : index % 3 === 0 ? "#6EE7B7" : "#22D3EE"}
            strokeOpacity={0.3 + index * 0.025}
            strokeWidth="2"
          />
        ))}
      </svg>
    </div>
  );
}
