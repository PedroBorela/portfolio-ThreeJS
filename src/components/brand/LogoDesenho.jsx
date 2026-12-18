import { forwardRef, useId } from 'react';
import { STAR, ORBIT, VIEWBOX } from './logoPaths';
import { PEDACOS, CHEIO } from './logoMotion';

// Camadas da logo animada. A animação (porte do artifact aprovado) fica em logoMotion.js.
const LogoDesenho = forwardRef(function LogoDesenho({ className = '', luz = false }, ref) {
  const id = useId().replace(/:/g, '');

  return (
    <svg ref={ref} viewBox={VIEWBOX} className={`overflow-visible ${className}`} aria-hidden="true">
      <defs>
        <clipPath id={`${id}o`}>
          <path data-orb-clip="" d={CHEIO} />
        </clipPath>
        <radialGradient id={`${id}g`}>
          <stop offset="0" stopColor="#8CE63C" stopOpacity=".9" />
          <stop offset="1" stopColor="#8CE63C" stopOpacity="0" />
        </radialGradient>
        {luz ? (
          <filter id={`${id}b`} x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="6" />
          </filter>
        ) : null}
      </defs>
      <g data-pl="">
        {/* Luz do contorno (pós do vídeo aprovado): dois trechos curtos correm a borda em sentidos opostos */}
        {luz
          ? PEDACOS.map((d, i) => (
              <path
                key={`l${i}`}
                data-luz={i}
                d={d}
                fill="none"
                stroke="#8CE63C"
                strokeWidth="22"
                strokeLinecap="round"
                strokeLinejoin="round"
                pathLength="1"
                strokeDasharray="0.07 0.93"
                filter={`url(#${id}b)`}
                opacity="0"
              />
            ))
          : null}
        <path data-sf="" fill="currentColor" fillRule="evenodd" d={STAR} />
        <g data-ln="">
          {PEDACOS.map((d, i) => (
            <path key={i} d={d} fill="none" stroke="currentColor" strokeWidth="9" strokeLinejoin="round" opacity="0" />
          ))}
        </g>
        {PEDACOS.map((_, i) => (
          <g key={i} data-pen="" opacity="0">
            <circle r="70" fill={`url(#${id}g)`} />
            <circle r="13" fill="#F2FFE6" />
          </g>
        ))}
        <g clipPath={`url(#${id}o)`}>
          <path fill="#8CE63C" d={ORBIT} />
        </g>
      </g>
    </svg>
  );
});

export default LogoDesenho;
