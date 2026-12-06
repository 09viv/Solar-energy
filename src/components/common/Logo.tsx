import { Link } from 'react-router-dom';

interface LogoProps {
  variant?: 'dark' | 'light';
  className?: string;
}

export function Logo({ variant = 'dark', className = '' }: LogoProps) {
  const isLight = variant === 'light';

  return (
    <Link
      to="/"
      className={`inline-flex items-center gap-2.5 group focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-yellow rounded-xl p-1 -m-1 ${className}`}
      aria-label="Solar Source Home"
    >
      <span className="relative flex items-center justify-center w-10 h-10 rounded-xl bg-brand-green shadow-sm group-hover:scale-105 transition-transform duration-200">
        <svg
          width="28"
          height="28"
          viewBox="0 0 32 32"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          {/* Radiant Sun */}
          <circle cx="16" cy="11.5" r="4.5" fill="#FFC928" />
          <path
            d="M16 3.5V5.2M8.8 6.5L10 7.7M23.2 6.5L22 7.7M6 12H7.7M24.3 12H26"
            stroke="#FFC928"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          {/* Angled Solar Array */}
          <path
            d="M5.5 23.5L9.5 17.5H22.5L26.5 23.5H5.5Z"
            fill="#FFFFFF"
            fillOpacity="0.96"
          />
          <path
            d="M12.5 17.5L10.5 23.5M19.5 17.5L21.5 23.5M7.5 20.5H24.5"
            stroke="#146B45"
            strokeWidth="1.2"
          />
          <path
            d="M8.5 26.5H23.5"
            stroke="#FFC928"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
      </span>
      <span className="flex flex-col leading-none">
        <span
          className={`font-display font-extrabold text-lg sm:text-xl tracking-tight ${
            isLight ? 'text-white' : 'text-brand-dark'
          }`}
        >
          Solar<span className={isLight ? 'text-brand-yellow' : 'text-brand-green'}>Source</span>
        </span>
        <span
          className={`text-[10px] font-semibold uppercase tracking-[0.16em] mt-0.5 ${
            isLight ? 'text-white/75' : 'text-brand-muted'
          }`}
        >
          Clean Energy
        </span>
      </span>
    </Link>
  );
}
