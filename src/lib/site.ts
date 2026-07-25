/**
 * Dados da clínica FICTÍCIA usada nesta página de demonstração.
 *
 * Nada aqui corresponde a um negócio real: o nome, a morada, os contactos,
 * a equipa e os testemunhos foram todos inventados para efeitos de portefólio.
 * Os contactos são deliberadamente não-funcionais (ver `contacto` abaixo).
 */

/** Link para o site do autor da demonstração. */
// TODO: substituir por https://…  quando o site do Miguel estiver online.
export const AUTOR = {
  nome: "Miguel Lopes",
  url: "#",
} as const;

export const clinica = {
  nome: "Boas Patas",
  nomeCompleto: "Clínica Veterinária Boas Patas",
  claim: "Clínica veterinária de bairro",
  localidade: "Alverca do Ribatejo",
  concelho: "Vila Franca de Xira",
  morada: "Rua das Oliveiras, 24 · 2615-123 Alverca do Ribatejo",
  desde: 2009,
  horario: [
    { dias: "Segunda a sexta", horas: "9h00 – 20h00" },
    { dias: "Sábado", horas: "9h00 – 13h00" },
    { dias: "Urgências", horas: "24 horas, por telefone" },
  ],
  /**
   * Contactos fictícios. Os botões nunca ligam nem enviam nada — abrem o aviso
   * de demonstração. O número usa o prefixo 210 000 000 precisamente por ser
   * reconhecível como marcador de posição.
   */
  contacto: {
    telefoneVisivel: "+351 210 000 000",
    whatsappVisivel: "+351 910 000 000",
    emailVisivel: "ola@boaspatas.demo",
  },
  redes: [
    { nome: "Instagram", handle: "@boaspatas.demo" },
    { nome: "Facebook", handle: "/boaspatas.demo" },
  ],
} as const;

export const numerosDeConfianca = [
  {
    valor: "16 anos",
    etiqueta: "a cuidar do bairro",
    detalhe: "Portas abertas desde 2009",
  },
  {
    valor: "+12 000",
    etiqueta: "animais acompanhados",
    detalhe: "Cães, gatos, aves e exóticos",
  },
  {
    valor: "9h – 20h",
    etiqueta: "horário alargado",
    detalhe: "Sem fechar à hora de almoço",
  },
  {
    valor: "24h",
    etiqueta: "linha de urgência",
    detalhe: "Falamos consigo a qualquer hora",
  },
] as const;

export type Servico = {
  id: string;
  titulo: string;
  descricao: string;
  icone: "estetoscopio" | "seringa" | "bisturi" | "urgencia" | "banho" | "chip";
};

export const servicos: Servico[] = [
  {
    id: "consultas",
    titulo: "Consultas",
    descricao:
      "Consulta sem pressas, com tempo para explicar tudo o que se passa e decidir consigo os próximos passos.",
    icone: "estetoscopio",
  },
  {
    id: "vacinacao",
    titulo: "Vacinação e desparasitação",
    descricao:
      "Plano de vacinas feito à medida da idade e da rotina do seu animal. Avisamos quando chega a altura.",
    icone: "seringa",
  },
  {
    id: "cirurgia",
    titulo: "Cirurgia",
    descricao:
      "Bloco próprio para esterilizações, dentisteria e cirurgia de tecidos moles, com anestesia monitorizada.",
    icone: "bisturi",
  },
  {
    id: "urgencias",
    titulo: "Urgências",
    descricao:
      "Linha aberta 24 horas. Atendemos ao telefone, orientamos e recebemos no próprio dia sempre que é preciso.",
    icone: "urgencia",
  },
  {
    id: "banhos",
    titulo: "Banhos e tosquia",
    descricao:
      "Banho, tosquia higiénica e corte de unhas com produtos suaves — e uma escovadela extra, que é de graça.",
    icone: "banho",
  },
  {
    id: "identificacao",
    titulo: "Microchip e passaporte",
    descricao:
      "Identificação eletrónica, registo no SIAC e passaporte para viajar sem sobressaltos.",
    icone: "chip",
  },
];

export const beneficios = [
  {
    titulo: "Aqui ao lado, sempre",
    descricao:
      "Somos a clínica do bairro. Vem a pé, estaciona à porta e conhece a equipa toda pelo nome.",
    icone: "casa" as const,
  },
  {
    titulo: "Conhecemos o seu animal",
    descricao:
      "A mesma equipa acompanha-o do primeiro dia. Nada de repetir a história inteira em cada visita.",
    icone: "coracao" as const,
  },
  {
    titulo: "Sem esperas intermináveis",
    descricao:
      "Marcações espaçadas e horário alargado. Em média, entra na consulta em menos de 10 minutos.",
    icone: "relogio" as const,
  },
  {
    titulo: "Acompanhamos depois",
    descricao:
      "Ligamos no dia seguinte a cada cirurgia e lembramos as vacinas por mensagem. Não fica sozinho.",
    icone: "telefone" as const,
  },
];

