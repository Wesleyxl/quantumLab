import { particlesColor } from 'styles/particles-color'

interface NeutronProps {
  x: number
  y: number
  radius: number
}

export function Neutron({ x, y, radius }: NeutronProps) {
  return (
    <g>
      <circle
        cx={x}
        cy={y}
        r={radius}
        fill={particlesColor.neutron}
        style={{
          filter: `drop-shadow(0 0 10px ${particlesColor.neutron})`,
        }}
      />
      <text
        x={x}
        y={y}
        fill={particlesColor.neutronLabel}
        fontSize={radius * 1.2}
        fontWeight="bold"
        textAnchor="middle"
        dominantBaseline="middle"
      >
        N
      </text>
    </g>
  )
}
