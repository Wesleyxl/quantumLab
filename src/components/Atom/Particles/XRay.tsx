import React from 'react'
import { particlesColor } from 'styles/particles-color'

interface XRayProps {
  x: number
  y: number
  length?: number
  showLabel?: boolean
}
/**
 * XRay component represents an X-ray photon (raio X) as a wavy line with label.
 */
const XRay: React.FC<XRayProps> = ({ x, y, length = 60, showLabel = true }) => {
  return (
    <g>
      <path
        d={`M ${x} ${y} Q ${x + length / 4} ${y - 10}, ${x + length / 2} ${y} Q ${x + (3 * length) / 4} ${y + 10}, ${x + length} ${y}`}
        stroke={particlesColor.xRay}
        strokeWidth={4}
        fill="none"
        style={{ filter: `drop-shadow(0 0 8px ${particlesColor.xRay})` }}
      />
      {showLabel && (
        <text
          x={x + length / 2}
          y={y - 18}
          fill={particlesColor.xRayLabel}
          fontSize={18}
          fontWeight="bold"
          textAnchor="middle"
        >
          X
        </text>
      )}
    </g>
  )
}

export default XRay
