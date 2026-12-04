{
  estilo: "d",
  nome: "M.I. Lingerie",
  complemento: "Moda íntima",
  nicho: "Loja de lingerie",
  tipoSchema: "ClothingStore",
  whatsapp: "11974153294",
  telefone: "11974153294",
  cidade: "São Paulo",
  bairro: "Centro",
  uf: "SP",
  endereco: "Rua de exemplo, 200, Centro",
  pontoReferencia: "",
  mapsEmbed: "https://www.google.com/maps?q=S%C3%A3o+Paulo+SP&z=12&output=embed",
  cor: "#8A0F16",            /* vermelho do selo */
  corClara: "#EBC7A4",       /* champanhe das rendas do cartaz */
  fundo: "#F6EDE6",          /* nude */
  tinta: "#1F1213",
  marca: { img: "logo.png", prop: 1, noHero: true },
  duotone: false,            /* a cor da peça é o produto: fotos coloridas */
  mensagemWhatsApp: "Olá, vim pelo site da {nome} e queria tirar uma dúvida.",
  menu: [["#catalogo", "Catálogo"], ["#horarios", "Como comprar"], ["#planos", "Kits presente"], ["#professor", "A consultora"], ["#contato", "Onde fica"]],

  seo: {
    title: "M.I. Lingerie | Moda íntima: sutiãs, conjuntos e pijamas do P ao GG",
    description: "Sutiãs, conjuntos, pijamas e camisolas do P ao GG. Escolha no catálogo e peça pelo WhatsApp com o código da peça. Entrega em embalagem discreta.",
    ogImage: "https://images.unsplash.com/photo-1694290340663-65804773ce7a?w=1200&q=80"
  },

  hero: {
    titulo: "Lingerie e pijama do P ao GG.",
    apoio: "Escolha no catálogo e mande o código no WhatsApp. A gente confirma o seu tamanho antes de separar.",
    botao: "Pedir pelo WhatsApp",
    link2: ["#catalogo", "Ver o catálogo"],
    chipsRotulo: "O que tem na loja",
    chips: [
      { nome: "Lingerie", img: "https://images.unsplash.com/photo-1631242362679-d1d4d2d52af1", foco: "50% 30%", linha: "Sutiã com bojo, sem bojo e de renda, a partir de R$ 59." },
      { nome: "Pijamas", img: "https://images.unsplash.com/photo-1766056278944-ca0e4f49e61f", foco: "50% 30%", linha: "Algodão pro dia a dia e cetim pra presente, a partir de R$ 99." },
      { nome: "Camisolas", img: "https://images.unsplash.com/photo-1767972463565-5a9387059b01", foco: "50% 35%", linha: "Camisola de alcinha e robe, a partir de R$ 89." }
    ]
  },

  faixa: ["Sutiãs", "Conjuntos", "Pijamas", "Camisolas", "Do P ao GG", "Embalagem discreta"],

  catalogo: {
    titulo: "Catálogo",
    texto: "Cada peça tem um código. Toque em \"Pedir este\" e a mensagem já chega com o nome e o código. No WhatsApp a gente confirma tamanho, cor e entrega.",
    aviso: "Peças, preços e fotos de exemplo, só pra mostrar como fica. A gente troca pelas fotos e valores da loja.",
    botao: "Pedir este",
    mensagem: "Olá, vim pelo site da {nome} e quero o {item} (código {codigo}, {preco}). Tem no meu tamanho?",
    rodape: "Não sabe o tamanho? Manda a medida do busto e do quadril no WhatsApp que a consultora indica o certo.",
    categorias: [
      { nome: "Sutiãs", itens: [
        { codigo: "S01", nome: "Sutiã floral com bojo", desc: "Aro e alça regulável, do 40 ao 48.", preco: "R$ 79", img: "https://images.unsplash.com/photo-1694290340663-65804773ce7a" },
        { codigo: "S02", nome: "Sutiã de renda preta", desc: "Sem bojo, renda francesa.", preco: "R$ 89", img: "https://images.unsplash.com/photo-1599839770015-53df36f312a8" },
        { codigo: "S03", nome: "Sutiã branco de renda", desc: "Com aro e bojo fino.", preco: "R$ 99", img: "https://images.unsplash.com/photo-1587631550085-2d4bed859ea9" },
        { codigo: "S04", nome: "Bralette vinho", desc: "Sem aro e sem bojo, renda.", preco: "R$ 59", img: "https://images.unsplash.com/photo-1572109754335-3807540beef2" }
      ] },
      { nome: "Conjuntos", itens: [
        { codigo: "C01", nome: "Conjunto azul-marinho", desc: "Sutiã de renda e calcinha fio.", preco: "R$ 149", img: "https://images.unsplash.com/photo-1642945667252-c0a68e4c2904" },
        { codigo: "C02", nome: "Conjunto canelado", desc: "Top e calcinha cintura alta, algodão.", preco: "R$ 119", img: "https://images.unsplash.com/photo-1657753023885-7e30e39bf039" },
        { codigo: "C03", nome: "Conjunto turquesa", desc: "Meia-taça com renda.", preco: "R$ 159", img: "https://images.unsplash.com/photo-1778863663181-2ae9f04df79f" },
        { codigo: "C04", nome: "Conjunto preto e nude", desc: "Tule bordado e calcinha de renda.", preco: "R$ 169", img: "https://images.unsplash.com/photo-1778438936256-8c6834d0a468" }
      ] },
      { nome: "Pijamas", itens: [
        { codigo: "P01", nome: "Pijama azul de botão", desc: "Manga longa e calça, viscose.", preco: "R$ 159", img: "https://images.unsplash.com/photo-1768696082915-bdc6774f94c7" },
        { codigo: "P02", nome: "Pijama creme com vivo", desc: "Manga longa, vivo preto.", preco: "R$ 169", img: "https://images.unsplash.com/photo-1768696083097-600943ad9d05" },
        { codigo: "P03", nome: "Pijama rosa", desc: "Malha macia, manga longa.", preco: "R$ 139", img: "https://images.unsplash.com/photo-1768696082668-411638a55476" },
        { codigo: "P04", nome: "Pijama de cetim rosa", desc: "Camisa e calça, bom pra presente.", preco: "R$ 189", img: "https://images.unsplash.com/photo-1770294760762-1cd821ecc567" }
      ] },
      { nome: "Camisolas e robes", itens: [
        { codigo: "R01", nome: "Robe de cetim rosê", desc: "Faixa na cintura, até o joelho.", preco: "R$ 179", img: "https://images.unsplash.com/photo-1766056278976-87f269e3b69c" },
        { codigo: "R02", nome: "Robe azul-claro", desc: "Cetim com vivo branco.", preco: "R$ 179", img: "https://images.unsplash.com/photo-1770294759006-356f25f4f156" },
        { codigo: "R03", nome: "Robe de veludo preto", desc: "Longo, pro inverno.", preco: "R$ 219", img: "https://images.unsplash.com/photo-1759229874871-1dd3fb8c4619" },
        { codigo: "R04", nome: "Camisola com renda", desc: "Alcinha, cetim preto.", preco: "R$ 99", img: "https://images.unsplash.com/photo-1770294758971-44fa1eae61a3" }
      ] }
    ]
  },

  manifesto: {
    texto: "Aqui a consultora pergunta a sua medida antes de mostrar a peça. Tem do P ao GG, sutiã do 40 ao 50, e o pacote sai fechado, sem o nome da loja por fora.",
    fotos: ["https://images.unsplash.com/photo-1769420290265-6359445daaa4", "https://images.unsplash.com/photo-1777566131330-43fd5946c8f8"]
  },

  modalidades: {
    titulo: "Como comprar",
    texto: "Na loja, pelo WhatsApp ou com entrega em casa. Você escolhe.",
    aviso: "Prazos e valores de exemplo, só pra mostrar como fica. A gente troca pelos dados reais da loja.",
    dica: "Arraste pro lado pra ver todas.",
    itens: [
      { nome: "Provador com consultora", publico: "Na loja, sem pressa", horarios: ["Segunda a sábado", "Hora marcada pelo WhatsApp"], desc: "A consultora tira a medida, separa três ou quatro modelos no seu tamanho e espera do lado de fora do provador.", img: "https://images.unsplash.com/photo-1758520387423-9b8034d909d4?w=800&q=75" },
      { nome: "Pedido pelo WhatsApp", publico: "Entrega em São Paulo", horarios: ["Na cidade: R$ 15", "Grande SP: a combinar"], desc: "Escolhe no catálogo, manda o código e a medida. A peça vai num pacote fechado, sem o nome da loja por fora.", img: "https://images.unsplash.com/photo-1594631775771-890a902ae42d?w=800&q=75" },
      { nome: "Presente pra alguém", publico: "Namorado, marido, amiga", horarios: ["Caixa com laço e cartão", "Troca garantida em 30 dias"], desc: "Não sabe o tamanho dela? Conta o que ela costuma usar que a consultora ajuda a acertar, e a troca fica liberada.", img: "https://images.unsplash.com/photo-1572358764342-612d02e2d2d2?w=800&q=75" }
    ]
  },

  planos: {
    titulo: "Kits presente",
    texto: "Montados na caixa, com laço e cartão escrito à mão. A peça de dentro você escolhe no catálogo.",
    aviso: "Valores de exemplo, só pra mostrar como fica. A gente troca pelos preços da loja.",
    itens: [
      { nome: "Mimo", preco: "R$ 99", periodo: "1 peça", inclui: ["Sutiã ou camisola", "Caixa com laço"] },
      { nome: "Conjunto", preco: "R$ 179", periodo: "2 peças", inclui: ["Conjunto de renda", "Sachê perfumado", "Cartão escrito à mão"], destaque: "Mais pedido" },
      { nome: "Noite", preco: "R$ 299", periodo: "3 peças", inclui: ["Conjunto + robe de cetim", "Caixa grande com papel de seda"] }
    ],
    rodape: "Pix, cartão de crédito em até 3x sem juros e débito. Troca em até 30 dias com a etiqueta."
  },

  galeria: {
    titulo: "A loja",
    texto: "Arara de pijama, gaveta de sutiã separada por tamanho e um provador com espelho grande.",
    fotos: [
      { img: "https://images.unsplash.com/photo-1621261027519-a71ac66d5a68", legenda: "A arara da entrada" },
      { img: "https://images.unsplash.com/photo-1595991209266-5ff5a3a2f008", legenda: "Pijamas e robes" },
      { img: "https://images.unsplash.com/photo-1718985342149-7178154e0aee", legenda: "O balcão" },
      { img: "https://images.unsplash.com/photo-1576354516512-84b6fd898707", legenda: "Cabides por cor" },
      { img: "https://images.unsplash.com/photo-1761333478911-1ad6a29aca36", legenda: "A vitrine" },
      { img: "https://images.unsplash.com/photo-1745091950522-52e3751e2b20", legenda: "Renda que chega toda semana" }
    ]
  },

  professor: {
    titulo: "A consultora",
    nome: "Consultora da M.I.",
    cargo: "Atende na loja e no WhatsApp",
    texto: "Tira a medida, sabe de cabeça o que veste bem em cada marca e responde no WhatsApp com foto da peça no cabide. Se ficar em dúvida entre dois tamanhos, ela separa os dois pra você provar.",
    foto: "https://images.unsplash.com/photo-1753161618091-b4cf35b9aa99",
    legendaFoto: "A consultora entre as araras da loja",
    fatos: [["Tamanhos", "Do P ao GG"], ["Sutiã", "Do 40 ao 50"], ["Troca", "Em até 30 dias"]]
  },

  contato: {
    titulo: "Onde fica",
    endereco: "Rua de exemplo, 200, Centro, São Paulo",
    referencia: "",
    google: "",
    horario: [["Segunda a sexta", "9h às 19h"], ["Sábado", "9h às 15h"], ["Domingo", "Fechado"]],
    faqTitulo: "Dúvidas de quem vai comprar",
    faq: [
      { p: "Como sei o meu tamanho?", r: "Manda no WhatsApp a medida do busto, de baixo do busto e do quadril. A consultora indica o tamanho de cada modelo, porque varia de marca pra marca." },
      { p: "Dá pra trocar se não servir?", r: "Dá, em até 30 dias, com a etiqueta e a peça sem uso. Calcinha só troca se estiver lacrada, por higiene." },
      { p: "A entrega é discreta?", r: "É. O pacote vai fechado, sem o nome da loja por fora, e o entregador só entrega pra quem fez o pedido ou pra quem você indicar." },
      { p: "Tem tamanho grande?", r: "Tem. A maioria dos modelos vai até o GG, e sutiã até o 50. Se o modelo que você quer não tiver, a gente avisa antes." },
      { p: "Posso dar de presente sem saber o tamanho?", r: "Pode. Conta pra consultora o tamanho que ela usa de blusa e de calça, e a troca fica liberada caso não sirva." }
    ]
  },

  rodape: "M.I. Lingerie, moda íntima do P ao GG: lingerie, pijamas e camisolas. Atendimento por WhatsApp e ligação."
}
