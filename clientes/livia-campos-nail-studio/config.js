{
  estilo: "d",
  nome: "Lívia Campos",
  complemento: "Nail studio",
  nicho: "Nail studio",
  tipoSchema: "NailSalon",
  whatsapp: "[WHATSAPP]",
  telefone: "[WHATSAPP]",
  cidade: "São Paulo",
  bairro: "Centro",
  uf: "SP",
  endereco: "Rua de exemplo, 100, Centro",
  pontoReferencia: "Endereço de exemplo",
  mapsEmbed: "https://www.google.com/maps?q=Sao+Paulo+SP&z=12&output=embed",
  cor: "#4A2E22",            /* marrom café do logo */
  corClara: "#E5C7B8",       /* nude rosado, puxado do fundo do logo */
  fundo: "#F2EBE7",          /* rosé claro do fundo do logo */
  tinta: "#21160F",
  marca: { img: "logo.png", imgClaro: "logo-claro.png", prop: 0.737, noHero: true },
  duotone: false,            /* cor de esmalte é o produto: fotos coloridas */
  mensagemWhatsApp: "Olá, vim pelo site da {nome} e queria marcar um horário.",
  menu: [["#catalogo", "Serviços"], ["#provador", "Provador"], ["#antes", "Antes e depois"], ["#planos", "Pacotes"], ["#contato", "Onde fica"]],

  seo: {
    title: "Lívia Campos Nail Studio | Unha em gel, alongamento e nail art",
    description: "Manicure, esmaltação em gel, blindagem, alongamento em fibra e em gel, nail art e pedicure com hora marcada. Veja os preços, prove a cor do esmalte e marque pelo WhatsApp.",
    ogImage: "https://images.unsplash.com/photo-1736434518489-0eb84070017f?w=1200&q=80"
  },

  hero: {
    titulo: "Unha em gel, alongamento e nail art.",
    apoio: "Com hora marcada, uma cliente por vez. Escolha o serviço e a gente confirma o horário pelo WhatsApp.",
    botao: "Agendar pelo WhatsApp",
    link2: ["#quiz", "Descobrir minha unha"],
    chipsRotulo: "O que a gente faz",
    chips: [
      { nome: "Alongamento", img: "https://images.unsplash.com/photo-1736434518489-0eb84070017f", foco: "50% 35%", linha: "Fibra de vidro ou gel moldado, a partir de R$ 160." },
      { nome: "Gel", img: "https://images.unsplash.com/photo-1709839454771-704f7af2ce0c", foco: "50% 40%", linha: "Esmaltação em gel que dura umas 3 semanas, R$ 70." },
      { nome: "Nail art", img: "https://images.unsplash.com/photo-1604654894610-df63bc536371", foco: "50% 40%", linha: "Francesinha, desenho à mão e glitter, a partir de R$ 15 por unha." },
      { nome: "Pés", img: "https://images.unsplash.com/photo-1778098221994-015e8abb4336", foco: "50% 50%", linha: "Pedicure, pé em gel e spa dos pés, a partir de R$ 40." }
    ]
  },

  faixa: ["Nail studio", "Alongamento", "Esmaltação em gel", "Blindagem", "Nail art", "Spa dos pés"],

  catalogo: {
    titulo: "Serviços e preços",
    texto: "Toque em \"Adicionar\" nos serviços que quer fazer. A gente soma o preço e o tempo, e você manda tudo numa mensagem só no WhatsApp.",
    aviso: "Serviços, preços e fotos de exemplo, só pra mostrar como fica. A gente troca pela tabela e pelas fotos do estúdio.",
    botao: "Agendar este",
    mensagem: "Olá, vim pelo site da {nome} e quero agendar {item} (código {codigo}, {preco}). Qual o próximo horário?",
    carrinho: { botaoAdd: "Adicionar", botaoOk: "No horário", enviar: "Agendar tudo", mensagem: "Olá, vim pelo site da {nome} e quero agendar:\n{lista}\nTotal {total}, umas {tempo}. Qual o próximo horário?" },
    rodape: "Nail art é cobrada por unha decorada. Tem uma foto da unha que você quer? Manda no WhatsApp que a gente passa o valor antes de marcar.",
    categorias: [
      { nome: "Mãos", itens: [
        { codigo: "M01", nome: "Manicure", desc: "Cutícula, lixa e esmalte comum.", preco: "R$ 35", min: 40, img: "https://images.unsplash.com/photo-1610992015732-2449b76344bc" },
        { codigo: "M02", nome: "Esmaltação em gel", desc: "Brilho de unha feita por umas 3 semanas.", preco: "R$ 70", min: 60, img: "https://images.unsplash.com/photo-1643648855003-f536c436f399" },
        { codigo: "M03", nome: "Blindagem", desc: "Camada de gel na unha natural, pra parar de quebrar.", preco: "R$ 90", min: 75, img: "https://images.unsplash.com/photo-1630843599725-32ead7671867" },
        { codigo: "M04", nome: "Spa das mãos", desc: "Esfoliação, máscara e massagem com creme.", preco: "R$ 45", min: 30, img: "https://images.unsplash.com/photo-1757689314932-bec6e9c39e51" }
      ] },
      { nome: "Alongamento", itens: [
        { codigo: "A01", nome: "Alongamento em fibra", desc: "Fibra de vidro, fino e leve. Amendoado, quadrado ou bailarina.", preco: "R$ 180", min: 150, img: "https://images.unsplash.com/photo-1690749072212-373daf1d58ca" },
        { codigo: "A02", nome: "Gel moldado", desc: "Molde na ponta, bom pra quem quer unha mais curta e resistente.", preco: "R$ 160", min: 120, img: "https://images.unsplash.com/photo-1770210257340-dc2b0f44642a" },
        { codigo: "A03", nome: "Manutenção", desc: "A cada 20 a 25 dias, preenche o crescimento.", preco: "R$ 110", min: 90, img: "https://images.unsplash.com/photo-1648844421753-351afd50486a" },
        { codigo: "A04", nome: "Remoção", desc: "Lixa e remove sem arrancar, e hidrata a unha natural.", preco: "R$ 50", min: 40, img: "https://images.unsplash.com/photo-1779636198585-658170ee0283" }
      ] },
      { nome: "Nail art", itens: [
        { codigo: "N01", nome: "Francesinha", desc: "Clássica, colorida ou invertida, nas dez unhas.", preco: "R$ 30", min: 20, img: "https://images.unsplash.com/photo-1746607242420-12fc2604775d" },
        { codigo: "N02", nome: "Desenho à mão", desc: "Flor, linha fina, animal print. Por unha.", preco: "R$ 15", min: 10, img: "https://images.unsplash.com/photo-1777288390469-828f8816231c" },
        { codigo: "N03", nome: "Glitter e encapsulada", desc: "Glitter, foil ou flor seca dentro do gel. Por unha.", preco: "R$ 12", min: 10, img: "https://images.unsplash.com/photo-1684609365994-a144ee021c88" },
        { codigo: "N04", nome: "Tema de festa", desc: "Natal, aniversário, time. Manda a referência.", preco: "a partir de R$ 40", min: 30, img: "https://images.unsplash.com/photo-1735236007245-9dc6e28bbe56" }
      ] },
      { nome: "Pés", itens: [
        { codigo: "P01", nome: "Pedicure", desc: "Cutícula, lixa e esmalte comum.", preco: "R$ 40", min: 50, img: "https://images.unsplash.com/photo-1668237150532-945907c2450d" },
        { codigo: "P02", nome: "Pé em gel", desc: "Dura um mês inteiro, bom pra praia e viagem.", preco: "R$ 75", min: 60, img: "https://images.unsplash.com/photo-1664643411326-6c589531be3c" },
        { codigo: "P03", nome: "Spa dos pés", desc: "Escalda-pés, esfoliação e hidratação.", preco: "R$ 60", min: 45, img: "https://images.unsplash.com/photo-1577117633143-a2437fb9bdda" },
        { codigo: "P04", nome: "Lixamento de calos", desc: "Calcanhar e lateral do pé, com creme no final.", preco: "R$ 35", min: 30, img: "https://images.unsplash.com/photo-1519415510236-718bdfcd89c8" }
      ] }
    ]
  },

  provador: {
    titulo: "Provador de esmalte",
    texto: "Toque numa cor e veja como fica na mão antes de chegar no estúdio. Gostou? Manda a cor no WhatsApp que a gente separa o esmalte.",
    foto: "provador-base.jpg", mascara: "provador-mascara.png", brilho: "provador-brilho.png",
    acabamentos: ["Cremoso", "Glitter"],
    botao: "Quero essa cor",
    mensagem: "Olá, vim pelo site da {nome} e quero fazer a unha na cor {cor}, {acabamento}. Qual o próximo horário?",
    cores: [
      { nome: "Nude café com leite", hex: "#C9A48E", desc: "A cor da casa, combina com tudo." },
      { nome: "Rosé", hex: "#E0AFA2", desc: "Discreto, parece unha saudável." },
      { nome: "Chocolate", hex: "#4A2A1E", desc: "Fica lindo no amendoado." },
      { nome: "Vermelho clássico", hex: "#B3122E", desc: "O que nunca sai de moda." },
      { nome: "Terracota", hex: "#A65440", desc: "Quente, bom pro verão." },
      { nome: "Malva", hex: "#9C6F7E", desc: "Rosa queimado, nem claro nem escuro." },
      { nome: "Vinho", hex: "#5E1424", desc: "Bom pro inverno e pra festa." },
      { nome: "Caramelo", hex: "#B07A4C", desc: "Dourado sem ser glitter." },
      { nome: "Preto", hex: "#1E1C1C", desc: "Curto e quadrado ou longo e amendoado." },
      { nome: "Branco leite", hex: "#F3EEE8", desc: "Fica lindo com francesinha." }
    ]
  },

  antesDepois: {
    titulo: "Antes e depois",
    texto: "Arraste a barra pro lado pra comparar.",
    aviso: "Fotos ilustrativas: aqui o antes é a mesma foto com a cor apagada. A gente troca pelos antes e depois das clientes do estúdio.",
    itens: [
      { nome: "Gel nude", depois: "https://images.unsplash.com/photo-1643648854897-7b5845b4c04c", filtroAntes: "saturate(.15) brightness(.9) contrast(.9)", legenda: "Esmaltação em gel nude, com cutícula bem feita." },
      { nome: "Vermelho", depois: "https://images.unsplash.com/photo-1748163432725-454f46f68340", filtroAntes: "saturate(.1) brightness(.95) contrast(.85)", legenda: "Vermelho clássico em gel, formato amendoado." },
      { nome: "Alongamento", depois: "https://images.unsplash.com/photo-1596887772390-2648c0155278", filtroAntes: "saturate(.2) brightness(.88) contrast(.9) blur(.4px)", legenda: "Alongamento em fibra com esmalte cremoso." }
    ]
  },

  quiz: {
    chamada: "Não sabe o que pedir? Responde 3 perguntas e a gente indica.",
    botaoAbrir: "Fazer o teste",
    rotuloResultado: "Pra você, a gente indica",
    botao: "Agendar pelo WhatsApp",
    botaoHorario: "Pôr no meu horário",
    mensagem: "Olá, vim pelo site da {nome}. Fiz o teste e deu {resultado}. Qual o próximo horário?",
    perguntas: [
      { p: "Como está a sua unha hoje?", opcoes: [
        { t: "Fraca, quebra toda hora", v: { blindagem: 3 } },
        { t: "Curta, queria comprida", v: { alongamento: 3 } },
        { t: "Boa, só quero que o esmalte dure", v: { gel: 3 } },
        { t: "Quero algo diferente", v: { arte: 3 } }
      ] },
      { p: "De quanto em quanto tempo você quer voltar?", opcoes: [
        { t: "Toda semana, gosto de trocar a cor", v: { gel: 1, arte: 1 } },
        { t: "A cada 3 semanas", v: { gel: 2, blindagem: 1 } },
        { t: "Uma vez por mês, no máximo", v: { alongamento: 2, blindagem: 1 } }
      ] },
      { p: "É pra quê?", opcoes: [
        { t: "Dia a dia, trabalho com as mãos", v: { blindagem: 2, gel: 1 } },
        { t: "Tenho festa, casamento ou viagem", v: { alongamento: 1, arte: 2 } },
        { t: "Quero me sentir arrumada sempre", v: { alongamento: 2, gel: 1 } }
      ] }
    ],
    resultados: {
      blindagem: { titulo: "Blindagem", texto: "Uma camada de gel por cima da sua unha natural. Ela para de lascar e você deixa crescer no comprimento que quiser.", preco: "R$ 90", img: "https://images.unsplash.com/photo-1630843599725-32ead7671867", codigos: ["M03"] },
      alongamento: { titulo: "Alongamento em fibra", texto: "Fica fino e leve, no formato que você escolher. A manutenção é a cada 20 a 25 dias.", preco: "R$ 180", img: "https://images.unsplash.com/photo-1690749072212-373daf1d58ca", codigos: ["A01"] },
      gel: { titulo: "Esmaltação em gel", texto: "Seca na hora na cabine e dura umas 3 semanas sem lascar. Prova a cor no provador antes de vir.", preco: "R$ 70", img: "https://images.unsplash.com/photo-1643648855003-f536c436f399", codigos: ["M02"] },
      arte: { titulo: "Gel com nail art", texto: "Esmaltação em gel com francesinha e desenho em duas unhas. Traz a foto de referência que a gente adapta.", preco: "R$ 130", img: "https://images.unsplash.com/photo-1777288390469-828f8816231c", codigos: ["M02", "N01", "N02"] }
    }
  },

  manifesto: {
    texto: "Uma cliente por vez, com a mesa preparada antes de você chegar. Alicate esterilizado em autoclave e lixa nova em cada atendimento. E se o gel descolar em 7 dias, a gente refaz sem cobrar.",
    fotos: ["https://images.unsplash.com/photo-1610992015836-7c249d75782d", "https://images.unsplash.com/photo-1667207229735-266c430cca15"]
  },

  modalidades: {
    titulo: "Pra cada ocasião",
    texto: "Da manutenção de sempre ao dia do casamento.",
    aviso: "Prazos e valores de exemplo, só pra mostrar como fica. A gente troca pelos dados reais do estúdio.",
    dica: "Arraste pro lado pra ver todas.",
    itens: [
      { nome: "Manutenção de sempre", publico: "Pra andar sempre com a unha feita", horarios: ["Gel a cada 3 semanas", "Alongamento a cada 20 dias"], desc: "Você já sai com o próximo horário marcado, e a gente lembra no WhatsApp um dia antes.", img: "https://images.unsplash.com/photo-1632345031435-8727f6897d53?w=800&q=75" },
      { nome: "Unha que quebra", publico: "Quem não consegue deixar crescer", horarios: ["Blindagem na 1ª visita", "Reforço a cada 3 semanas"], desc: "Primeiro a gente vê por que está quebrando. A blindagem segura a unha natural enquanto ela cresce, sem alongar.", img: "https://images.unsplash.com/photo-1604902396830-aca29e19b067?w=800&q=75" },
      { nome: "Noiva e madrinhas", publico: "Casamento, formatura e 15 anos", horarios: ["Teste de cor antes", "Unha feita 1 ou 2 dias antes"], desc: "A noiva faz o teste de cor e formato umas duas semanas antes, e as madrinhas entram na mesma agenda.", img: "https://images.unsplash.com/photo-1720343409646-960f6dcccae3?w=800&q=75" },
      { nome: "Festa e viagem", publico: "Quer chegar arrumada", horarios: ["Mão e pé em gel", "Dura a viagem inteira"], desc: "Gel na mão e no pé no mesmo horário. Não lasca na praia nem na piscina.", img: "https://images.unsplash.com/photo-1772322586785-3a34772cbc61?w=800&q=75" }
    ]
  },

  planos: {
    titulo: "Pacotes",
    texto: "Pra quem faz sempre os mesmos serviços. Sai mais barato que pagar um por um.",
    aviso: "Valores de exemplo, só pra mostrar como fica. A gente troca pelos preços do estúdio.",
    itens: [
      { nome: "Mão e pé", preco: "R$ 70", periodo: "por visita", inclui: ["Manicure e pedicure", "Esmalte comum ou cremoso"] },
      { nome: "Mão e pé em gel", preco: "R$ 130", periodo: "por visita", inclui: ["Esmaltação em gel na mão", "Pé em gel", "Francesinha se quiser"], destaque: "Mais pedido" },
      { nome: "Noiva", preco: "R$ 350", periodo: "pacote", inclui: ["Teste de cor e formato", "Alongamento ou blindagem", "Pé em gel e spa dos pés"] }
    ],
    rodape: "Pix, cartão de crédito em até 3x sem juros e débito. Pra desmarcar, avisa com 24 horas de antecedência."
  },

  galeria: {
    titulo: "O estúdio",
    texto: "Uma mesa, uma cliente por vez. Fotos de exemplo, a gente troca pelas do estúdio.",
    fotos: [
      { img: "https://images.unsplash.com/photo-1787651344170-c2f81514934d", legenda: "A poltrona do spa dos pés" },
      { img: "https://images.unsplash.com/photo-1775500835259-d3b3f6d6e2f2", legenda: "Material separado pra cada cliente" },
      { img: "https://images.unsplash.com/photo-1604654894611-6973b376cbde", legenda: "Preto curto em gel" },
      { img: "https://images.unsplash.com/photo-1772322586754-34c9e6f5be6f", legenda: "Francesinha com glitter" },
      { img: "https://images.unsplash.com/photo-1772322586702-73125782bd99", legenda: "Degradê azul e branco" },
      { img: "https://images.unsplash.com/photo-1572814601679-4ef8f7b5ebd1", legenda: "Nail art em preto e branco" }
    ]
  },

  professor: {
    titulo: "Quem atende",
    nome: "Lívia Campos",
    cargo: "Nail designer",
    texto: "É a Lívia que faz a sua unha, do começo ao fim. Na primeira visita ela olha a sua unha natural, pergunta o que você já usou e o que descolou antes, e só depois escolhe com você o formato e a técnica.",
    foto: "https://images.unsplash.com/photo-1690749138086-7422f71dc159",
    legendaFoto: "Lívia Campos no estúdio",
    fatos: [["Mãos", "Gel e blindagem"], ["Alongamento", "Fibra e gel moldado"], ["Nail art", "Desenho à mão"]]
  },

  contato: {
    titulo: "Onde fica",
    endereco: "Rua de exemplo, 100, Centro, São Paulo",
    referencia: "Endereço de exemplo, a gente troca pelo do estúdio",
    google: "",
    horario: [["Terça a sexta", "9h às 19h"], ["Sábado", "8h às 16h"], ["Domingo e segunda", "Fechado"]],
    faqTitulo: "Dúvidas de quem vai marcar",
    faq: [
      { p: "Precisa marcar horário?", r: "Precisa. É uma cliente por vez, então chama no WhatsApp com o serviço e o dia que prefere, e a gente responde com os horários livres." },
      { p: "A unha em gel estraga a unha natural?", r: "Não, se a retirada for feita aqui. O que estraga é arrancar em casa. Pra tirar, marca a remoção, que leva uns 40 minutos." },
      { p: "Fibra ou gel moldado, qual escolher?", r: "A fibra fica mais fina e natural, boa pra unha comprida. O gel moldado é mais resistente, bom pra quem trabalha com as mãos. A Lívia ajuda a escolher na hora." },
      { p: "Posso levar foto de uma unha que eu vi?", r: "Pode e deve. Manda a foto no WhatsApp antes que a gente já passa o valor e o tempo." },
      { p: "E se eu precisar desmarcar?", r: "Avisa com 24 horas de antecedência pelo WhatsApp que a gente remarca sem custo." }
    ]
  },

  rodape: "Lívia Campos Nail Studio, unha em gel, alongamento, nail art e pés, em São Paulo."
}
