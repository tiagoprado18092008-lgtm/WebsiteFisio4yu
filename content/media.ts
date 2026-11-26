// Registo único de fotos e vídeos do site.
// Originais em /Fotos; exportados para /public/media em WebP (o Next.js gera os tamanhos certos para cada ecrã).
// Com `src: null` o site mostra um placeholder de marca com o rácio final — o build falha se algum chegar a uma página.

import type { Locale } from "@/lib/routes";

export type MediaRatio = "16/9" | "4/5" | "1/1" | "3/2" | "21/9" | "3/4" | "9/16";

export type MediaItem = {
  id: string;
  type: "image" | "video";
  src: string | null;
  poster?: string | null;
  ratio: MediaRatio;
  alt: { pt: string; en: string };
  brief: string;
  /** Ponto de foco ao recortar (CSS object-position), para fotos usadas em rácios diferentes do original. */
  position?: string;
};

/** Vídeo com som (entrevistas e clientes): só toca quando a pessoa carrega no play. */
export type VideoItem = {
  id: string;
  /** MP4 H.264 + AAC, 720×1280 (vertical), com legendas já gravadas na imagem. */
  src: string;
  /** Fotograma 4:5 acima das legendas e da marca de água. */
  poster: string;
  duration: string;
  name: { pt: string; en: string };
  caption: { pt: string; en: string };
};

// Sessão fotográfica de outubro de 2026 (alta resolução). Ficaram de fora as fotos com o mural de jogadores
// famosos em destaque atrás do tratamento (IMG_7589): direitos de imagem. O hero usa a IMG_7603 num cartão vertical,
// recortada de forma a deixar de fora os rostos do mural de atletas.
const photo = {
  heroCard: "/media/tratamentos/hero-mario-cartao.webp", // IMG_7603 com a largura toda, de y 766 para baixo (2000×2160, rácio 0,926): os rostos do mural ficam acima
  heroTreatment: "/media/tratamentos/hero-mario-tratamento.webp", // Mário a tratar um utente na marquesa, mural teal ("fOTO HERO MELHOR QUALIDADE", 1672×941)
  manualTherapy: "/media/tratamentos/terapia-manual.webp", // terapia manual na coxa, mural teal (IMG_7612)
  treatmentRoom: "/media/tratamentos/tratamento-sala.webp", // Mário a tratar um utente, mural teal (IMG_7622)
  treatmentAthletesMural: "/media/tratamentos/mario-tratamento.webp", // Mário a tratar um utente na marquesa, mural de atletas (IMG_7603, antigo hero)
  angelaDermato: "/media/tratamentos/angela-dermatofuncional.webp", // Angela com instrumentos em madeira (IMG_7641)
  iceBath: "/media/tratamentos/banheira-gelo-vazia.webp", // a banheira de gelo vazia, com a luz azul (IMG_7033, sem as barras pretas da captura)
  athletes: "/media/clientes/atletas.webp", // Mário com atletas no ginásio (IMG_7627)
  mario: "/media/equipa/mario-barroso.webp", // IMG_7678
  angela: "/media/equipa/angela-brazona.webp", // IMG_7660
  duo: "/media/equipa/mario-e-angela.webp", // IMG_7636
};

// Fotos do espaço usadas fora da galeria das instalações (essa tem fotos próprias, mais abaixo).
const space = {
  gym: "/media/espaco/ginasio.webp", // IMG_6880
  gymCorridor: "/media/espaco/ginasio-corredor.webp", // 1180×2096
  jerseys: "/media/espaco/camisolas.webp", // IMG_6905
  brandRoom: "/media/espaco/sala-fisio4you.webp", // IMG_6909
  assessmentRoom: "/media/espaco/sala-avaliacao.webp", // IMG_7664
  muralRoom: "/media/espaco/sala-mural.webp", // IMG_7667
};

