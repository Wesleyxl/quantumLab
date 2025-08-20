import { Box, Button, Paper, Stack, Typography } from '@mui/material'
import React, { useState } from 'react'
import { Antineutrino } from './Atom/Particles/Antneutrino'
import { Electron } from './Atom/Particles/Electron'
import { Neutrino } from './Atom/Particles/Neutrino'
import { Neutron } from './Atom/Particles/Neutron'
import { Positron } from './Atom/Particles/Positron'
import Proton from './Atom/Particles/Proton'
import XRay from './Atom/Particles/XRay'

const particles = [
  {
    key: 'proton',
    label: 'Próton',
    description:
      'Próton: partícula com carga positiva, presente no núcleo do átomo.',
    render: (props: any) => <Proton {...props} showLabel={true} />,
  },
  {
    key: 'neutron',
    label: 'Nêutron',
    description: 'Nêutron: partícula sem carga, também presente no núcleo.',
    render: (props: any) => <Neutron {...props} showLabel={true} />,
  },
  {
    key: 'electron',
    label: 'Elétron',
    description: 'Elétron: partícula com carga negativa, orbita o núcleo.',
    render: (props: any) => <Electron {...props} showLabel={true} />,
  },
  {
    key: 'positron',
    label: 'Pósitron',
    description: 'Pósitron: antimatéria do elétron, carga positiva.',
    render: (props: any) => <Positron {...props} showLabel={true} />,
  },
  {
    key: 'neutrino',
    label: 'Neutrino',
    description:
      'Neutrino: partícula neutra, quase sem massa, emitida em decaimentos.',
    render: (props: any) => <Neutrino {...props} showLabel={true} />,
  },
  {
    key: 'antineutrino',
    label: 'Antineutrino',
    description: 'Antineutrino: antimatéria do neutrino, também neutro.',
    render: (props: any) => <Antineutrino {...props} showLabel={true} />,
  },
  {
    key: 'xray',
    label: 'Raio X',
    description:
      'Raio X: fóton de alta energia, usado em diagnósticos e física nuclear.',
    render: (props: any) => <XRay {...props} showLabel={true} />,
  },
]

export const ParticlesMenu: React.FC = () => {
  const [selected, setSelected] = useState('proton')
  const particle = particles.find((p) => p.key === selected)

  return (
    <Paper
      sx={{
        p: 4,
        maxWidth: 700,
        margin: '32px auto',
        bgcolor: 'background.paper',
        boxShadow: 3,
      }}
    >
      <Typography variant="h5" fontWeight="bold" align="center" gutterBottom>
        Partículas Fundamentais
      </Typography>
      <Stack direction="row" spacing={2} justifyContent="center" sx={{ mb: 4 }}>
        {particles.map((p) => (
          <Button
            key={p.key}
            variant={selected === p.key ? 'contained' : 'outlined'}
            color={selected === p.key ? 'primary' : 'inherit'}
            onClick={() => setSelected(p.key)}
            size="small"
          >
            {p.label}
          </Button>
        ))}
      </Stack>
      <Stack
        direction="row"
        spacing={4}
        alignItems="center"
        justifyContent="center"
        sx={{ mb: 4 }}
      >
        <svg width={80} height={80}>
          {particle?.render({ x: 40, y: 40, radius: 24, length: 40 })}
        </svg>
        <Stack alignItems="flex-start" maxWidth={350}>
          <Typography variant="subtitle1" fontWeight="bold">
            {particle?.label}
          </Typography>
          <Typography variant="body2" color="text.secondary">
            {particle?.description}
          </Typography>
        </Stack>
      </Stack>
      <Box sx={{ mt: 6, textAlign: 'center' }}>
        <Typography variant="h6" fontWeight="bold" gutterBottom>
          Simular interação com Átomo
        </Typography>
        <Button variant="contained" color="success" size="large">
          Simulador
        </Button>
      </Box>
    </Paper>
  )
}
