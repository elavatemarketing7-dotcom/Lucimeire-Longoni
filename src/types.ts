export interface Question {
  id: number;
  text: string;
  options: {
    key: string;
    text: string;
    weight?: string;
  }[];
}

export interface QuizState {
  currentQuestionIndex: number;
  answers: { [questionId: number]: string };
  isFinished: boolean;
  isAnalyzing: boolean;
  selectedPath: 'quiz' | 'direct' | null;
}

export const EXPERT_INFO = {
  name: "Dra. Lucimeire Longoni",
  title: "Especialista em Harmonização Facial",
  location: "S. J. dos Quatro Marcos - MT",
  whatsappUrl: "https://api.whatsapp.com/send/?phone=5565999653079&text=Ol%C3%A1%20Dra.%20Lucimeire,%20gostaria%20de%20agendar%20uma%20avalia%C3%A7%C3%A3o%20personalizada%20de%20Harmoniza%C3%A7%C3%A3o%20Facial.&type=phone_number&app_absent=0",
  instagramUrl: "https://www.instagram.com/dralucimeirelongoni/reels/",
  photos: {
    primary: "https://i.imgur.com/wKp8dPm.png",
    secondary: "https://i.imgur.com/bkZGhLC.png",
  },
  videoThumb: "https://i.imgur.com/bkZGhLC.png", // fallback thumbnail
  videoUrl: "https://i.imgur.com/QUm6oIG.mp4" // Direct mp4 link
};

export const QUIZ_QUESTIONS: Question[] = [
  {
    id: 1,
    text: "Qual é o seu principal objetivo com a Harmonização Facial?",
    options: [
      { key: "A", text: "Atenuar linhas de expressão e rugas (olhar descansado e jovial)" },
      { key: "B", text: "Devolver o volume perdido com o tempo (efeito lifting natural)" },
      { key: "C", text: "Realçar contornos faciais (mandíbula, queixo, maçãs do rosto)" },
      { key: "D", text: "Melhorar a qualidade da pele (hidratação profunda e viço radiante)" }
    ]
  },
  {
    id: 2,
    text: "O que mais te preocupa ao pensar em realizar um procedimento estético?",
    options: [
      { key: "A", text: "Ficar com um resultado artificial ou exagerado" },
      { key: "B", text: "Sentir dor ou desconforto durante a aplicação" },
      { key: "C", text: "Não saber exatamente o que precisa ser melhorado" },
      { key: "D", text: "A segurança e a procedência dos produtos utilizados" }
    ]
  },
  {
    id: 3,
    text: "Você já realizou algum procedimento estético injetável antes?",
    options: [
      { key: "A", text: "Sim, realizo procedimentos estéticos regularmente" },
      { key: "B", text: "Sim, mas já faz bastante tempo" },
      { key: "C", text: "Nunca fiz, seria a minha primeira experiência" }
    ]
  },
  {
    id: 4,
    text: "Qual é a sua faixa etária? (Ajuda a entender a produção natural de colágeno)",
    options: [
      { key: "A", text: "Menos de 30 anos" },
      { key: "B", text: "Entre 30 e 45 anos" },
      { key: "C", text: "Entre 46 e 60 anos" },
      { key: "D", text: "Mais de 60 anos" }
    ]
  },
  {
    id: 5,
    text: "Qual é o seu período ideal de preferência para atendimento?",
    options: [
      { key: "A", text: "Período da Manhã (segunda a sexta)" },
      { key: "B", text: "Período da Tarde (segunda a sexta)" },
      { key: "C", text: "Gostaria de verificar horários flexíveis/especiais" }
    ]
  }
];

export const GALLERY_BEFORE_AFTER = [
  "https://i.imgur.com/GZARtNS.png",
  "https://i.imgur.com/KkJ29gg.png",
  "https://i.imgur.com/aUfh7cL.png",
  "https://i.imgur.com/6UzyjnC.png",
  "https://i.imgur.com/QgLpqjZ.png",
  "https://i.imgur.com/Z71aj5a.png",
  "https://i.imgur.com/s2Q75s1.png",
  "https://i.imgur.com/rvk50pq.png",
  "https://i.imgur.com/TZAtehi.png"
];

export const GALLERY_LOVE_HARMONY = [
  "https://i.imgur.com/CczNif9.png",
  "https://i.imgur.com/BdcNmN9.png",
  "https://i.imgur.com/gQJl0k4.png",
  "https://i.imgur.com/h13mZTq.png",
  "https://i.imgur.com/kMhfGAf.png"
];

export const PATIENT_REVIEWS = [
  "https://i.imgur.com/5Bk8pRi.png",
  "https://i.imgur.com/Z1IhwwW.png",
  "https://i.imgur.com/72mWA28.png",
  "https://i.imgur.com/qZAewRg.png"
];

export const TRUST_CARDS = [
  {
    title: "Avaliação Honesta e Individualizada",
    description: "Cada rosto é único. Meus planos de tratamento são desenhados para respeitar sua anatomia original, sem fórmulas prontas ou exageros."
  },
  {
    title: "Atendimento Direto e Exclusivo",
    description: "Do planejamento à aplicação e ao pós-procedimento imediato, você é acompanhada exclusivamente por mim em todas as etapas."
  },
  {
    title: "Clareza nos Resultados Esperados",
    description: "Alinhamento realista de expectativas. Você saberá exatamente o que cada técnica pode entregar para a sua beleza e autoconfiança."
  },
  {
    title: "Materiais de Altíssima Linha",
    description: "Uso exclusivo das marcas líderes mundiais em preenchedores e bioestimuladores de colágeno, garantindo máxima segurança e durabilidade."
  },
  {
    title: "Técnicas de Conforto Avançadas",
    description: "Protocolos otimizados com anestésicos de alta eficácia para proporcionar uma experiência extremamente confortável e tranquila."
  },
  {
    title: "Pós-Procedimento Atento",
    description: "Suporte contínuo pós-procedimento com acompanhamento direto, garantindo que você se sinta segura e amparada durante a sua recuperação."
  }
];

export const FAQS = [
  {
    question: "O resultado da Harmonização Facial fica artificial?",
    answer: "Absolutamente não. Meu método é focado na naturalidade. O objetivo é realçar seus traços mais belos e devolver o volume que o tempo atenuou, mantendo sua identidade e elegância intactas."
  },
  {
    question: "Quanto tempo dura o efeito dos procedimentos?",
    answer: "Varia de acordo com o produto utilizado. O ácido hialurônico costuma durar de 12 a 18 meses, enquanto os bioestimuladores de colágeno mantêm a pele firme por até 24 meses, dependendo do metabolismo individual."
  },
  {
    question: "Os procedimentos são doloridos?",
    answer: "Utilizo técnicas anestésicas locais de última geração e produtos que já contêm anestésico na sua formulação, tornando o procedimento altamente tolerável e, na maioria das vezes, totalmente indolor."
  },
  {
    question: "Como funciona a primeira avaliação?",
    answer: "É uma consulta presencial de 1 hora onde analiso detalhadamente suas proporções faciais, converso sobre seus objetivos, avalio a qualidade da pele e traço um planejamento fotográfico sob medida para você."
  }
];