const items: MediaItem[] = [
  {
    // Hero da home (sem vídeo, a pedido do cliente): a foto num cartão grande ao lado do título (4:5 no telemóvel; no
    // desktop a altura do painel). O ponto de foco (--media-pos no HomePage) segue o Mário, à direita e em cima.
    id: "hero",
    type: "image",
    src: photo.heroCard,
    ratio: "4/5",
    // Recorte preso em cima (a cabeça do Mário está rente ao topo da foto) e puxado para a direita, para o seguir
    position: "68% 0%",
    alt: { pt: "Mário Barroso, fisioterapeuta, a fazer terapia manual na perna de um utente deitado na marquesa", en: "Mário Barroso, physiotherapist, giving manual therapy to the leg of a patient lying on the couch" },
    brief: "Mário a tratar um utente na marquesa, com o mural de atletas atrás (IMG_7603, escolhida pelo cliente).",
  },
  {
    id: "gym",
    type: "image",
    src: space.gym,
    ratio: "3/4",
    alt: { pt: "Ginásio de reabilitação da Fisio4you, com máquinas de força e iluminação hexagonal", en: "The Fisio4you rehabilitation gym, with strength machines and hexagonal lighting" },
    brief: "Ginásio de reabilitação com a iluminação hexagonal (cartão do ginásio na página da musculoesquelética).",
    position: "50% 45%",
  },
  // Instalações (página Sobre): as versões editadas das fotos do espaço (soltas em /Fotos; entraram a 30/10/2026).
  // `ratio` é o original, para o lightbox as mostrar inteiras; o `position` guarda o foco do recorte. As que aparecem,
  // e por que ordem, estão em `about.galleryPhotos` (content/pt.ts); as outras ficam registadas para uso futuro.
  ...[
    { file: "ginasio", ratio: "16/9", position: "50% 50%", pt: "Vista geral do ginásio de reabilitação, com iluminação hexagonal, máquinas de força e kettlebells", en: "Overview of the rehabilitation gym, with hexagonal lighting, strength machines and kettlebells" }, // Foto heroe.png
    { file: "ginasio-corredor", ratio: "9/16", position: "50% 55%", pt: "Vista ao longo do ginásio de reabilitação, com passadeiras e parede de camisolas", en: "View along the rehabilitation gym, with treadmills and a wall of shirts" },
    { file: "sala-fisio4you", ratio: "3/4", position: "50% 50%", pt: "Sala com o logótipo Fisio4you na parede de pedra, mesa de vidro e plantas", en: "Room with the Fisio4you logo on a stone wall, a glass table and plants" },
    { file: "corredor-mural", ratio: "9/16", position: "50% 55%", pt: "Corredor de entrada com mural desportivo e a frase «A lesão é uma oportunidade de mudança»", en: "Entrance corridor with a sports mural reading “Injury is an opportunity for change”" },
    { file: "gabinetes", ratio: "9/16", position: "50% 70%", pt: "Zona de tratamento com marquesas separadas por cortinas", en: "Treatment area with couches separated by curtains" },
    { file: "sala-tratamento", ratio: "9/16", position: "50% 65%", pt: "Sala de tratamento com marquesa, equipamento de fisioterapia e mural de futebol a preto e branco", en: "Treatment room with a couch, physiotherapy equipment and a black-and-white football mural" },
    { file: "ginasio-maquinas", ratio: "9/16", position: "50% 40%", pt: "Ginásio de reabilitação com máquinas de força, kettlebells e iluminação hexagonal", en: "Rehabilitation gym with strength machines, kettlebells and hexagonal lighting" },
    { file: "camisolas", ratio: "3/4", position: "50% 45%", pt: "Parede de camisolas desportivas assinadas no ginásio", en: "Wall of signed sports shirts in the gym" },
  ].map<MediaItem>((p) => ({
    id: `clinic-${p.file}`,
    type: "image",
    src: `/media/instalacoes/${p.file}.webp`,
    ratio: p.ratio as MediaRatio,
    alt: { pt: p.pt, en: p.en },
    brief: "Instalações: salas, ginásio, equipamento.",
    position: p.position,
  })),
  {
    id: "brand-room",
    type: "image",
    src: space.brandRoom,
    ratio: "3/2",
    alt: { pt: "Sala da Fisio4you com o logótipo na parede", en: "Fisio4you room with the logo on the wall" },
    brief: "Sala com o logótipo.",
    position: "50% 58%",
  },
  {
    id: "athletes",
    type: "image",
    src: photo.athletes,
    ratio: "3/2",
    alt: { pt: "Mário Barroso com três atletas no ginásio da Fisio4you", en: "Mário Barroso with three athletes in the Fisio4you gym" },
    brief: "Mário com clientes/atletas na clínica (secção de avaliações da home).",
    position: "40% 30%",
  },
  // Atletas profissionais com o Mário (secção «A confiança de quem joga…» da home). Declan Rice no ginásio (confirmado 25/11).
  { id: "pro-maddison", type: "image", src: "/media/clientes/maddison.webp", ratio: "3/4", position: "50% 28%", brief: "Atletas profissionais (home).",
    alt: { pt: "Mário Barroso com o futebolista James Maddison", en: "Mário Barroso with footballer James Maddison" } },
  { id: "pro-maguire", type: "image", src: "/media/clientes/maguire.webp", ratio: "4/5", position: "50% 30%", brief: "Atletas profissionais (home).",
    alt: { pt: "Mário Barroso com o futebolista Harry Maguire", en: "Mário Barroso with footballer Harry Maguire" } },
  { id: "pro-gym", type: "image", src: "/media/clientes/atleta-ginasio.webp", ratio: "4/5", position: "50% 35%", brief: "Atletas profissionais (home).",
    alt: { pt: "Mário Barroso com o futebolista Declan Rice", en: "Mário Barroso with footballer Declan Rice" } },
  { id: "pro-portimao", type: "image", src: "/media/clientes/campeoes-portimao.webp", ratio: "3/4", position: "50% 45%", brief: "Atletas profissionais (home).",
    alt: { pt: "Mário Barroso com a equipa do Portimonense e o troféu", en: "Mário Barroso with the Portimonense team and the trophy" } },
  {
    id: "jerseys",
    type: "image",
    src: space.jerseys,
    ratio: "3/2",
    alt: { pt: "Parede de camisolas desportivas assinadas no ginásio da Fisio4you", en: "Wall of signed sports shirts in the Fisio4you gym" },
    brief: "Camisolas assinadas (colagem da secção de vantagens, home).",
    position: "50% 45%",
  },
  {
    id: "about-hero",
    type: "image",
    src: photo.duo,
    ratio: "4/5",
    alt: { pt: "Mário Barroso, fisioterapeuta, e Angela Brazona, terapeuta corporal, fundadores da Fisio4you", en: "Mário Barroso, physiotherapist, and Angela Brazona, body therapist, founders of Fisio4you" },
    brief: "O Mário e a Angela juntos.",
    position: "50% 30%",
  },
  {
    id: "service-msk",
    type: "image",
    src: photo.treatmentRoom,
    ratio: "4/5",
    alt: { pt: "Mário Barroso a fazer terapia manual a um utente deitado na marquesa", en: "Mário Barroso giving manual therapy to a patient lying on the couch" },
    brief: "Terapia manual num desportista.",
    position: "50% 50%",
  },
  {
    // Foto das «Técnicas de tratamento» da musculoesquelética, enviada pelo cliente a 10/11/2026 (3024×4032, exportada a 1800×2400).
    id: "techniques-msk",
    type: "image",
    src: "/media/tratamentos/mario-terapia-coxa.webp",
    ratio: "3/4",
    alt: { pt: "Mário Barroso, fisioterapeuta, a fazer terapia manual na coxa de um utente", en: "Mário Barroso, physiotherapist, giving manual therapy to a patient's thigh" },
    brief: "Técnicas de tratamento: o Mário a fazer terapia manual na coxa.",
    position: "50% 40%",
  },
  // Fotos por técnica (sessão nova do Mário, 16/11/2026): a foto presa ao topo troca com a técnica que está a ser lida
  {
    id: "technique-epte",
    type: "image",
    src: "/media/tratamentos/mario-epte-ecografia.webp",
    ratio: "3/4",
    alt: { pt: "Mário Barroso a observar no ecógrafo o tendão de um utente, com a sonda no joelho", en: "Mário Barroso checking a patient's tendon on the ultrasound screen, probe on the knee" },
    brief: "EPTE: o Mário a guiar-se pela ecografia.",
    position: "40% 50%",
  },
  {
    id: "technique-neuromodulacao",
    type: "image",
    src: "/media/tratamentos/mario-neuromodulacao-ecoguiada.webp",
    ratio: "3/4",
    alt: { pt: "Mário Barroso com a sonda do ecógrafo na perna de um utente, a acompanhar a imagem no ecrã", en: "Mário Barroso holding the ultrasound probe on a patient's leg while watching the screen" },
    brief: "Neuromodulação ecoguiada: sonda e ecrã do ecógrafo.",
    position: "45% 50%",
  },
  {
    id: "technique-fotobiomodulacao",
    type: "image",
    src: "/media/tratamentos/fotobiomodulacao-joelho.webp",
    ratio: "3/4",
    alt: { pt: "Aparelho de fotobiomodulação com luz vermelha colocado no joelho de um utente", en: "Photobiomodulation device with red light strapped to a patient's knee" },
    brief: "Fotobiomodulação: luz vermelha no joelho.",
    position: "50% 55%",
  },
  {
    // Cartão da musculoesquelética (home e Serviços): o antigo hero. Foto vertical recortada na horizontal; com o foco a
    // 55% da altura, em 16:9, 3:2 e 5:4 a faixa fica entre o rosto e as mãos do Mário e os rostos do mural (17% de cima)
    // ficam sempre de fora.
    id: "msk-card",
    type: "image",
    src: photo.treatmentAthletesMural,
    ratio: "3/2",
    alt: { pt: "Mário Barroso, fisioterapeuta, a fazer terapia manual a um utente deitado na marquesa", en: "Mário Barroso, physiotherapist, giving manual therapy to a patient lying on the couch" },
    brief: "Cartão da fisioterapia musculoesquelética: o Mário a tratar um utente (o antigo hero, escolhido pelo cliente).",
    position: "50% 55%",
  },
  {
    id: "service-dermato",
    type: "image",
    src: photo.angelaDermato,
    ratio: "4/5",
    alt: { pt: "Angela Brazona, terapeuta corporal, com instrumentos de massagem em madeira", en: "Angela Brazona, body therapist, holding wooden massage tools" },
    brief: "Fisioterapeuta da área dermatofuncional.",
    position: "50% 30%",
  },
  {
    // Não há (ainda) foto da ecografia: entra a sala de avaliação, onde ela acontece.
    id: "service-eco",
    type: "image",
    // Foto da sessão de 16/11/2026 (IMG_8445, recortada para deixar o mural de jogadores de fora)
    src: "/media/tratamentos/ecografia.webp",
    ratio: "3/4",
    alt: { pt: "Mário Barroso a fazer uma ecografia ao joelho de um utente, com a imagem no ecrã do ecógrafo", en: "Mário Barroso performing an ultrasound scan of a patient's knee, with the image on the scanner screen" },
    brief: "Mário com a sonda do ecógrafo, ecrã visível (IMG_8445).",
    position: "50% 45%",
  },
  {
    id: "service-gym",
    type: "image",
    src: space.gymCorridor,
    ratio: "4/5",
    alt: { pt: "Ginásio de reabilitação com passadeiras, equipamento e parede de camisolas", en: "Rehabilitation gym with treadmills, equipment and a wall of shirts" },
    brief: "Ginásio de 100 m² em plano aberto.",
    position: "50% 72%",
  },
  {
    id: "service-recovery",
    type: "image",
    src: photo.iceBath,
    ratio: "4/5",
    alt: { pt: "Banheira de gelo da Fisio4you, numa sala de azulejos escuros com luz azul", en: "The Fisio4you ice bath, in a dark-tiled room with blue lighting" },
    brief: "Banheira de gelo, vazia (cartão da crioterapia e visita à clínica).",
    // Foto alta (9:16): o recorte assenta em baixo, na banheira, com um pouco da luz azul do teto
    position: "50% 80%",
  },
  // Capítulos das páginas de serviço
  {
    id: "manual-therapy",
    type: "image",
    src: photo.manualTherapy,
    ratio: "4/5",
    alt: { pt: "Mário Barroso a fazer terapia manual na perna de um utente", en: "Mário Barroso giving manual therapy to a patient's leg" },
    brief: "Terapia manual na musculoesquelética (IMG_7612).",
    position: "50% 60%",
  },
  {
    id: "dermato-tools",
    type: "image",
    src: "/media/tratamentos/instrumentos-madeira.webp",
    ratio: "4/5",
    alt: { pt: "Angela Brazona a mostrar instrumentos de massagem em madeira, em primeiro plano", en: "Angela Brazona showing wooden massage tools, in the foreground" },
    brief: "Cicatrizes na dermatofuncional: os instrumentos em primeiro plano (IMG_7656). Trocar por uma foto de tratamento quando houver.",
  },
  // Páginas de serviço: só fotos de tratamentos (a pedido do cliente, nada de fotos do ginásio no topo). Sem foto
  // dentro do título (saiu a pedido do cliente); a foto larga logo abaixo do título é a 2:1.
  {
    id: "wide-msk",
    type: "image",
    // Topo ao lado do título: volta a foto inicial do serviço (IMG_7622), vertical, a pedido do utilizador (16/11/2026)
    src: photo.treatmentRoom,
    ratio: "3/4",
    alt: { pt: "Mário Barroso a fazer terapia manual a um utente deitado na marquesa", en: "Mário Barroso giving manual therapy to a patient lying on the couch" },
    brief: "Topo da musculoesquelética: as mãos do Mário no utente, na marquesa.",
    position: "50% 50%",
  },
  {
    // Painel da musculoesquelética na secção das duas áreas, no lugar da «Foto hero» (1672×941), que ficava mole no
    // recorte alto (pedido do utilizador, 10/11/2026): recorte apertado da IMG_7622 (x 0–2570, y 1428–4855 do original
    // 4284×5712), da cabeça do Mário aos pés, exportado a 1800×2400 em WebP 88. O foco a 40% / 35% mantém a cara e as mãos.
    id: "area-msk",
    type: "image",
    src: "/media/tratamentos/mario-tratamento-marquesa.webp",
    ratio: "3/4",
    alt: { pt: "Mário Barroso, fisioterapeuta, a fazer terapia manual na perna de um utente deitado na marquesa", en: "Mário Barroso, physiotherapist, giving manual therapy to the leg of a patient lying on the couch" },
    brief: "Musculoesquelética nas duas áreas: o Mário a tratar um utente, mural teal.",
    position: "40% 35%",
  },
  // Cartões «Também na Fisio4you» (fim das páginas de serviço): exportados em alta qualidade a partir dos originais
  // (2000×2667, WebP 88) e servidos a qualidade 90, porque a «Foto hero» (1672×941) ficava mole no recorte do cartão.
  {
    // Na página da dermatofuncional: o Mário em terapia manual, mural teal (IMG_7612). No cartão quase quadrado do
    // desktop, o foco a 60% da altura apanha da cara às mãos na perna do utente.
    id: "related-msk",
    type: "image",
    src: "/media/tratamentos/cartao-musculoesqueletica.webp",
    ratio: "3/4",
    alt: { pt: "Mário Barroso, fisioterapeuta, a fazer terapia manual na perna de um utente", en: "Mário Barroso, physiotherapist, giving manual therapy to a patient's leg" },
    brief: "Cartão da musculoesquelética no fim da página da dermatofuncional.",
    position: "50% 60%",
  },
  {
    // Na página da musculoesquelética: a Angela com os instrumentos (IMG_7654; a foto dos painéis é outra).
    // Foto vertical em recortes largos: o foco a 28% da altura mantém a cara e os instrumentos.
    id: "related-dermato",
    type: "image",
    src: "/media/tratamentos/cartao-dermatofuncional.webp",
    ratio: "3/4",
    alt: { pt: "Angela Brazona, terapeuta corporal, a mostrar instrumentos de massagem em madeira", en: "Angela Brazona, body therapist, showing wooden massage tools" },
    brief: "Cartão da dermatofuncional no fim da página da musculoesquelética.",
    position: "50% 28%",
  },
  {
    id: "wide-dermato",
    type: "image",
    src: "/media/tratamentos/dermato-vacuo.webp", // IMG_8349 (16/11/2026): a terapeuta com o aparelho de sucção, o tratamento que melhor mostra o serviço
    ratio: "3/4",
    position: "50% 45%",
    alt: { pt: "Terapeuta da Fisio4you a aplicar um aparelho de sucção numa utente deitada na marquesa", en: "Fisio4you therapist applying a suction device to a patient lying on the couch" },
    brief: "Foto do hero da dermatofuncional, inteira (3:4) ao lado do título: a Angela com os instrumentos em madeira.",
  },
  {
    id: "team-mario",
    type: "image",
    src: photo.mario,
    ratio: "4/5",
    alt: { pt: "Retrato de Mário Barroso", en: "Portrait of Mário Barroso" },
    brief: "Retrato do Mário.",
    position: "50% 25%",
  },
  {
    id: "team-angela",
    type: "image",
    src: photo.angela,
    ratio: "4/5",
    alt: { pt: "Retrato de Angela Brazona", en: "Portrait of Angela Brazona" },
    brief: "Retrato da Angela.",
    position: "50% 25%",
  },
  {
    id: "team-ivan",
    type: "image",
    src: "/media/equipa/ivan-sebastiao-retrato.webp", // IMG_8719 (25/11/2026), pasta «Ivan Sebastião»
    ratio: "4/5",
    alt: { pt: "Retrato de Ivan Sebastião", en: "Portrait of Ivan Sebastião" },
    brief: "Retrato do Ivan, osteopata.",
    position: "50% 25%",
  },
  // Faixa de fotos da home: fotos boas que não aparecem em mais nenhum sítio do site (verticais, recortadas a 3:4)
  ...[
    { id: "strip-pressotherapy", src: "/media/clientes/pressoterapia.webp", pt: "Utente a descansar na marquesa com as botas de pressoterapia", en: "Patient resting on a couch in compression therapy boots" }, // IMG_7596
    { id: "strip-rack", src: "/media/espaco/rack.webp", pt: "Rack de força com discos de peso no ginásio de reabilitação", en: "Strength rack with weight plates in the rehabilitation gym" }, // 1180×2096
    { id: "strip-duo-gym", src: "/media/equipa/mario-e-angela-ginasio.webp", pt: "Mário Barroso e Angela Brazona no ginásio da Fisio4you, sob a iluminação hexagonal", en: "Mário Barroso and Angela Brazona in the Fisio4you gym, under the hexagonal lighting" },
    { id: "strip-angela", src: "/media/tratamentos/angela-instrumentos.webp", pt: "Angela Brazona a mostrar instrumentos de massagem em madeira", en: "Angela Brazona showing wooden massage tools" }, // IMG_7654
    { id: "strip-mural", src: space.muralRoom, pt: "Sala de tratamento com mural em tons de azul e dourado", en: "Treatment room with a blue and gold mural" },
    { id: "strip-cards", src: "/media/espaco/cartoes.webp", pt: "Cartões de visita da Fisio4you ao lado de um difusor de aroma", en: "Fisio4you business cards next to a reed diffuser" }, // IMG_6881
    { id: "strip-gym", src: "/media/espaco/ginasio-kettlebells.webp", pt: "Ginásio de reabilitação com kettlebells, máquinas de força e iluminação hexagonal", en: "Rehabilitation gym with kettlebells, strength machines and hexagonal lighting" }, // 1180×2096
  ].map<MediaItem>((p) => ({
    id: p.id,
    type: "image",
    src: p.src,
    ratio: "3/4",
    alt: { pt: p.pt, en: p.en },
    brief: "Faixa de fotos da home.",
  })),
  // Dermatofuncional: sessão fotográfica de 16/11/2026 (Fotos/Angela, IMG_80xx–83xx), uma foto por tratamento no guia
  // (CareGuide) (o topo usa a IMG_8349). Exportadas a 1800 px de largura máx., WebP 86.
  ...[
    { id: "care-pos-parto", file: "dermato-pos-parto", pos: "50% 45%", pt: "Terapeuta a trabalhar a parede abdominal de uma utente deitada na marquesa", en: "Therapist working on the abdominal wall of a patient lying on the couch" },
    { id: "care-drenagem", file: "dermato-drenagem", pos: "50% 55%", pt: "Drenagem linfática manual na perna de uma utente", en: "Manual lymphatic drainage on a patient's leg" },
    { id: "care-pos-operatorio", file: "dermato-pos-operatorio", pos: "50% 55%", pt: "Técnica manual suave no abdómen de uma utente", en: "Gentle manual technique on a patient's abdomen" },
    { id: "care-lipedema", file: "dermato-manual", pos: "50% 50%", pt: "Manobras manuais com luvas na perna de uma utente", en: "Gloved manual techniques on a patient's leg" },
    { id: "care-remodelacao", file: "dermato-madeira", pos: "50% 55%", pt: "Terapeuta a usar um instrumento de madeira na perna de uma utente", en: "Therapist using a wooden tool on a patient's leg" },
    { id: "care-gordura-celulite-flacidez", file: "dermato-gordura", pos: "50% 50%", pt: "Terapeuta a trabalhar manualmente a anca e o flanco de uma utente deitada", en: "Therapist working manually on the hip and flank of a patient lying down" }, // IMG_8393
    { id: "care-massagem-terapeutica", file: "dermato-massagem-costas", pos: "50% 60%", pt: "Massagem terapêutica nas costas de uma utente deitada de barriga para baixo", en: "Therapeutic massage on the back of a patient lying face down" }, // IMG_8334
  ].map<MediaItem>((p) => ({
    id: p.id,
    type: "image",
    src: `/media/tratamentos/${p.file}.webp`,
    ratio: "3/4",
    position: p.pos,
    alt: { pt: p.pt, en: p.en },
    brief: "Dermatofuncional (sessão de 16/11/2026).",
  })),
  // Ainda em falta (não aparecem no site enquanto `src` for null)
  {
    id: "eco-photo",
    type: "image",
    src: null,
    ratio: "4/5",
    alt: { pt: "Fisioterapeuta a realizar ecografia músculo-esquelética", en: "Physiotherapist performing a musculoskeletal ultrasound" },
    brief: "Fisioterapeuta com a sonda do ecógrafo, ecrã visível (substitui a sala de avaliação em service-eco).",
  },
  {
    id: "recovery-ice-person",
    type: "image",
    src: "/media/tratamentos/banheira-gelo.webp",
    ratio: "4/5",
    alt: { pt: "Utente dentro da banheira de gelo, com o polegar para cima, sob a luz azul", en: "A client in the ice bath giving a thumbs up, under blue lighting" },
    brief: "Banheira de gelo com uma pessoa (página Recovery).",
    position: "35% 45%",
  },
  {
    // Topo da página Recovery: utente com as botas de pressoterapia (IMG_7596), a pedido do utilizador (25/11/2026)
    id: "recovery-hero",
    type: "image",
    src: "/media/clientes/pressoterapia.webp",
    ratio: "4/5",
    alt: { pt: "Utente a descansar na marquesa com as botas de pressoterapia", en: "Patient resting on a couch in compression therapy boots" },
    brief: "Topo da página Recovery.",
    position: "50% 50%",
  },
  {
    // Segunda foto do painel das sessões: o Mário a massajar as pernas de um atleta (IMG_7622)
    id: "recovery-panel",
    type: "image",
    src: photo.treatmentRoom,
    ratio: "3/4",
    alt: { pt: "Mário Barroso a fazer massagem às pernas de um atleta deitado na marquesa", en: "Mário Barroso massaging the legs of an athlete lying on the couch" },
    brief: "Painel das sessões Recovery.",
    position: "45% 55%",
  },
  {
    // Cartão da massagem desportiva: as mãos do Mário na coxa do utente (IMG_7612)
    id: "recovery-massage",
    type: "image",
    src: photo.manualTherapy,
    ratio: "4/5",
    alt: { pt: "Massagem desportiva na coxa de um utente", en: "Sports massage on a patient's thigh" },
    brief: "Massagem desportiva (página Recovery).",
    position: "50% 82%",
  },
  {
    id: "recovery-sauna",
    type: "image",
    src: null,
    ratio: "4/5",
    alt: { pt: "Sauna da Fisio4you", en: "Fisio4you sauna" },
    brief: "Sauna.",
  },
];

