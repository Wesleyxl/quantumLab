Plano de Projeto: QuantumLab
Uma Plataforma interativa para Simulação Atômica e Nuclear e de Moleculas

1. Visão Geral e Objetivos
   Nome do Projeto: QuantumLab
   Missão: Revolucionar o ensino de física e química, transformando os conceitos de montagem atômica e reações nucleares em uma experiência interativa, visualmente moderna e intuitiva. O projeto busca inspiração nas simulações do PhET, aprimorando-as com um ambiente moderno, facil e elegante com foco em fenômenos como fusão nuclear, decaimento radioativo e comportamentos quânticos simplificados.

Público-alvo:

Estudantes do ensino médio e de graduação.

Entusiastas de ciência, física e química.

Professores e educadores que buscam ferramentas de ensino interativas.

2. Escopo do Produto e MVP (Minimum Viable Product)
   O MVP se concentrará em entregar o ciclo completo de construção e reação, validando a tecnologia e a experiência do usuário.

Componentes Fundamentais:

Partículas: Prótons, Nêutrons e Elétrons modelados com propriedades essenciais (carga, massa). O spin será uma propriedade interna para cálculos, sem representação visual inicial.

Funcionalidades do MVP:

Montagem de Átomos: Interface drag-and-drop para construir núcleos atômicos. A nuvem eletrônica será representada de forma heurística e visualmente informativa.

Simulação de Reações Nucleares:

Fusão: Simulação da fusão de quatro átomos de Hidrogênio (4H) para formar Hélio-4 (He-4), com animações que ilustram a liberação de energia e radiação.

Decaimento: Simulação do decaimento Beta negativo (β-), com visualização da emissão de partículas e um contador de energia.

Interface de Usuário (UI/UX):

Dashboard: Painel lateral para exibir o status da simulação em tempo real (número de partículas, energia total, tempo decorrido).

Modo Tutorial: Um walkthrough guiado para apresentar as funcionalidades básicas aos novos usuários.

3. Arquitetura e Stack de Tecnologia
   A arquitetura será modular e escalável, priorizando a performance de renderização no cliente.

Front-end:

Framework: React com TypeScript (modo estrito).
Back-end (Opcional para MVP):

Framework: Node.js com NestJS para uma arquitetura robusta.

API: REST ou GraphQL, dependendo da necessidade de consultas complexas.

Banco de Dados: SQLite (para simplicidade) ou MongoDB (para flexibilidade).

CI/CD & DevOps:

Automação: GitHub Actions para processos de build, linting e testes.

Deploy:

Front-end: Netlify ou Vercel para deploy contínuo e previews automáticos.

Back-end: Heroku ou AWS Lambda para uma infraestrutura serveless.

4. Integração e Referências (PhET Sims)
   O projeto se baseará na lógica validada das simulações PhET para garantir a precisão científica.

Repositórios de Referência:

phetsims/build-an-atom

phetsims/build-a-nucleus

Estratégia de Uso: A lógica de interações atômicas e cálculos químicos será adaptada a partir dos projetos PhET. Para otimizar a performance 3D, os cálculos mais intensivos serão refatorados para rodar em WebAssembly ou WebWorkers, evitando o bloqueio da thread principal.

Licenciamento: O projeto respeitará as licenças originais (BSD/MIT), mantendo os cabeçalhos de licença nos arquivos de código adaptados e creditando devidamente o PhET no rodapé da aplicação.
