import type { PortfolioContent } from '../i18n/portfolio';

const nodes = [
  { id: 'kubernetes', area: 1, x: 350, y: 68, path: 'M350 78l-87 47q-10 6 0 12l87 47v90' },
  { id: 'iac', area: 0, x: 118, y: 182, path: 'M118 192l112 61q8 4 8 14v20q0 8 8 13l104 56' },
  { id: 'delivery', area: 2, x: 582, y: 182, path: 'M582 192l-112 61q-8 4-8 14v20q0 8-8 13l-104 56' },
  { id: 'security', area: 4, x: 118, y: 404, path: 'M118 414l102-55q8-5 16 0l38 20 76-41' },
  { id: 'reliability', area: 3, x: 582, y: 404, path: 'M582 414l-102-55q-8-5-16 0l-38 20-76-41' },
  { id: 'efficiency', area: 5, x: 350, y: 518, path: 'M350 528l86-47q10-6 0-12l-86-47v-80' },
];

function Definitions() {
  return (
    <defs>
      <radialGradient id="fade">
        <stop offset=".27" stopColor="white"/>
        <stop offset=".9" stopColor="white" stopOpacity="0"/>
      </radialGradient>
      <mask id="board-mask">
        <rect x="-200" y="-160" width="1100" height="950" fill="url(#fade)" />
      </mask>
      <pattern id="grid" width="100" height="54" patternUnits="userSpaceOnUse">
        <path d="M0 0 100 54M0 54 100 0" fill="none" stroke="var(--board-grid)" strokeOpacity=".22" strokeWidth=".8" />
        <circle cx="50" cy="27" r="1" fill="var(--board-grid)" opacity=".55" />
      </pattern>
      <pattern id="mesh" width="8" height="4" patternUnits="userSpaceOnUse">
        <path d="M0 0 8 4M8 0 0 4" stroke="var(--mesh)" opacity=".1" strokeWidth=".6" />
      </pattern>
      <linearGradient id="rim" x2=".95" y2=".3">
        <stop stopColor="var(--rim-left)"/><stop offset=".27" stopColor="var(--rim-highlight)"/>
        <stop offset=".58" stopColor="var(--rim-center)"/><stop offset="1" stopColor="var(--rim-right)"/>
      </linearGradient>
      <linearGradient id="edge">
        <stop stopColor="var(--edge-left)"/><stop offset=".04" stopColor="var(--edge-light)"/>
        <stop offset=".46" stopColor="var(--edge-front)"/><stop offset=".5" stopColor="var(--edge-corner)"/>
        <stop offset=".54" stopColor="var(--edge-side)"/><stop offset=".96" stopColor="var(--edge-end)"/>
        <stop offset="1" stopColor="var(--edge-right)"/>
      </linearGradient>
      <linearGradient id="surface" x2=".2" y2="1">
        <stop stopColor="var(--plate-top)"/><stop offset=".45" stopColor="var(--plate-center)"/><stop offset="1" stopColor="var(--plate-base)"/>
      </linearGradient>
      <radialGradient id="glass">
        <stop stopColor="var(--glass-center)"/><stop offset=".57" stopColor="var(--glass-inner)"/>
        <stop offset=".93" stopColor="var(--glass-outer)"/><stop offset="1" stopColor="var(--glass-edge)"/>
      </radialGradient>
      <radialGradient id="aura">
        <stop stopColor="var(--aura-center)" stopOpacity=".85"/><stop offset=".55" stopColor="var(--aura-mid)" stopOpacity=".32"/>
        <stop offset="1" stopColor="var(--aura-end)" stopOpacity="0"/>
      </radialGradient>
      <filter id="light" x="-80%" y="-100%" width="260%" height="300%" colorInterpolationFilters="sRGB">
        <feGaussianBlur stdDeviation="4" />
      </filter>
      <path id="plate" d="M-112-6-12-60Q0-66 12-60L112-6Q123 0 112 6L12 60Q0 66-12 60L-112 6Q-123 0-112-6Z"/>
      <path id="wall" d="M-117.5 0v18q0 3 5.5 6l100 54q12 6 24 0l100-54q5.5-3 5.5-6V0Z"/>
      <g id="layer">
        <use href="#wall" fill="url(#edge)" stroke="var(--wall-outline)" strokeWidth="1"/>
        <use href="#plate" fill="url(#surface)" stroke="url(#rim)" strokeWidth="1.5"/>
        <use href="#plate" transform="scale(.91)" fill="url(#mesh)" stroke="var(--plate-inset)" strokeOpacity=".26"/>
        <path d="M-107 18l14 7.5m5 2.7 3 1.6m5 2.7 3 1.6" stroke="var(--plate-led)" strokeWidth="3" strokeLinecap="round"/>
        <path d="M30 60 99 23" stroke="var(--plate-vent)" strokeDasharray="1 3" strokeWidth="5"/>
      </g>
      <g id="power">
        <use href="#plate" fill="var(--power-fill)" stroke="var(--power-edge)" strokeWidth="6" filter="url(#light)"/>
        <use href="#plate" fill="url(#glass)" stroke="var(--power-line)" strokeWidth="2"/>
      </g>
      <path id="cloud" d="M-29 17a16 16 0 0 1-1-32 25 25 0 0 1 48-5 19 19 0 0 1 7 37Z" />
    </defs>
  );
}