export const media: Record<string, MediaItem> = Object.fromEntries(items.map((i) => [i.id, i]));
export const mediaList = items;

const videoList: VideoItem[] = [
  {
    id: "video-mario",
    src: "/media/video/mario-novo-espaco.mp4",
    poster: "/media/video/mario-novo-espaco.webp",
    duration: "1:02",
    name: { pt: "Mário Barroso", en: "Mário Barroso" },
    caption: { pt: "O novo espaço", en: "The new space" },
  },
  {
    id: "video-angela",
    src: "/media/video/angela-brazona.mp4",
    poster: "/media/video/angela-brazona.webp",
    duration: "1:16",
    name: { pt: "Angela Brazona", en: "Angela Brazona" },
    caption: { pt: "Saúde da mulher", en: "Women's health" },
  },
  {
    id: "video-pedro",
    src: "/media/video/pedro-senra.mp4",
    poster: "/media/video/pedro-senra.webp",
    duration: "0:27",
    name: { pt: "Pedro Senra", en: "Pedro Senra" },
    caption: { pt: "Cliente", en: "Client" },
  },
  {
    id: "video-circuito",
    src: "/media/video/circuito-recuperacao.mp4",
    poster: "/media/video/circuito-recuperacao-capa-passadeira.webp", // capa enviada pelo cliente (Fotos/capa video circuito de recuperacao.png), início do vídeo
    duration: "0:48",
    name: { pt: "Circuito de recuperação", en: "Recovery circuit" },
    caption: { pt: "Treino, pressoterapia e banheira de gelo", en: "Training, compression boots and ice bath" },
  },
  {
    id: "video-mario-mensagem",
    src: "/media/video/mario-mensagem.mp4",
    poster: "/media/video/mario-mensagem.webp",
    duration: "0:34",
    name: { pt: "Mário Barroso", en: "Mário Barroso" },
    caption: { pt: "Uma mensagem do Mário", en: "A message from Mário" },
  },
];

