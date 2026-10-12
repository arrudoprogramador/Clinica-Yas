export interface Service {
  id: string;
  name: string;
  unit?: string;
  min: number;
  max: number;
}

export interface ServiceGroup {
  title: string;
  description: string;
  services: Service[];
}

export const serviceGroups: ServiceGroup[] = [
  {
    title: "Avaliação e prevenção",
    description: "Comece por uma avaliação ou explore cuidados preventivos.",
    services: [
      { id: "avaliacao", name: "Avaliação inicial / consulta", min: 100, max: 200 },
      { id: "profilaxia", name: "Profilaxia + aplicação de flúor", min: 150, max: 300 },
      { id: "raspagem", name: "Raspagem periodontal", unit: "por arcada", min: 200, max: 400 },
      { id: "selante", name: "Selante", unit: "por dente", min: 80, max: 150 },
    ],
  },
  {
    title: "Restaurações e estética",
    description: "Valores estimados por procedimento.",
    services: [
      { id: "resina", name: "Restauração de resina", unit: "1 a 3 faces", min: 180, max: 380 },
      { id: "anterior", name: "Restauração estética anterior", min: 250, max: 500 },
      { id: "faceta", name: "Faceta direta em resina", unit: "por dente", min: 400, max: 900 },
      { id: "clareamento-caseiro", name: "Clareamento caseiro", unit: "com moldeiras", min: 450, max: 850 },
      { id: "clareamento-clinica", name: "Clareamento de consultório", unit: "por sessão", min: 500, max: 950 },
    ],
  },
  {
    title: "Tratamentos",
    description: "O plano indicado é definido após avaliação profissional.",
    services: [
      { id: "canal", name: "Canal", unit: "anteriores e pré-molares", min: 500, max: 900 },
      { id: "extracao", name: "Extração simples", min: 200, max: 450 },
      { id: "siso", name: "Extração de siso simples", unit: "incluso / erupcionado", min: 350, max: 700 },
      { id: "placa", name: "Placa de bruxismo em acrílico", min: 450, max: 900 },
    ],
  },
];
