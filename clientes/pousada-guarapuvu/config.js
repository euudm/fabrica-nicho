{
  estilo: "d",
  nome: "Pousada Guarapuvu",
  complemento: "Praia do Lázaro, Ubatuba",
  nicho: "Pousada",
  tipoSchema: "LodgingBusiness",
  whatsapp: "[WHATSAPP]",
  telefone: "[WHATSAPP]",
  cidade: "Ubatuba",
  bairro: "Praia do Lázaro",
  uf: "SP",
  endereco: "Rua de exemplo, 120, Praia do Lázaro",
  pontoReferencia: "",
  mapsEmbed: "https://www.google.com/maps?q=Praia+do+L%C3%A1zaro+Ubatuba+SP&z=14&output=embed",
  cor: "#24473C",            /* verde-mata */
  corClara: "#E6C59A",       /* areia: destaque em fundo escuro */
  fundo: "#F4EFE6",
  tinta: "#17201C",
  duotone: false,            /* pousada vende pela foto: tudo colorido */
  jornada: "marca",
  mensagemWhatsApp: "Olá, vim pelo site da {nome} e queria saber se tem quarto disponível.",
  menu: [["#quartos", "Quartos"], ["#reserva", "Consultar data"], ["#espaco", "A pousada"], ["#horarios", "Passeios"], ["#contato", "Como chegar"]],

  seo: {
    title: "Pousada Guarapuvu | Pousada a 80 m da Praia do Lázaro, Ubatuba",
    description: "Quatro quartos a 80 metros da Praia do Lázaro, em Ubatuba, com café da manhã e piscina. Veja as fotos de cada quarto, as diárias e consulte a sua data direto pelo WhatsApp.",
    ogImage: "https://images.unsplash.com/photo-1636484807469-e33af13716b7?w=1200&q=80"
  },

  hero: {
    titulo: "Pousada a 80 metros da praia, em Ubatuba.",
    apoio: "Quatro quartos, café da manhã até as 10h30 e reserva direto com a gente pelo WhatsApp.",
    botao: "Consultar pelo WhatsApp",
    link2: ["#reserva", "Ver o preço das minhas datas"],
    chipsRotulo: "Conheça a pousada",
    chips: [
      { nome: "Piscina", img: "https://images.unsplash.com/photo-1636484807469-e33af13716b7", foco: "50% 50%", linha: "Piscina no meio do jardim, aberta das 8h às 22h." },
      { nome: "Quartos", img: "https://images.unsplash.com/photo-1791535767080-42f5c51e49d0", foco: "45% 50%", linha: "Quatro quartos com ar, diária a partir de R$ 320 pro casal." },
      { nome: "Café", img: "https://images.unsplash.com/photo-1728051104003-aa16971b44b3", foco: "50% 50%", linha: "Café da manhã incluso, das 8h às 10h30, com fruta da estação." },
      { nome: "A praia", img: "https://images.unsplash.com/photo-1591018600989-1ec40cdd3322", foco: "40% 50%", linha: "Praia do Lázaro a 2 minutos a pé, mar calmo pra criança." }
    ]
  },

  faixa: ["80 m da praia", "Café da manhã incluso", "Piscina", "Ar-condicionado", "Wi-fi", "Estacionamento", "Aceita pet"],

  quartos: {
    titulo: "Os quartos",
    texto: "São só quatro, cada um com a sua cara. Deslize as fotos pro lado e toque pra ver em tela cheia.",
    aviso: "Quartos, fotos e valores de exemplo, só pra mostrar como fica. A gente troca pelas fotos e pela tabela da pousada.",
    rotuloDiaria: "Diária pro casal, com café da manhã",
    botao: "Ver o preço das minhas datas",
    rotulos: { semana: "Domingo a quinta", fds: "Sexta e sábado", alta: "Alta temporada", feriado: "Feriados" },
    itens: [
      { codigo: "Quarto 1", nome: "Suíte Varanda", artigo: "a", capacidade: 2, base: 2, pet: false,
        resumo: "Pro casal que quer acordar com o jardim na janela.",
        desc: "Portas de madeira que abrem pra varanda, cama alta e o banheiro com bancada dupla. É o quarto mais pedido em lua de mel.",
        ficha: [["Pessoas", "Até 2"], ["Cama", "Casal queen"], ["Tamanho", "24 m²"], ["Vista", "Jardim"]],
        comodidades: ["Ar-condicionado", "Varanda com rede", "Frigobar", "TV", "Secador", "Cofre"],
        diarias: { semana: 320, fds: 420, alta: 520, feriado: 650 },
        fotos: [
          { img: "https://images.unsplash.com/photo-1584132915807-fd1f5fbc078f", legenda: "A cama, com o sol da tarde entrando" },
          { img: "https://images.unsplash.com/photo-1584132905271-512c958d674a", legenda: "Vista da porta, com a varanda ao fundo" },
          { img: "https://images.unsplash.com/photo-1584132923901-cd27c0cdd88e", legenda: "Piso de madeira e as portas pro jardim" },
          { img: "https://images.unsplash.com/photo-1786553450386-ab62ff2e140e", legenda: "Banheiro com bancada dupla" }
        ] },
      { codigo: "Quarto 2", nome: "Suíte Dossel", artigo: "a", capacidade: 2, base: 2, pet: false,
        resumo: "Cama com dossel e teto alto de madeira.",
        desc: "O quarto mais fresco da casa: pé-direito alto, cortina de linho e a cama com mosquiteiro, que além de bonito é útil no verão do litoral.",
        ficha: [["Pessoas", "Até 2"], ["Cama", "Casal king"], ["Tamanho", "28 m²"], ["Vista", "Piscina"]],
        comodidades: ["Ar-condicionado", "Mosquiteiro", "Frigobar", "TV", "Roupão", "Cofre"],
        diarias: { semana: 360, fds: 460, alta: 580, feriado: 720 },
        fotos: [
          { img: "https://images.unsplash.com/photo-1791535767080-42f5c51e49d0", legenda: "A cama com dossel" },
          { img: "https://images.unsplash.com/photo-1791535767289-434e6c0e85e0", legenda: "O quarto inteiro, com a parede de tijolo" },
          { img: "https://images.unsplash.com/photo-1791535766190-9e884d3f3cc7", legenda: "Cantinho de leitura do lado da cama" },
          { img: "https://images.unsplash.com/photo-1774552803574-05c6fd3108c4", legenda: "Roupão e toalha de banho e de piscina" }
        ] },
      { codigo: "Quarto 3", nome: "Quarto Família", capacidade: 4, base: 2, pet: true,
        resumo: "Cama de casal e mais duas de solteiro, pra até 4 pessoas.",
        desc: "Fica no térreo, com a porta a dez passos da piscina, pra quem vem com criança. Cabe berço sem custo.",
        ficha: [["Pessoas", "Até 4"], ["Camas", "1 casal e 2 solteiro"], ["Tamanho", "32 m²"], ["Andar", "Térreo"]],
        comodidades: ["Ar-condicionado", "Berço sem custo", "Frigobar", "TV", "Aceita pet", "Cofre"],
        diarias: { semana: 420, fds: 540, alta: 680, feriado: 850 },
        fotos: [
          { img: "https://images.unsplash.com/photo-1760067537723-bb12d2674e15", legenda: "A cama de casal e uma de solteiro" },
          { img: "https://images.unsplash.com/photo-1760067538068-03d10481bacb", legenda: "Vista da entrada, com o banheiro à direita" },
          { img: "https://images.unsplash.com/photo-1760067537346-520d3ecf9c29", legenda: "A janela que dá pro jardim" },
          { img: "https://images.unsplash.com/photo-1663659505016-d358722c06c3", legenda: "O banheiro" }
        ] },
      { codigo: "Quarto 4", nome: "Chalé da Mata", capacidade: 3, base: 2, pet: true,
        resumo: "Chalé separado da casa, no fundo do terreno, de frente pra mata.",
        desc: "Tem janela de vidro do chão ao teto e varanda própria. É o mais silencioso: de manhã quem acorda a gente são os pássaros.",
        ficha: [["Pessoas", "Até 3"], ["Cama", "Casal king e 1 auxiliar"], ["Tamanho", "36 m²"], ["Vista", "Mata Atlântica"]],
        comodidades: ["Ar-condicionado", "Varanda própria", "Frigobar", "Cafeteira", "Aceita pet", "Cofre"],
        diarias: { semana: 450, fds: 580, alta: 720, feriado: 890 },
        fotos: [
          { img: "https://images.unsplash.com/photo-1774280954999-9758f11f3d41", legenda: "A janela de vidro de frente pra mata" },
          { img: "https://images.unsplash.com/photo-1721222202284-ca0bb66f73ef", legenda: "Cama king com cabeceira de madeira" },
          { img: "https://images.unsplash.com/photo-1689729771136-46e2ee831b83", legenda: "A sala do chalé, com a cama auxiliar" },
          { img: "https://images.unsplash.com/photo-1710932221252-f4f496984707", legenda: "O que se vê da varanda" }
        ] }
    ]
  },

  reserva: {
    titulo: "Quanto fica a sua estadia",
    texto: "Escolha o quarto, as datas e quantas pessoas vêm. A conta sai na hora, noite por noite, e vai pronta pro nosso WhatsApp. Reservando direto com a gente, sem site de reserva no meio, a diária sai mais em conta.",
    botao: "Consultar disponibilidade",
    rotuloResumo: "Sua estadia",
    rotuloTotal: "Total estimado",
    aviso: "Valor estimado com os preços de exemplo. A gente confirma a disponibilidade e o valor final pelo WhatsApp antes de você pagar qualquer coisa.",
    criancaRotulo: "De 6 a 11 anos. Até 5 anos não paga.",
    extraAdulto: 90,
    extraCrianca: 60,
    pet: { rotulo: "Vou levar meu pet", obs: "Pequeno porte, R$ 50 por noite.", valor: 50 },
    alta: [["12-15", "02-28"], ["07-01", "07-31"]],
    feriados: [
      { nome: "Réveillon", de: "2026-12-29", ate: "2027-01-02", minimo: 4 },
      { nome: "Carnaval", de: "2027-02-05", ate: "2027-02-10", minimo: 4 },
      { nome: "Semana Santa", de: "2027-03-25", ate: "2027-03-28", minimo: 3 },
      { nome: "Corpus Christi", de: "2027-05-27", ate: "2027-05-30", minimo: 3 }
    ],
    mensagem: "Olá, vim pelo site da {nome}. Quero consultar {quarto} de {entrada} a {saida} ({noites}), {pessoas}{pet}. Pelo site deu {total}. Tem disponível?"
  },

  manifesto: {
    texto: "A Guarapuvu é uma casa de família que virou pousada. Quatro quartos, café feito na hora e a praia no fim da rua. Quem chega pela primeira vez ganha o mapa das praias que a gente desenhou à mão.",
    fotos: ["https://images.unsplash.com/photo-1635188033457-337dccee19fe", "https://images.unsplash.com/photo-1790361317050-613fb4e47f6c"]
  },

  galeria: {
    titulo: "A pousada",
    texto: "Piscina no meio do jardim, varanda com rede, café servido ao ar livre e estacionamento dentro do terreno.",
    fotos: [
      { img: "https://images.unsplash.com/photo-1683914791874-2dcb78e58e09", legenda: "A piscina e as espreguiçadeiras" },
      { img: "https://images.unsplash.com/photo-1741899366204-0d71d5ecff27", legenda: "A rede da varanda de cima" },
      { img: "https://images.unsplash.com/photo-1464306208223-e0b4495a5553", legenda: "Café da manhã com fruta da estação" },
      { img: "https://images.unsplash.com/photo-1796152481376-025b4fe92c8b", legenda: "O deck coberto do jardim" },
      { img: "https://images.unsplash.com/photo-1790564689564-3639695f6b33", legenda: "A piscina vista do jardim" },
      { img: "https://images.unsplash.com/photo-1791275797358-ca636ba27e61", legenda: "A casa à noite" }
    ]
  },

  modalidades: {
    titulo: "Passeios daqui",
    texto: "A gente marca escuna, guia de trilha e caiaque pra você, com o pessoal que a gente conhece há anos.",
    aviso: "Tempos e passeios de exemplo, só pra mostrar como fica. A gente troca pelas dicas da pousada.",
    dica: "Arraste pro lado pra ver todos.",
    itens: [
      { nome: "Praia do Lázaro", publico: "2 minutos a pé", horarios: ["Mar calmo, bom pra criança", "Quiosques e aluguel de caiaque"], desc: "A praia da pousada. Dá pra ir a pé até a Domingas Dias, vizinha, uma das mais bonitas de Ubatuba.", img: "https://images.unsplash.com/photo-1591018607803-0b6f5aeb3b6f?w=800&q=75" },
      { nome: "Ilha Anchieta", publico: "Escuna saindo a 10 min de carro", horarios: ["Passeio de umas 5 horas", "Parada pra mergulho"], desc: "Sai do Saco da Ribeira. Na ilha tem trilha curta, as ruínas do presídio e praia de água clara.", img: "https://images.unsplash.com/photo-1592187165599-919ef05d7afd?w=800&q=75" },
      { nome: "Trilha das Sete Praias", publico: "20 minutos de carro", horarios: ["Trilha média, umas 4 horas", "Melhor com guia"], desc: "Sete praias desertas uma atrás da outra, entre a Lagoinha e a Fortaleza. Leva água e lanche.", img: "https://images.unsplash.com/photo-1725378531682-3b23281bbe94?w=800&q=75" },
      { nome: "Projeto Tamar", publico: "20 minutos de carro", horarios: ["Aberto todo dia", "Bom pra ir com criança"], desc: "No Centro de Ubatuba, com os tanques das tartarugas marinhas e a história de quem cuida delas.", img: "https://images.unsplash.com/photo-1754833723669-3384a642375e?w=800&q=75" },
      { nome: "Cachoeira do Prumirim", publico: "40 minutos de carro", horarios: ["Acesso fácil, pela estrada", "Poço pra banho"], desc: "No norte da cidade, dá pra emendar com a Praia do Prumirim, do outro lado da estrada.", img: "https://images.unsplash.com/photo-1655955257288-19fca5e2abe7?w=800&q=75" }
    ]
  },

  planos: {
    titulo: "Pacotes",
    texto: "Datas fechadas, com tudo incluso e preço fechado pro casal.",
    aviso: "Pacotes e valores de exemplo, só pra mostrar como fica. A gente troca pelos pacotes da pousada.",
    itens: [
      { nome: "Fim de semana a dois", preco: "R$ 890", periodo: "2 noites, sexta e sábado", inclui: ["Suíte Varanda", "Café da manhã no quarto", "Espumante na chegada"] },
      { nome: "Réveillon", preco: "R$ 3.200", periodo: "4 noites, 29/12 a 02/01", inclui: ["Qualquer suíte", "Ceia da virada", "Café até as 11h no dia 1º"], destaque: "Mais procurado" },
      { nome: "Carnaval", preco: "R$ 2.400", periodo: "4 noites, sexta a quarta", inclui: ["Qualquer suíte", "Café da manhã", "Saída tarde na quarta, até as 15h"] }
    ],
    rodape: "Pix com 30% de sinal pra garantir a data e o resto no check-in. Cartão de crédito em até 3x sem juros."
  },

  professor: {
    titulo: "Quem recebe",
    nome: "Anfitriões da Guarapuvu",
    cargo: "Moram na pousada e cuidam de tudo",
    texto: "A casa era da família e virou pousada em 2012. Quem responde o WhatsApp é quem faz o café, então pode perguntar de maré, de trilha e de onde comer peixe que a resposta vem de quem mora aqui.",
    foto: "https://images.unsplash.com/photo-1496602910407-bacda74a0fe4",
    legendaFoto: "Fim de tarde no Lázaro",
    fatos: [["Pousada desde", "2012"], ["Atendem em", "Português e espanhol"], ["Dica da casa", "Domingas Dias na maré baixa"]]
  },

  contato: {
    titulo: "Como chegar",
    endereco: "Rua de exemplo, 120, Praia do Lázaro, Ubatuba",
    referencia: "Vindo de São Paulo pela Tamoios, a Praia do Lázaro fica na Rio-Santos antes do Centro de Ubatuba. Estacionamento dentro da pousada, uma vaga por quarto.",
    google: "",
    horario: [["Check-in", "a partir das 14h"], ["Check-out", "até as 12h"], ["Café da manhã", "8h às 10h30"], ["Recepção", "8h às 22h"]],
    faqTitulo: "Dúvidas de quem vai reservar",
    faq: [
      { p: "Como faço pra reservar?", r: "Manda a data e o quarto pelo WhatsApp (o botão da conta já manda tudo pronto). A gente confirma se está livre e, com o sinal de 30% no Pix, a data fica sua." },
      { p: "Criança paga?", r: "Até 5 anos não paga e o berço é sem custo. De 6 a 11 anos são R$ 60 por noite." },
      { p: "Aceita pet?", r: "Aceita pet de pequeno porte no Quarto Família e no Chalé da Mata, por R$ 50 a noite. Avisa na hora de reservar." },
      { p: "E se eu precisar cancelar?", r: "Até 15 dias antes da chegada a gente devolve o sinal ou passa pra outra data. Depois disso o sinal vira crédito pra usar em até 6 meses." },
      { p: "Dá pra chegar antes das 14h?", r: "Se o quarto estiver pronto, sim. Se não, você deixa a mala, usa a piscina e o banheiro da área comum e já vai pra praia." },
      { p: "Tem wi-fi e estacionamento?", r: "Wi-fi em toda a pousada e estacionamento dentro do terreno, uma vaga por quarto, sem custo." }
    ]
  },

  rodape: "Pousada Guarapuvu, quatro quartos a 80 metros da Praia do Lázaro, Ubatuba."
}