export const videos: Record<string, VideoItem> = Object.fromEntries(videoList.map((v) => [v.id, v]));

/** Vídeo já no idioma da página (dados simples, para passar a componentes de cliente). */
export type VideoData = Omit<VideoItem, "name" | "caption"> & { name: string; caption: string };

export function videoFor(id: string, locale: Locale): VideoData {
  const v = videos[id];
  if (!v) throw new Error(`Vídeo "${id}" não existe em content/media.ts`);
  return { ...v, name: v.name[locale], caption: v.caption[locale] };
}

/** Faixa de fotos em movimento (home): fotos boas e pouco vistas no resto do site, a alternar pessoas e espaço.
 *  Todas verticais 3:4, como os cartões. A sala do mural só aparece aqui. A banheira de gelo saiu
 *  a pedido do cliente (30/10/2026). */
export const photoStrip = [
  "strip-pressotherapy", // utente com as botas de pressoterapia
  "strip-rack", // rack de força
  "strip-duo-gym", // Mário e Angela no ginásio
  "strip-mural", // sala com o mural azul e dourado
  "strip-angela", // Angela com os instrumentos em madeira
  "strip-cards", // cartões e difusor
  "strip-gym", // ginásio com kettlebells e iluminação hexagonal
];

/** Post do Instagram na secção "A clínica no Instagram" (home). A capa é /media/instagram/<code>.webp. */
export type InstagramPost = { code: string; alt: { pt: string; en: string } };

