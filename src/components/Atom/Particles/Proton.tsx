import React from 'react'
import { particlesColor } from 'styles/particles-color'

interface ProtonProps {
  x: number
  y: number
  radius: number
  showLabel: boolean
}
/**
 * Proton component represents a proton particle in the atom.
 * @param {ProtonProps} - The properties for the proton component.
 * @returns The rendered proton component.
 */
const Proton: React.FC<ProtonProps> = ({ x, y, radius, showLabel = false }) => {
  return (
    <g>
      <circle
        cx={x}
        cy={y}
        r={radius}
        fill={particlesColor.proton}
        style={{
          filter: `drop-shadow(0 0 10px ${particlesColor.proton})`,
        }}
      />
      <text
        x={x}
        y={y}
        fill={particlesColor.protonLabel}
        fontSize={radius * 1.2}
        fontWeight="bold"
        textAnchor="middle"
        dominantBaseline="central"
      >
        {showLabel && 'P'}
      </text>
    </g>
  )
}

export default Proton
