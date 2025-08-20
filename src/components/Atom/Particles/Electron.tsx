import { particlesColor } from 'styles/particles-color'

interface ElectronProps {
  x: number
  y: number
  radius: number
}

export function Electron({ x, y, radius }: ElectronProps) {
  return (
    <g>
      <circle
        cx={x}
        cy={y}
        r={radius}
        fill={particlesColor.electron}
        opacity={0.9}
        style={{
          filter: `drop-shadow(0 0 8px ${particlesColor.electron})`,
        }}
      />
      <text
        x={x}
        y={y}
        fill={particlesColor.electronLabel}
        fontSize={radius * 1.1}
        fontWeight="bold"
        textAnchor="middle"
        dominantBaseline="central"
      >
        e⁻
      </text>
    </g>
  )
}
