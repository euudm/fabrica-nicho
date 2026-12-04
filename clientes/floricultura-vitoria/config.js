{
  estilo: "d",
  nome: "Floricultura Vitória",
  complemento: "Flores e presentes",
  nicho: "Floricultura",
  tipoSchema: "Florist",
  whatsapp: "11980932932",
  telefone: "11980932932",
  cidade: "São Paulo",
  bairro: "Centro",
  uf: "SP",
  endereco: "Rua de exemplo, 100, Centro",
  pontoReferencia: "",
  mapsEmbed: "https://www.google.com/maps?q=S%C3%A3o+Paulo+SP&z=12&output=embed",
  cor: "#1F5E3A",            /* verde das folhas do logo */
  corClara: "#F2A7BE",       /* rosa da flor do logo */
  fundo: "#F2F1E8",          /* creme do oval do logo */
  tinta: "#16201A",
  marca: { img: "logo.png", prop: 1, noHero: true },
  duotone: false,            /* flor é cor: as fotos das seções escuras ficam coloridas */
  mensagemWhatsApp: "Olá, vim pelo site da {nome} e quero fazer um pedido.",
  menu: [["#catalogo", "Catálogo"], ["#horarios", "Entrega"], ["#planos", "Tamanhos"], ["#professor", "A florista"], ["#contato", "Onde fica"]],

  seo: {
    title: "Floricultura Vitória | Buquês, arranjos e orquídeas com entrega no mesmo dia",
    description: "Buquês, arranjos, orquídeas e girassóis com entrega no mesmo dia. Escolha no catálogo e peça pelo WhatsApp com o código da peça.",
    ogImage: "https://images.unsplash.com/photo-1606101083393-bded314215cd?w=1200&q=80"
  },

  hero: {
    titulo: "Buquê pra entregar hoje, montado na hora.",
    apoio: "Escolha no catálogo e mande o código no WhatsApp. Pedido até as 15h chega hoje, com cartão escrito à mão.",
    botao: "Pedir pelo WhatsApp",
    link2: ["#catalogo", "Ver o catálogo"],
    chipsRotulo: "Tipos de flor",
    chips: [
      { nome: "Buquês", img: "https://images.unsplash.com/photo-1606101083393-bded314215cd", foco: "50% 50%", linha: "A partir de R$ 89, com cartão escrito à mão." },
      { nome: "Arranjos", img: "https://images.unsplash.com/photo-1558879787-4c4aea1fbb83", foco: "50% 45%", linha: "Pra mesa, recepção e evento, a partir de R$ 139." },
      { nome: "Orquídeas", img: "https://images.unsplash.com/photo-1652550808231-aababe6cf419", foco: "50% 50%", linha: "No vaso de cerâmica, a partir de R$ 119." }
    ]
  },

  faixa: ["Buquês", "Arranjos", "Orquídeas", "Girassóis", "Entrega no mesmo dia", "Cartão escrito à mão"],

  catalogo: {
    titulo: "Catálogo",
    texto: "Cada peça tem um código. Toque em \"Pedir este\" e a mensagem já chega pra gente com o nome e o código, aí é só combinar o endereço e o cartão.",
    aviso: "Peças, preços e fotos de exemplo, só pra mostrar como fica. A gente troca pelas fotos e valores da floricultura.",
    botao: "Pedir este",
    mensagem: "Olá, vim pelo site da {nome} e quero o {item} (código {codigo}, {preco}). Pode entregar hoje?",
    rodape: "As flores mudam com a estação: se faltar alguma, a florista avisa no WhatsApp e sugere a troca antes de montar.",
    categorias: [
      { nome: "Buquês", itens: [
        { codigo: "B01", nome: "Rosas cor-de-rosa", desc: "12 rosas com papel de seda branco.", preco: "R$ 149", img: "https://images.unsplash.com/photo-1523693916903-027d144a2b7d" },
        { codigo: "B02", nome: "Buquê branco", desc: "Rosas, lisianthus e eucalipto no kraft.", preco: "R$ 169", img: "https://images.unsplash.com/photo-1523694576729-dc99e9c0f9b4" },
        { codigo: "B03", nome: "Flores do dia", desc: "Mix da estação, a florista escolhe.", preco: "R$ 89", img: "https://images.unsplash.com/photo-1780892057871-a58ab617718f" },
        { codigo: "B04", nome: "Flores secas", desc: "Dura meses, sem água.", preco: "R$ 119", img: "https://images.unsplash.com/photo-1622658641558-235f26dd270b" }
      ] },
      { nome: "Arranjos", itens: [
        { codigo: "A01", nome: "Vaso pêssego", desc: "Rosas e cravos no vidro.", preco: "R$ 179", img: "https://images.unsplash.com/photo-1572454591674-2739f30d8c40" },
        { codigo: "A02", nome: "Arranjo de recepção", desc: "Girassol, hortênsia e rosas, 70 cm.", preco: "R$ 289", img: "https://images.unsplash.com/photo-1778101410311-6cca527142d6" },
        { codigo: "A03", nome: "Gladíolos laranja", desc: "Arranjo alto pra aparador.", preco: "R$ 159", img: "https://images.unsplash.com/photo-1603178455924-ef33372953bb" },
        { codigo: "A04", nome: "Peônias", desc: "No vaso de cerâmica cinza.", preco: "R$ 229", img: "https://images.unsplash.com/photo-1435783459217-ee7fe5414abe" }
      ] },
      { nome: "Orquídeas", itens: [
        { codigo: "O01", nome: "Orquídea rosa", desc: "Phalaenopsis de 2 hastes.", preco: "R$ 159", img: "https://images.unsplash.com/photo-1618080578815-335456280012" },
        { codigo: "O02", nome: "Orquídea branca", desc: "No cachepô branco.", preco: "R$ 139", img: "https://images.unsplash.com/photo-1614899767482-dca7c5cedf70" },
        { codigo: "O03", nome: "Mini orquídea", desc: "Cabe na mesa do escritório.", preco: "R$ 119", img: "https://images.unsplash.com/photo-1649531373165-f451adc09418" },
        { codigo: "O04", nome: "Orquídea na cerâmica", desc: "Vaso de cerâmica artesanal.", preco: "R$ 169", img: "https://images.unsplash.com/photo-1687299443525-96f91e129053" }
      ] },
      { nome: "Girassóis", itens: [
        { codigo: "G01", nome: "Girassóis no kraft", desc: "6 girassóis com folhagem.", preco: "R$ 129", img: "https://images.unsplash.com/photo-1629386255808-c3ceb405173c" },
        { codigo: "G02", nome: "Girassóis no vaso", desc: "3 girassóis no vidro.", preco: "R$ 99", img: "https://images.unsplash.com/photo-1757681843238-dd02aee97906" },
        { codigo: "G03", nome: "Maço de girassóis", desc: "10 hastes, sem embrulho.", preco: "R$ 149", img: "https://images.unsplash.com/photo-1775364856427-718acc9ace19" },
        { codigo: "G04", nome: "Girassol de presente", desc: "Buquê com fita e cartão.", preco: "R$ 119", img: "https://images.unsplash.com/photo-1601884928885-92a922f7962f" }
      ] }
    ]
  },

  manifesto: {
    texto: "Toda manhã chega flor do Ceagesp. A gente monta na hora do pedido, escreve o cartão à mão e entrega no mesmo dia.",
    fotos: ["https://images.unsplash.com/photo-1709294728779-6be509d45255", "https://images.unsplash.com/photo-1642751652611-bb9a7cad58a3"]
  },

  modalidades: {
    titulo: "Como a gente entrega",
    texto: "Entrega de segunda a sábado, com foto do buquê antes de sair da loja.",
    aviso: "Prazos e valores de exemplo, só pra mostrar como fica. A gente troca pelos dados reais da floricultura.",
    dica: "Arraste pro lado pra ver todas.",
    itens: [
      { nome: "No mesmo dia", publico: "Pedido até as 15h", horarios: ["Na cidade: R$ 15", "Grande SP: a combinar"], desc: "Você escolhe a peça, manda o endereço e o texto do cartão. Antes de sair, mandamos a foto do que vai ser entregue.", img: "https://images.unsplash.com/photo-1567696153798-9111f9cd3d0d?w=800&q=75" },
      { nome: "Casamento e evento", publico: "Pedido com 15 dias", horarios: ["Visita pra orçamento", "Montagem no local"], desc: "Buquê de noiva, arranjo de mesa, igreja e recepção. A florista vai até o espaço, mede e monta tudo no dia.", img: "https://images.unsplash.com/photo-1487530811176-3780de880c2d?w=800&q=75" },
      { nome: "Flor toda semana", publico: "Pra casa, consultório e loja", horarios: ["Toda segunda de manhã", "Troca do arranjo incluída"], desc: "Um arranjo novo por semana, com as flores da estação. Recolhemos o velho quando entregamos o novo.", img: "https://images.unsplash.com/photo-1491994336086-44f5d76dd8f2?w=800&q=75" }
    ]
  },

  planos: {
    titulo: "Tamanhos de buquê",
    texto: "Vale pra qualquer flor do catálogo. O cartão escrito à mão vai em todos.",
    aviso: "Valores de exemplo, só pra mostrar como fica. A gente troca pelos preços da floricultura.",
    itens: [
      { nome: "Pequeno", preco: "R$ 89", periodo: "6 hastes", inclui: ["Papel de seda ou kraft", "Cartão escrito à mão"] },
      { nome: "Médio", preco: "R$ 149", periodo: "12 hastes", inclui: ["Folhagem e flor de preenchimento", "Laço de cetim"], destaque: "Mais pedido" },
      { nome: "Grande", preco: "R$ 249", periodo: "24 hastes", inclui: ["Embrulho duplo", "Caixa pra viagem"] }
    ],
    rodape: "Aceitamos Pix, cartão de crédito e débito. Entrega a partir de R$ 15."
  },

  galeria: {
    titulo: "A loja",
    texto: "Balde de rosa, prateleira de vaso e o balcão onde os buquês são montados.",
    fotos: [
      { img: "https://images.unsplash.com/photo-1558861122-40aa75d3a841", legenda: "A porta da loja de manhã" },
      { img: "https://images.unsplash.com/photo-1487070183336-b863922373d4", legenda: "Flores do dia na calçada" },
      { img: "https://images.unsplash.com/photo-1589244159943-460088ed5c92", legenda: "Rosas nos baldes" },
      { img: "https://images.unsplash.com/photo-1565695951564-007d8f297e48", legenda: "Buquês prontos pra entrega" },
      { img: "https://images.unsplash.com/photo-1531058240690-006c446962d8", legenda: "O balcão de montagem" },
      { img: "https://images.unsplash.com/photo-1564046710162-5959a502ffe6", legenda: "Rosas de todas as cores" }
    ]
  },

  professor: {
    titulo: "A florista",
    nome: "Florista da Vitória",
    cargo: "Monta todos os buquês da loja",
    texto: "Escolhe as flores no Ceagesp de madrugada, monta cada pedido na hora e escreve os cartões. Se você não sabe o que mandar, conta pra quem é e ela sugere pelo WhatsApp.",
    foto: "https://images.unsplash.com/photo-1593011951342-8426e949371f",
    legendaFoto: "A florista com flores do dia",
    fatos: [["Flores", "Do Ceagesp, toda manhã"], ["Cartão", "Escrito à mão"], ["Entrega", "Segunda a sábado"]]
  },

  contato: {
    titulo: "Onde fica",
    endereco: "Rua de exemplo, 100, Centro, São Paulo",
    referencia: "",
    google: "",
    horario: [["Segunda a sexta", "8h às 19h"], ["Sábado", "8h às 14h"], ["Domingo", "Fechado"]],
    faqTitulo: "Dúvidas de quem vai pedir",
    faq: [
      { p: "Entregam no mesmo dia?", r: "Sim, pedido confirmado até as 15h sai no mesmo dia na cidade de São Paulo." },
      { p: "Como faço o pedido?", r: "Escolha a peça no catálogo e toque em \"Pedir este\". A mensagem já chega com o código, e no WhatsApp a gente combina endereço, horário e cartão." },
      { p: "Dá pra mandar sem dizer quem enviou?", r: "Dá. O cartão vai sem nome, e o entregador não informa quem fez o pedido." },
      { p: "A flor da foto é a mesma que chega?", r: "O modelo é o mesmo. Se uma flor faltar no dia, avisamos antes e sugerimos a troca, e você recebe a foto do buquê pronto antes da entrega." },
      { p: "Quanto tempo as flores duram?", r: "Rosa e girassol duram de 5 a 7 dias trocando a água. A orquídea floresce por 2 a 3 meses e volta a florir." }
    ]
  },

  rodape: "Floricultura Vitória, buquês, arranjos e orquídeas com entrega no mesmo dia. Pedidos pelo WhatsApp (11) 98093-2932."
}