// Capas: capturas dos posts enviadas pelo cliente (≈280 px de largura, em /Fotos/<code>.png), sem o ícone de reel
// do canto e ampliadas 2x. Ficam algo moles em ecrãs de alta densidade: trocar por capas maiores quando houver.
const instagramList: InstagramPost[] = [
  {
    code: "Dbk4X0NsOEt",
    alt: { pt: "Reel «Testes físicos»: atleta durante um teste no ginásio da clínica", en: "“Physical tests” reel: an athlete doing a test in the clinic gym" },
  },
  {
    code: "DWCF7KbjB65",
    alt: { pt: "Reel «Expectativa de um paciente que vem à fisioterapia»: utente a entrar na clínica", en: "“What a patient expects from physiotherapy” reel: a patient walking into the clinic" },
  },
  {
    code: "DXADiDvjD1s",
    alt: { pt: "Fisioterapeuta a tratar o pescoço de um utente deitado na marquesa", en: "Physiotherapist treating the neck of a patient lying on a treatment couch" },
  },
  {
    code: "DV9KNrbDFi-",
    alt: { pt: "Fisioterapeuta a avaliar um utente deitado na marquesa, em frente a um painel da Fisio4you", en: "Physiotherapist assessing a patient lying on a treatment couch, in front of a Fisio4you banner" },
  },
];

export type InstagramPostData = { code: string; url: string; cover: string; alt: string };

export function instagramFor(locale: Locale): InstagramPostData[] {
  return instagramList.map((p) => ({
    code: p.code,
    url: `https://www.instagram.com/p/${p.code}/`,
    cover: `/media/instagram/${p.code}.webp`,
    alt: p.alt[locale],
  }));
}

/**
 * Imagem de partilha (1200×630, PNG): fundo branco com o logótipo a cores ao centro (pedido do utilizador,
 * 10/11/2026). O logótipo ocupa 600 px do quadrado central de 630 px, que é o que o WhatsApp mostra nas
 * pré-visualizações pequenas; em PNG para não esborratar as letras finas. Ao trocar a imagem, mudar o nome do
 * ficheiro: o WhatsApp e o Facebook guardam a pré-visualização pelo URL.
 */
export const ogCover: string | null = "/media/og-capa-rp.png";
