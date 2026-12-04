{
  estilo: "d",
  nome: "Studio Rivelle",
  complemento: "Bethaville",
  nicho: "Salão de beleza",
  tipoSchema: "BeautySalon",
  whatsapp: "[WHATSAPP]",
  telefone: "[WHATSAPP]",
  cidade: "Barueri",
  bairro: "Bethaville",
  uf: "SP",
  endereco: "Av. Trindade, 344, Double Mall Bethaville, 1º andar",
  pontoReferencia: "Double Mall Bethaville, 1º andar",
  mapsEmbed: "https://www.google.com/maps?q=Avenida+Trindade,+344,+Bethaville,+Barueri+SP,+06404-326&z=16&output=embed",
  cor: "#66624C",            /* verde-oliva do logo */
  corClara: "#D6BC8E",       /* dourado do R */
  fundo: "#F2EEE4",
  tinta: "#1C1B15",
  marca: { img: "logo.png", prop: 1, noHero: true },
  duotone: false,            /* cor de unha e de cabelo é o produto: fotos coloridas */
  mensagemWhatsApp: "Olá, vim pelo site do {nome} e queria marcar um horário.",
  menu: [["#catalogo", "Serviços"], ["#provador", "Provador"], ["#antes", "Antes e depois"], ["#planos", "Pacotes"], ["#contato", "Onde fica"]],

  seo: {
    title: "Studio Rivelle | Cabelo, unhas, cílios e sobrancelha no Bethaville, Barueri",
    description: "Corte, escova, coloração, mechas, manicure, alongamento em gel, extensão de cílios e design de sobrancelha no Double Mall Bethaville, em Barueri. Veja os preços e marque pelo WhatsApp.",
    ogImage: "https://images.unsplash.com/photo-1554519934-e32b1629d9ee?w=1200&q=80"
  },

  hero: {
    titulo: "Cabelo, unhas, cílios e sobrancelha no Bethaville.",
    apoio: "No Double Mall, 1º andar. Escolha o serviço e a gente confirma o horário pelo WhatsApp.",
    botao: "Agendar pelo WhatsApp",
    link2: ["#quiz", "Descobrir meu serviço"],
    chipsRotulo: "O que a gente faz",
    chips: [
      { nome: "Cabelo", img: "https://images.unsplash.com/photo-1554519934-e32b1629d9ee", foco: "50% 30%", linha: "Corte, escova, coloração e mechas, a partir de R$ 60." },
      { nome: "Unhas", img: "https://images.unsplash.com/photo-1769687209448-025548dfca8b", foco: "50% 40%", linha: "Mão, pé e alongamento em gel, a partir de R$ 35." },
      { nome: "Cílios", img: "https://images.unsplash.com/photo-1772236617396-2f8460293c07", foco: "50% 30%", linha: "Fio a fio, volume e lash lifting, a partir de R$ 120." },
      { nome: "Sobrancelha", img: "https://images.unsplash.com/photo-1581003250898-36050e78fcd3", foco: "50% 40%", linha: "Design, henna e brow lamination, a partir de R$ 40." }
    ]
  },

  faixa: ["Beleza", "Técnica", "Elegância", "Hair", "Nails", "Lash design", "Sobrancelhas"],

  catalogo: {
    titulo: "Serviços e preços",
    texto: "Toque em \"Adicionar\" nos serviços que quer fazer. A gente soma o preço e o tempo, e você manda tudo numa mensagem só no WhatsApp.",
    aviso: "Serviços, preços e fotos de exemplo, só pra mostrar como fica. A gente troca pela tabela e pelas fotos do salão.",
    botao: "Agendar este",
    mensagem: "Olá, vim pelo site do {nome} e quero agendar {item} (código {codigo}, {preco}). Qual o próximo horário?",
    carrinho: { botaoAdd: "Adicionar", botaoOk: "No horário", enviar: "Agendar tudo", mensagem: "Olá, vim pelo site do {nome} e quero agendar:\n{lista}\nTotal {total}, umas {tempo}. Qual o próximo horário?" },
    rodape: "Preço de cabelo muda com o comprimento e o volume do fio. Manda uma foto no WhatsApp que a gente passa o valor certo antes de marcar.",
    categorias: [
      { nome: "Cabelo", itens: [
        { codigo: "C01", nome: "Corte feminino", desc: "Com lavagem e finalização.", preco: "a partir de R$ 80", min: 60, img: "https://images.unsplash.com/photo-1700760934268-8aa0ef52ce0a" },
        { codigo: "C02", nome: "Escova", desc: "Lisa ou modelada, com lavagem.", preco: "a partir de R$ 60", min: 50, img: "https://images.unsplash.com/photo-1580618672591-eb180b1a973f" },
        { codigo: "C03", nome: "Coloração", desc: "Raiz ou cabelo inteiro.", preco: "a partir de R$ 150", min: 120, img: "https://images.unsplash.com/photo-1707979577466-2d6109c68a45" },
        { codigo: "C04", nome: "Mechas e loiro", desc: "Luzes, morena iluminada e matização.", preco: "a partir de R$ 350", min: 240, img: "https://images.unsplash.com/photo-1707812343087-c9ff9e5abb43" }
      ] },
      { nome: "Unhas", itens: [
        { codigo: "U01", nome: "Manicure", desc: "Cutícula, lixa e esmaltação.", preco: "R$ 35", min: 40, img: "https://images.unsplash.com/photo-1610992015762-45dca7fa3a85" },
        { codigo: "U02", nome: "Pedicure", desc: "Com esfoliação e hidratação.", preco: "R$ 40", min: 50, img: "https://images.unsplash.com/photo-1707725238063-0c54fb6963d1" },
        { codigo: "U03", nome: "Alongamento em gel", desc: "Formato amendoado, quadrado ou bailarina.", preco: "R$ 180", min: 120, img: "https://images.unsplash.com/photo-1777287216954-2b4b22bb6bf2" },
        { codigo: "U04", nome: "Francesinha e decoração", desc: "Esmaltação em gel com desenho.", preco: "R$ 90", min: 60, img: "https://images.unsplash.com/photo-1762373349045-c2decd4ec3f3" }
      ] },
      { nome: "Cílios", itens: [
        { codigo: "L01", nome: "Fio a fio", desc: "Efeito natural, um fio em cada cílio.", preco: "R$ 150", min: 120, img: "https://images.unsplash.com/photo-1683719312734-e31de63957ab" },
        { codigo: "L02", nome: "Volume brasileiro", desc: "Mais cheio, sem pesar.", preco: "R$ 180", min: 150, img: "https://images.unsplash.com/photo-1674049406467-824ea37c7184" },
        { codigo: "L03", nome: "Lash lifting", desc: "Curva no seu próprio cílio, dura 6 semanas.", preco: "R$ 120", min: 60, img: "https://images.unsplash.com/photo-1639629509821-c54cdd984227" },
        { codigo: "L04", nome: "Manutenção", desc: "A cada 15 a 20 dias.", preco: "R$ 100", min: 60, img: "https://images.unsplash.com/photo-1772235616130-b80e12f0ab7a" }
      ] },
      { nome: "Sobrancelha", itens: [
        { codigo: "S01", nome: "Design de sobrancelha", desc: "Medida pelo formato do rosto, na pinça.", preco: "R$ 40", min: 30, img: "https://images.unsplash.com/photo-1792679430491-328fd662ac0c" },
        { codigo: "S02", nome: "Design com henna", desc: "Preenche as falhas, dura de 7 a 15 dias.", preco: "R$ 55", min: 45, img: "https://images.unsplash.com/photo-1785860945533-918a531bcdeb" },
        { codigo: "S03", nome: "Brow lamination", desc: "Fios alinhados pra cima, dura 6 semanas.", preco: "R$ 130", min: 60, img: "https://images.unsplash.com/photo-1783013951101-2d9ed3eac234" },
        { codigo: "S04", nome: "Depilação com linha", desc: "Buço, testa e lateral do rosto.", preco: "R$ 25", min: 20, img: "https://images.unsplash.com/photo-1519415387722-a1c3bbef716c" }
      ] }
    ]
  },

  provador: {
    titulo: "Provador de esmalte",
    texto: "Toque numa cor e veja como fica na mão antes de chegar no salão. Gostou? Manda a cor no WhatsApp que a gente separa o esmalte.",
    foto: "provador-base.jpg", mascara: "provador-mascara.png", brilho: "provador-brilho.png",
    acabamentos: ["Cremoso", "Glitter"],
    botao: "Quero essa cor",
    mensagem: "Olá, vim pelo site do {nome} e quero fazer a unha na cor {cor}, {acabamento}. Qual o próximo horário?",
    cores: [
      { nome: "Vermelho clássico", hex: "#B3122E", desc: "O que nunca sai de moda." },
      { nome: "Nude rosado", hex: "#E0AFA2", desc: "Pra quem quer discreto." },
      { nome: "Nude areia", hex: "#D2AE8C", desc: "Combina com tudo." },
      { nome: "Rosa chiclete", hex: "#E86F9B", desc: "Pro verão." },
      { nome: "Vinho", hex: "#5E1424", desc: "Bom pro inverno e pra festa." },
      { nome: "Lilás", hex: "#A88CCB", desc: "Suave e diferente." },
      { nome: "Azul bebê", hex: "#93B6DB", desc: "Clarinho, quase pastel." },
      { nome: "Verde oliva", hex: "#6F6C46", desc: "O tom da estação." },
      { nome: "Preto", hex: "#1E1C1C", desc: "Curto e quadrado ou longo e amendoado." },
      { nome: "Branco leite", hex: "#F3EEE8", desc: "Fica lindo com francesinha." }
    ]
  },

  antesDepois: {
    titulo: "Antes e depois",
    texto: "Arraste a barra pro lado pra comparar.",
    aviso: "Fotos ilustrativas: aqui o antes é a mesma foto com a cor apagada. A gente troca pelos antes e depois das clientes do salão.",
    itens: [
      { nome: "Loiro", depois: "https://images.unsplash.com/photo-1734111719430-fe4a3973f8af", filtroAntes: "saturate(.25) brightness(.5) contrast(1.05) sepia(.3)", legenda: "Loiro em duas sessões, com teste de mecha antes." },
      { nome: "Hidratação", depois: "https://images.unsplash.com/photo-1605980766335-d3a41c7332a1", filtroAntes: "saturate(.45) brightness(.78) contrast(.8) blur(.6px)", legenda: "Hidratação com escova modelada." },
      { nome: "Unha", depois: "https://images.unsplash.com/photo-1607779097040-26e80aa78e66", filtroAntes: "saturate(.15) brightness(.92) contrast(.9)", legenda: "Esmaltação em gel com glitter na ponta." }
    ]
  },

  quiz: {
    chamada: "Não sabe o que escolher? Responde 3 perguntas e a gente indica.",
    botaoAbrir: "Fazer o teste",
    rotuloResultado: "Pra você, a gente indica",
    botao: "Agendar pelo WhatsApp",
    botaoHorario: "Pôr no meu horário",
    mensagem: "Olá, vim pelo site do {nome}. Fiz o teste e deu {resultado}. Qual o próximo horário?",
    perguntas: [
      { p: "O que mais te incomoda hoje?", opcoes: [
        { t: "O cabelo está sem vida", v: { cabelo: 3 } },
        { t: "A unha quebra ou está sem cuidado", v: { unhas: 3 } },
        { t: "O olhar parece cansado", v: { cilios: 3 } },
        { t: "A sobrancelha tem falhas", v: { sobrancelha: 3 } }
      ] },
      { p: "Quanto tempo você tem?", opcoes: [
        { t: "Uma horinha no almoço", v: { sobrancelha: 2, unhas: 1 } },
        { t: "Uma tarde", v: { cabelo: 1, cilios: 2 } },
        { t: "O dia todo, quero me cuidar", v: { dia: 3 } }
      ] },
      { p: "É pra quê?", opcoes: [
        { t: "Dia a dia, quero praticidade", v: { cilios: 1, sobrancelha: 1, unhas: 1 } },
        { t: "Tenho festa ou evento", v: { dia: 2, cabelo: 1 } },
        { t: "Quero mudar o visual", v: { cabelo: 3 } }
      ] }
    ],
    resultados: {
      cabelo: { titulo: "Mechas e loiro", texto: "O cabelo é o que mais vai fazer diferença. Começa com uma avaliação do fio e o teste de mecha.", preco: "a partir de R$ 350", img: "https://images.unsplash.com/photo-1707812343087-c9ff9e5abb43", codigos: ["C04"] },
      unhas: { titulo: "Alongamento em gel", texto: "Pra unha que quebra, o gel dá resistência e dura umas 3 semanas sem lascar.", preco: "R$ 180", img: "https://images.unsplash.com/photo-1777287216954-2b4b22bb6bf2", codigos: ["U03"] },
      cilios: { titulo: "Lash lifting", texto: "Curva no seu próprio cílio, sem extensão. Abre o olhar e dura umas 6 semanas.", preco: "R$ 120", img: "https://images.unsplash.com/photo-1772236617396-2f8460293c07", codigos: ["L03"] },
      sobrancelha: { titulo: "Design com henna", texto: "A henna preenche as falhas e o design acerta o formato pelo seu rosto. Leva uns 45 minutos.", preco: "R$ 55", img: "https://images.unsplash.com/photo-1785860945533-918a531bcdeb", codigos: ["S02"] },
      dia: { titulo: "Dia da beleza", texto: "Escova, mão e pé e design de sobrancelha numa visita só, um atrás do outro.", preco: "R$ 190", img: "https://images.unsplash.com/photo-1562322140-8baeececf3df", codigos: ["C02", "U01", "U02", "S01"] }
    }
  },

  manifesto: {
    texto: "Beleza com técnica: a cliente sai com a mesma cor que viu na foto. Loiro passa por teste de mecha, sobrancelha é medida antes de tirar o primeiro fio e a unha em gel tem retorno grátis se descolar em 7 dias.",
    fotos: ["https://images.unsplash.com/photo-1785456411888-c2e842552820", "https://images.unsplash.com/photo-1633955726992-2b7c0d2d2a69"]
  },

  modalidades: {
    titulo: "Pra cada ocasião",
    texto: "Da manutenção do mês ao dia do casamento.",
    aviso: "Prazos e valores de exemplo, só pra mostrar como fica. A gente troca pelos dados reais do salão.",
    dica: "Arraste pro lado pra ver todas.",
    itens: [
      { nome: "Manutenção do mês", publico: "Pra andar sempre em dia", horarios: ["Unha a cada 15 dias", "Cílios a cada 20 dias"], desc: "A gente já deixa o próximo horário marcado quando você sai, e avisa no WhatsApp um dia antes.", img: "https://images.unsplash.com/photo-1632345031435-8727f6897d53?w=800&q=75" },
      { nome: "Loiro e mudança de cor", publico: "Quem quer mudar de cor", horarios: ["Teste de mecha antes", "Sessão de 3 a 5 horas"], desc: "Primeiro a gente vê a saúde do fio e faz o teste. Se o cabelo não aguentar o loiro de uma vez, a mudança vai em duas sessões.", img: "https://images.unsplash.com/photo-1634449571017-5fecfd26ad76?w=800&q=75" },
      { nome: "Noiva e madrinhas", publico: "Casamento, formatura e 15 anos", horarios: ["Teste de penteado antes", "No salão ou no local da festa"], desc: "Penteado, maquiagem e unha no mesmo lugar. A noiva faz o teste umas três semanas antes e as madrinhas entram na mesma agenda.", img: "https://images.unsplash.com/photo-1672788725446-c303ec2b318e?w=800&q=75" },
      { nome: "Dia da beleza", publico: "Tudo numa visita só", horarios: ["Cabelo, unha e sobrancelha", "Umas 4 horas no salão"], desc: "Escova, mão e pé e design de sobrancelha um atrás do outro, com café enquanto espera.", img: "https://images.unsplash.com/photo-1562322140-8baeececf3df?w=800&q=75" }
    ]
  },

  planos: {
    titulo: "Pacotes",
    texto: "Pra quem faz sempre os mesmos serviços. Sai mais barato que pagar um por um.",
    aviso: "Valores de exemplo, só pra mostrar como fica. A gente troca pelos preços do salão.",
    itens: [
      { nome: "Mão e pé", preco: "R$ 70", periodo: "por visita", inclui: ["Manicure e pedicure", "Esmalte comum ou cremoso"] },
      { nome: "Dia da beleza", preco: "R$ 190", periodo: "por visita", inclui: ["Escova", "Mão e pé", "Design de sobrancelha"], destaque: "Mais pedido" },
      { nome: "Noiva", preco: "R$ 890", periodo: "pacote", inclui: ["Teste de penteado", "Penteado e maquiagem no dia", "Unha em gel"] }
    ],
    rodape: "Pix, cartão de crédito em até 3x sem juros e débito. Pra desmarcar, avisa com 24 horas de antecedência."
  },

  galeria: {
    titulo: "O salão",
    texto: "No 1º andar do Double Mall Bethaville. Algumas fotos são do nosso Instagram, as outras são de exemplo.",
    fotos: [
      { img: "g-make.jpg", legenda: "Maquiagem de festa feita aqui" },
      { img: "g-unhas.jpg", legenda: "Gel com francesinha e flor" },
      { img: "g-recepcao.jpg", legenda: "O R da recepção", semFiltro: true },
      { img: "https://images.unsplash.com/photo-1637777277435-3c44f82fd0c9", legenda: "As cadeiras de cabelo" },
      { img: "https://images.unsplash.com/photo-1619607146034-5a05296c8f9a", legenda: "Parede de esmaltes" },
      { img: "https://images.unsplash.com/photo-1717160675643-53a7a2ebaa9f", legenda: "Hidratação no lavatório" }
    ]
  },

  professor: {
    titulo: "Quem atende",
    nome: "Equipe Rivelle",
    cargo: "Cabeleireiras, manicures e lash designer",
    texto: "Cada área tem a sua profissional: quem faz o seu loiro não é a mesma que faz a sua unha. Na primeira visita a gente pergunta o que você já fez no cabelo e o que deu errado antes, pra não repetir.",
    foto: "equipe.jpg",
    legendaFoto: "A equipe do Studio Rivelle",
    fatos: [["Cabelo", "Corte, cor e loiro"], ["Unhas", "Mão, pé e gel"], ["Olhar", "Cílios e sobrancelha"]]
  },

  contato: {
    titulo: "Onde fica",
    endereco: "Av. Trindade, 344, Double Mall Bethaville, 1º andar, Barueri, 06404-326",
    referencia: "Dentro do Double Mall, no 1º andar",
    google: "",
    horario: [["Terça a sexta", "9h às 20h"], ["Sábado", "8h às 18h"], ["Domingo e segunda", "Fechado"]],
    faqTitulo: "Dúvidas de quem vai marcar",
    faq: [
      { p: "Precisa marcar horário?", r: "Precisa. Chama no WhatsApp com o serviço e o dia que prefere, e a gente responde com os horários livres." },
      { p: "Quanto custa o meu loiro?", r: "Depende do comprimento, do volume e do que já tem de química no fio. Manda uma foto do cabelo solto, de costas, que a gente passa o valor antes de marcar." },
      { p: "A unha em gel estraga a unha natural?", r: "Não, se a retirada for feita aqui. O que estraga é arrancar em casa. A manutenção é a cada 20 dias." },
      { p: "Quanto tempo dura a extensão de cílios?", r: "Uns 20 dias até a manutenção. Nas primeiras 24 horas não pode molhar nem usar rímel." },
      { p: "E se eu precisar desmarcar?", r: "Avisa com 24 horas de antecedência pelo WhatsApp que a gente remarca sem custo." }
    ]
  },

  rodape: "Studio Rivelle, cabelo, unhas, lash design e sobrancelha no Double Mall Bethaville, em Barueri."
}