function CloudStack() {
  return (
    <g transform="translate(350 251)">
      <ellipse cy="65" rx="208" ry="140" fill="url(#aura)" />
      <use href="#plate" transform="translate(0 100) scale(1.23)" stroke="var(--stack-dash)" strokeDasharray="4 5" fill="none" opacity=".55"/>
      <use href="#layer" y="77"/>
      <use href="#power" y="70"/>
      <use href="#layer" y="45"/>
      <use href="#power" y="35"/>
      <g className="lid">
        <use href="#layer"/>
        <use href="#plate" fill="url(#glass)" opacity=".74" />
        <use href="#plate" transform="scale(.92)" fill="url(#mesh)" stroke="var(--glass-trim)" strokeWidth="1.4"/>
        <use href="#plate" fill="none" stroke="var(--glass-border)" strokeWidth="2"/>
        <g fill="none" stroke="var(--cloud-icon)">
          <use href="#cloud" strokeWidth="10" opacity="var(--cloud-glow)" filter="url(#light)"/>
          <use href="#cloud" strokeWidth="5"/>
        </g>
      </g>
    </g>
  );
}

function Glyph({ id }: { id: string }) {
  switch (id) {
    case 'iac':
      return <path fill="var(--terraform)" d="M-21-19-9-12v14l-12-7Zm14 8L5-4v14L-7 3Zm14 7 12-7V3L7 10ZM-7 5l12 7v14l-12-7Z" />;
    case 'kubernetes':
      return (
        <g fill="none" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round">
          <circle r="17" /><circle r="4" />
          {Array.from({ length: 7 }, (_, i) => <path key={i} d="M0-4V-23" transform={'rotate(' + i * 360 / 7 + ')'} />)}
        </g>
      );
    case 'delivery':
      return <path d="M0 0C-8-12-11-13-15-13a13 13 0 0 0 0 26C-4 13 4-13 15-13a13 13 0 0 1 0 26C10 13 7 10 4 6" />;
    case 'reliability':
      return <path d="M-24 2h11l7-21L4 18 11-4l4 6h10" />;
    case 'security':
      return <path d="M0-21q7 6 17 7v13Q17 12 0 21-17 12-17-1v-13q10-1 17-7ZM-7 0l5 5 10-11" />;
    default:
      return <path d="M0-20 23-8 0 4-23-8ZM-21 2 0 13 21 2M-21 11 0 22 21 11"/>;
  }
}

export default function Topology({ content }: { content: PortfolioContent }) {
  const { topology, focusAreas } = content;
  return (
    <svg className="topology" viewBox="0 0 700 610" role="group" aria-label={topology.label}>
      <Definitions />
      <g aria-hidden="true" mask="url(#board-mask)">
        <rect x="-200" y="-160" width="1100" height="950" fill="url(#grid)" />
        <path d="M350 78 582 203V428L350 553 118 428V203ZM0 108l700 378M0 486l700-378M350 0v610"
          fill="none" stroke="var(--board-dash)" strokeDasharray="3 7" opacity=".48"/>
        {Array.from({ length: 56 }, (_, i) => (
          <circle key={i} cx={(i * 193) % 700} cy={(i * i * 43) % 590} r={i % 3 === 1 ? 1.7 : 1}
            fill={i % 4 === 1 ? 'var(--board-spark-alt)' : 'var(--board-spark)'} opacity=".65" />
        ))}
        <path d="M45 81h10m-5-5v10M645 81h10m-5-5v10M45 513h10m-5-5v10M645 513h10m-5-5v10"
          stroke="var(--board-cross)" />
      </g>
      <g fill="none" aria-hidden="true">
        {nodes.map(({ path, id }) => (
          <g className={'wire to-' + id} key={id}>
            <path d={path} stroke="currentColor" strokeWidth="5" opacity="var(--wire-glow)" filter="url(#light)" />
            <path d={path} stroke="currentColor" strokeWidth="1.5"/>
            <path className="pulse" d={path} stroke="var(--wire-pulse)" strokeWidth="3" strokeLinecap="round"
              pathLength="100" strokeDasharray="4 96" />
          </g>
        ))}
      </g>
      <a href="#infrastructure" className="node" aria-label={focusAreas[0].title}>
        <CloudStack />
      </a>
      {nodes.map(({ id, area, x, y }) => (
        <g key={id} transform={'translate(' + x + ' ' + y + ')'}>
          <a href={'#' + (id === 'iac' ? 'infrastructure' : id)}
            aria-label={id === 'iac' ? 'Terraform · ' + topology.iac : topology.nodes[area]}
            className={'node satellite-link ' + id}>
            <rect x="-72" y="-46" width="144" height="120" fill="transparent" />
            <g className="satellite">
              <ellipse cy="18" rx="90" ry="52" fill="url(#aura)" opacity=".6" />
              <g transform="scale(.51)">
                <use href="#layer" y="13" />
                <use href="#layer" y="-10"/>
              </g>
              <g transform="translate(0 -14)" fill="none" stroke="currentColor" strokeWidth={id === 'iac' ? 0 : 3.6}
                strokeLinejoin="round" strokeLinecap="round">
                <Glyph id={id}/>
              </g>
            </g>
            <text y="74" textAnchor="middle">{id === 'iac' ? 'Terraform' : topology.nodes[area]}</text>
          </a>
        </g>
      ))}
    </svg>
  );
}
