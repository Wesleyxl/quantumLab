import { Box, Button, Paper, Stack, Typography } from '@mui/material'
import { Antineutrino } from 'components/Atom/Particles/Antneutrino'
import { Electron } from 'components/Atom/Particles/Electron'
import { Neutrino } from 'components/Atom/Particles/Neutrino'
import { Neutron } from 'components/Atom/Particles/Neutron'
import { Positron } from 'components/Atom/Particles/Positron'
import Proton from 'components/Atom/Particles/Proton'
import XRay from 'components/Atom/Particles/XRay'
import React, { useState } from 'react'

const particles = [
  {
    key: 'proton',
    label: 'Próton',
    discovery: '1919 – Ernest Rutherford',
    mass: '1.007 u (~1.67 × 10⁻²⁷ kg)',
    description:
      'Partícula de carga positiva no núcleo. Define o número atômico do elemento.',
    curiosities: [
      'Um átomo de hidrogênio é apenas um próton + um elétron',
      'Colisores aceleram prótons a velocidades próximas da luz',
    ],
    render: (props: any) => <Proton {...props} showLabel={true} />,
  },

  {
    key: 'neutron',
    label: 'Nêutron',
    discovery: '1932 – James Chadwick',
    mass: '1.008 u (~1.67 × 10⁻²⁷ kg)',
    description:
      'Partícula sem carga elétrica, presente no núcleo. Responsável pela estabilidade nuclear e pela existência de isótopos.',
    curiosities: [
      'Neutrons livres decaem em próton, elétron e antineutrino (decaimento beta)',
      'Bombardeios de nêutrons são usados para produzir radioisótopos',
    ],
    render: (props: any) => <Neutron {...props} showLabel={true} />,
  },
  {
    key: 'electron',
    label: 'Elétron',
    discovery: '1897 – J.J. Thomson',
    mass: '0.000548 u (~9.11 × 10⁻³¹ kg)',
    description:
      'Partícula de carga negativa que orbita o núcleo. Responsável pelas ligações químicas e pela eletricidade.',
    curiosities: [
      'O elétron é cerca de 1800 vezes mais leve que o próton',
      'O modelo de elétron de Bohr foi um marco na física quântica',
    ],
    render: (props: any) => <Electron {...props} showLabel={true} />,
  },
  {
    key: 'positron',
    label: 'Pósitron',
    discovery: '1932 – Carl D. Anderson',
    mass: '0.000548 u (~9.11 × 10⁻³¹ kg)',
    description:
      'Antipartícula do elétron, mesma massa e carga oposta. Surge em decaimentos beta positivos e aniquila com elétrons emitindo fótons.',
    curiosities: [
      'Detectado em câmaras de nuvens por Anderson',
      'Usado em exames PET (tomografia por emissão de pósitrons)',
    ],
    render: (props: any) => <Positron {...props} showLabel={true} />,
  },
  {
    key: 'neutrino',
    label: 'Neutrino',
    discovery: '1930 (teorizado por Pauli), detectado em 1956',
    mass: '< 0.000001 u (quase sem massa)',
    description:
      'Partícula neutra, quase sem massa, emitida em decaimentos nucleares. Interage muito pouco com a matéria.',
    curiosities: [
      'Bilhões de neutrinos atravessam seu corpo a cada segundo',
      'Existem três tipos: elétron, múon e tau',
    ],
    render: (props: any) => <Neutrino {...props} showLabel={true} />,
  },
  {
    key: 'antineutrino',
    label: 'Antineutrino',
    discovery: '1956 – Cowan & Reines',
    mass: '< 0.000001 u (quase sem massa)',
    description:
      'Antipartícula do neutrino, também neutra e quase sem massa. Emitida em decaimentos beta negativos.',
    curiosities: [
      'Detectado em reatores nucleares',
      'Ajuda a estudar oscilações de neutrinos',
    ],
    render: (props: any) => <Antineutrino {...props} showLabel={true} />,
  },
  {
    key: 'xray',
    label: 'Raio X',
    discovery: '1895 – Wilhelm Röntgen',
    mass: '0 u (fóton, sem massa de repouso)',
    description:
      'Fóton de alta energia, não é partícula de matéria, mas radiação eletromagnética. Usado em diagnósticos médicos e física nuclear.',
    curiosities: [
      'Röntgen ganhou o primeiro Nobel de Física por sua descoberta',
      'Raio X é gerado por aceleração de elétrons em tubos especiais',
    ],
    render: (props: any) => <XRay {...props} showLabel={true} />,
  },
]

const App: React.FC = () => {
  const [selected, setSelected] = useState('proton')
  const particle = particles.find((p) => p.key === selected)

  return (
    <section>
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
        <Stack
          direction="row"
          spacing={2}
          justifyContent="center"
          sx={{ mb: 4 }}
        >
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
          <Stack alignItems="flex-start" maxWidth={350} spacing={1}>
            <Typography variant="subtitle1" fontWeight="bold">
              {particle?.label}
            </Typography>
            {particle?.discovery && (
              <Typography variant="body2" color="text.secondary">
                <strong>Descoberta:</strong> {particle.discovery}
              </Typography>
            )}
            {particle?.mass && (
              <Typography variant="body2" color="text.secondary">
                <strong>Massa:</strong> {particle.mass}
              </Typography>
            )}
            <Typography variant="body2" color="text.secondary">
              {particle?.description}
            </Typography>
            {particle?.curiosities && (
              <Box mt={1}>
                <Typography
                  variant="body2"
                  fontWeight="bold"
                  color="text.secondary"
                  gutterBottom
                >
                  Curiosidades:
                </Typography>
                <ul style={{ margin: 0, paddingLeft: 18 }}>
                  {particle.curiosities.map((c: string, i: number) => (
                    <li key={i} style={{ fontSize: '0.95em', color: '#666' }}>
                      {c}
                    </li>
                  ))}
                </ul>
              </Box>
            )}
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
    </section>
  )
}

export default App
