export default function Flower() {
  return (
    <svg className="flower" viewBox="0 0 100 100" aria-hidden="true">
      <g fill="none" stroke="currentColor" strokeWidth="3">
        {Array.from({ length: 9 }, (_, i) => (
          <path key={i} transform={`rotate(${40 * i} 50 50)`}
            d="M46 41 C18 -8 75 -11 54 41" />
        ))}
        <circle cx="50" cy="50" r="10" />
        <path d="M46 52q4 5 8 0M47 47v2m6-2v2" strokeWidth="2" />
      </g>
    </svg>
  );
}