export const passos = [
  {
    numero: "01",
    titulo: "Marca em 1 minuto",
    descricao:
      "Escolhe o dia pelo formulário, por telefone ou por WhatsApp. Respondemos no mesmo dia útil.",
  },
  {
    numero: "02",
    titulo: "Traz o seu companheiro",
    descricao:
      "Sala de espera separada para gatos e cães, para que a visita comece calma. E há sempre um biscoito.",
  },
  {
    numero: "03",
    titulo: "Cuidamos e explicamos",
    descricao:
      "Observamos, mostramos o que encontrámos e enviamos-lhe o plano por escrito antes de sair.",
  },
];

export type MembroEquipa = {
  slug: "marta" | "tiago" | "rita";
  nome: string;
  cargo: string;
  bio: string;
  alt: string;
};

/** Equipa INVENTADA. As fotografias são de stock (Unsplash) e as pessoas
 *  retratadas não têm qualquer relação com estes nomes ou funções. */
export const equipa: MembroEquipa[] = [
  {
    slug: "marta",
    nome: "Dra. Marta Feliciano",
    cargo: "Diretora clínica · Medicina interna",
    bio: "Fundou a Boas Patas em 2009. Tem um fraquinho por gatos desconfiados e pela consulta demorada.",
    alt: "Fotografia de stock de uma médica de bata branca, ao ar livre, a sorrir.",
  },
  {
    slug: "tiago",
    nome: "Dr. Tiago Bandeira",
    cargo: "Cirurgia e ortopedia",
    bio: "Opera de manhã e liga a todos os donos ao fim da tarde. Diz que a parte difícil é sempre a espera.",
    alt: "Fotografia de stock de um médico de bata branca com estetoscópio ao pescoço.",
  },
  {
    slug: "rita",
    nome: "Dra. Rita Salgueiro",
    cargo: "Dermatologia e animais exóticos",
    bio: "Resolve comichões antigas e é a pessoa a quem o bairro traz coelhos, aves e um ou outro ouriço.",
    alt: "Fotografia de stock de uma profissional de saúde de farda azul-turquesa, a sorrir.",
  },
];

export type Testemunho = {
  texto: string;
  autor: string;
  contexto: string;
};

/** Testemunhos INVENTADOS — rotulados como exemplo em toda a interface. */
export const testemunhos: Testemunho[] = [
  {
    texto:
      "A Nala partiu uma unha a um domingo à noite. Atenderam o telefone, explicaram o que fazer e receberam-nos logo às 9h da manhã seguinte. Nunca mais mudei de clínica.",
    autor: "Sofia M.",
    contexto: "dona da Nala, uma podenga de 4 anos · Alverca",
  },
  {
    texto:
      "O Simba odiava sair de casa. Aqui há sala só para gatos e a Dra. Marta deu-lhe tempo para ele sair da caixa sozinho. Foi a primeira consulta sem drama em nove anos.",
    autor: "João P.",
    contexto: "dono do Simba, gato europeu · Vila Franca de Xira",
  },
  {
    texto:
      "Esterilizaram a Mel numa quinta-feira e ligaram-nos na sexta de manhã só para saber como tinha passado a noite. É esse cuidado que faz a diferença.",
    autor: "Carla e Rui",
    contexto: "donos da Mel, uma cadela de abrigo · Póvoa de Santa Iria",
  },
];

export const faqs = [
  {
    pergunta: "Quanto custa uma primeira consulta?",
    resposta:
      "A primeira consulta é 35 €, com 30 minutos reservados e sem custo extra por exame físico completo. Se for preciso avançar para análises ou tratamento, apresentamos sempre o orçamento antes de fazer seja o que for.",
  },
  {
    pergunta: "E se acontecer alguma coisa fora de horas?",
    resposta:
      "A nossa linha de urgência está aberta 24 horas por dia, todos os dias. Fala com um veterinário da equipa, que o orienta ao telefone e decide consigo se é caso para vir de imediato ou se pode esperar pela manhã seguinte.",
  },
  {
    pergunta: "O que devo levar à primeira visita?",
    resposta:
      "O boletim de vacinas ou passaporte, se já tiver, e o nome da ração que costuma dar. Se o animal vier de outra clínica, tratamos nós de pedir o histórico — basta dizer-nos onde era seguido.",
  },
  {
    pergunta: "Que formas de pagamento aceitam?",
    resposta:
      "Multibanco, MB WAY, dinheiro e os principais seguros de saúde animal. Em tratamentos mais longos, podemos dividir o pagamento em prestações sem juros.",
  },
  {
    pergunta: "Fazem banhos a quem não é cliente da clínica?",
    resposta:
      "Fazemos, desde que a vacinação esteja em dia. Pedimos só que traga o boletim na primeira ida ao banho, para confirmarmos que está tudo em ordem.",
  },
];
