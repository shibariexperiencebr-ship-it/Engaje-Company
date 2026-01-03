import { Instagram, Linkedin, Facebook } from 'lucide-react';
import { NavItem, PillarItem, StepItem, SocialLink, FaqItem, TestimonialItem } from './types';

export const SITE_NAME = "Engaje Company";

export const NAV_ITEMS: NavItem[] = [
  { label: 'O Problema', href: '#hero' },
  { label: 'Pilares', href: '#pilares' },
  { label: 'Metodologia', href: '#trilha' },
  { label: 'Depoimentos', href: '#depoimentos' },
  { label: 'Dúvidas', href: '#faq' },
  { label: 'Consultoria', href: '#contato', isButton: true },
];

export const PILLARS: PillarItem[] = [
  {
    id: '01. GESTÃO',
    title: 'Delegue o Caos Digital',
    subtitle: 'Nós assumimos a "obra".',
    description: 'Enquanto você foca no faturamento, nossa equipe cuida de cada rachadura na sua vitrine 24h por dia.'
  },
  {
    id: '02. STATUS',
    title: 'Referência de Elite',
    subtitle: 'Sua marca respeitada.',
    description: 'Transformamos sua excelência técnica em uma marca que as pessoas respeitam, recomendam e sentem orgulho de consumir.'
  },
  {
    id: '03. ENTREGA',
    title: 'Diário da Obra',
    subtitle: 'Transparência total.',
    description: 'Acompanhe cada etapa da sua reforma digital — da fundação à vitrine — através do nosso Diário de Obra semanal.'
  }
];

export const STEPS: StepItem[] = [
  {
    step: '01',
    title: 'A FUNDAÇÃO | Otimização de Vitrine',
    description: 'Realizamos uma varredura técnica para estancar erros que hoje entregam seus clientes premium para a concorrência.'
  },
  {
    step: '02',
    title: 'A REFORMA | Fachada Digital',
    description: 'Construímos uma vitrine que elimina a necessidade de dar descontos; o cliente entende seu valor antes de perguntar o preço.'
  },
  {
    step: '03',
    title: 'A SINALIZAÇÃO | Posicionamento',
    description: 'Instalamos uma estrutura fixa (Enxoval) que educa e vende 24h por dia, sem te tornar escravo de postagens diárias.'
  },
  {
    step: '04',
    title: 'A VITRINE VIVA | Cerco Digital',
    description: 'Ativamos o Efeito de Gigantismo no seu bairro através de inteligência geográfica para tornar você a única opção lógica.'
  }
];

export const SOCIAL_LINKS: SocialLink[] = [
  { platform: 'Instagram', url: 'https://instagram.com/engajecompany', icon: Instagram },
  { platform: 'LinkedIn', url: 'https://linkedin.com/company/engajecompany', icon: Linkedin },
  { platform: 'Facebook', url: 'https://facebook.com/engajecompany', icon: Facebook },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: "Isso é apenas gestão de redes sociais?",
    answer: "Não. Gestão de redes sociais foca em 'postar'. Nós focamos em Arquitetura Comercial. Reestruturamos sua percepção de valor, copy de vendas, funil de atendimento e autoridade visual. O post é apenas a consequência, não a estratégia."
  },
  {
    question: "Meu negócio é B2B (vendo para empresas), funciona?",
    answer: "Perfeitamente. O decisor B2B pesquisa sua reputação antes de fechar contratos de alto valor. Se sua vitrine digital parece amadora, ele assume que sua entrega também será. Nossa metodologia blinda sua autoridade para negociações complexas."
  },
  {
    question: "Eu preciso aparecer e gravar vídeos todos os dias?",
    answer: "Não. Criamos o 'Enxoval Digital', uma estrutura fixa de conteúdos estratégicos que vendem por você. Você não vira refém do algoritmo. Trabalhamos a autoridade da marca, não apenas do influenciador."
  },
  {
    question: "Quanto tempo demora para ver resultados?",
    answer: "A percepção de autoridade é imediata após a 'Reforma da Fachada' (primeiros 30 dias). O aumento na qualificação dos leads costuma ocorrer dentro do primeiro ciclo trimestral de maturação da estratégia."
  },
  {
    question: "Por que o valor é 'mensal' e não um projeto único?",
    answer: "A construção de autoridade exige manutenção. O mercado muda, os algoritmos mudam e a concorrência se mexe. O contrato mensal garante a 'Engenharia de Execução' contínua, monitoramento da concorrência e ajustes de rota semanais."
  },
  {
    question: "Como funciona a exclusividade territorial?",
    answer: "Para garantir que você domine sua região, não atendemos seus concorrentes diretos num raio de atuação pré-definido enquanto o contrato estiver ativo. Você será o único com nossa metodologia no seu setor local."
  },
  {
    question: "E se eu não tiver tempo para aprovar conteúdos?",
    answer: "Nosso processo é industrial. Você aprova a linha editorial macro no início do mês em uma reunião de 30 minutos. O resto (roteiro, design, legenda, agendamento) é 100% responsabilidade nossa."
  }
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    name: "Ricardo M.",
    role: "Sócio-Diretor",
    company: "Construtora Vanguarda",
    content: "A gente era gigante no canteiro de obras, mas no Instagram parecia empresa de fundo de quintal. A Engaje não só arrumou a casa, como trouxe clientes que antes nem respondiam nossas propostas."
  },
  {
    name: "Dra. Juliana C.",
    role: "Proprietária",
    company: "Clínica Integrada",
    content: "Eu estava cansada de agências que pediam pra eu fazer dancinha. A equipe entendeu que eu vendo seriedade. Hoje minha agenda está lotada de pacientes particulares, sem depender de convênio."
  },
  {
    name: "Carlos E.",
    role: "CEO",
    company: "Logística Express",
    content: "O que me convenceu foi a organização. O 'Diário de Obra' semanal me deixa tranquilo. Eu não preciso cobrar, eles me entregam antes. Pararam de vender post e começaram a vender minha empresa."
  }
];