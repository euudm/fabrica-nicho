{
  estilo: "d",
  nome: "AB Beauty Studio",
  complemento: "Unhas, olhar e pele",
  nicho: "Salão de beleza",
  tipoSchema: "BeautySalon",
  whatsapp: "[WHATSAPP]",
  telefone: "[WHATSAPP]",
  cidade: "São Paulo",
  bairro: "Centro",
  uf: "SP",
  endereco: "Rua de exemplo, 100, Centro",
  pontoReferencia: "Endereço de exemplo",
  mapsEmbed: "https://www.google.com/maps?q=Sao+Paulo+SP&z=12&output=embed",
  cor: "#3B3631",            /* café escuro, puxado do traço preto do logo do Ângelo */
  corClara: "#E4D9CA",       /* areia do fundo do logo */
  fundo: "#F1ECE4",
  tinta: "#151311",
  marca: { img: "logo.png", imgClaro: "logo-claro.png", prop: 1.7, noHero: true },
  mensagemWhatsApp: "Olá, vim pelo site do {nome} e queria marcar um horário.",
  menu: [["#catalogo", "Serviços"], ["#provador", "Provador"], ["#planos", "Pacotes"], ["#professor", "Nail designer"], ["#contato", "Onde fica"]],

  seo: {
    title: "AB Beauty Studio | Unhas, sobrancelha, cílios e pele",
    description: "Manicure, pedicure e unha em gel com o nail designer Ângelo Gustavo, design de sobrancelha, brow lamination, lifting e alongamento de cílios e cuidados com a pele. Veja os preços e marque pelo WhatsApp.",
    ogImage: "https://images.unsplash.com/photo-1758178309407-6562d1687b01?w=1200&q=80"
  },

  hero: {
    titulo: "Unhas, sobrancelha, cílios e pele.",
    apoio: "As unhas são com o nail designer Ângelo Gustavo. Escolha o serviço e a gente confirma o horário pelo WhatsApp.",
    botao: "Agendar pelo WhatsApp",
    link2: ["#quiz", "Descobrir meu serviço"],
    chipsRotulo: "O que a gente faz",
    chips: [
      { nome: "Unhas", img: "https://images.unsplash.com/photo-1758178309407-6562d1687b01", foco: "50% 55%", linha: "Mão, pé, gel e alongamento, a partir de R$ 35." },
      { nome: "Sobrancelha", img: "https://images.unsplash.com/photo-1792679430491-328fd662ac0c", foco: "50% 35%", linha: "Design, henna e brow lamination, a partir de R$ 40." },
      { nome: "Cílios", img: "https://images.unsplash.com/photo-1674049406467-824ea37c7184", foco: "50% 40%", linha: "Lifting e alongamento fio a fio, a partir de R$ 120." },
      { nome: "Pele", img: "https://images.unsplash.com/photo-1761718209835-c8586b7dcac0", foco: "50% 40%", linha: "Limpeza de pele e hidratação, a partir de R$ 110." }
    ]
  },

  faixa: ["Manicure", "Pedicure", "Unha em gel", "Sobrancelha", "Brow lamination", "Cílios", "Cuidados com a pele"],

  catalogo: {
    titulo: "Serviços e preços",
    texto: "Toque em \"Adicionar\" nos serviços que quer fazer. A gente soma o preço e o tempo, e você manda tudo numa mensagem só no WhatsApp.",
    aviso: "Preços e fotos de exemplo, só pra mostrar como fica. A gente troca pela tabela e pelas fotos do studio.",
    botao: "Agendar este",
    mensagem: "Olá, vim pelo site do {nome} e quero agendar {item} (código {codigo}, {preco}). Qual o próximo horário?",
    carrinho: { botaoAdd: "Adicionar", botaoOk: "No horário", enviar: "Agendar tudo", mensagem: "Olá, vim pelo site do {nome} e quero agendar:\n{lista}\nTotal {total}, umas {tempo}. Qual o próximo horário?" },
    rodape: "Dá pra fazer unha e sobrancelha no mesmo horário, uma depois da outra. É só adicionar os dois.",
    categorias: [
      { nome: "Unhas", itens: [
        { codigo: "U01", nome: "Manicure", desc: "Cutícula, lixa e esmalte, com o Ângelo.", preco: "R$ 35", min: 40, img: "https://images.unsplash.com/photo-1519014816548-bf5fe059798b" },
        { codigo: "U02", nome: "Pedicure", desc: "Com esfoliação e hidratação.", preco: "R$ 40", min: 50, img: "https://images.unsplash.com/photo-1529982412356-901cc3a363cf" },
        { codigo: "U03", nome: "Esmaltação em gel", desc: "Dura umas 3 semanas sem lascar.", preco: "R$ 70", min: 60, img: "https://images.unsplash.com/photo-1571290274554-6a2eaa771e5f" },
        { codigo: "U04", nome: "Alongamento", desc: "Fibra ou gel, no formato que você quiser.", preco: "R$ 170", min: 140, img: "https://images.unsplash.com/photo-1754799670312-8e7da8e40ad7" }
      ] },
      { nome: "Sobrancelha", itens: [
        { codigo: "S01", nome: "Design de sobrancelha", desc: "Medida pelo formato do rosto.", preco: "R$ 40", min: 30, img: "https://images.unsplash.com/photo-1792679430491-328fd662ac0c" },
        { codigo: "S02", nome: "Embelezamento", desc: "Design com henna ou tintura, preenche as falhas.", preco: "R$ 55", min: 45, img: "https://images.unsplash.com/photo-1785860945533-918a531bcdeb" },
        { codigo: "S03", nome: "Brow lamination", desc: "Fios alinhados pra cima, dura umas 6 semanas.", preco: "R$ 130", min: 60, img: "https://images.unsplash.com/photo-1783013951101-2d9ed3eac234" },
        { codigo: "S04", nome: "Buço com linha", desc: "Rápido, junto com o design.", preco: "R$ 20", min: 15, img: "https://images.unsplash.com/photo-1542833807-ad5af0977050" }
      ] },
      { nome: "Cílios", itens: [
        { codigo: "L01", nome: "Lifting de cílios", desc: "Curva no seu próprio cílio, dura 6 semanas.", preco: "R$ 120", min: 60, img: "https://images.unsplash.com/photo-1639629509821-c54cdd984227" },
        { codigo: "L02", nome: "Alongamento fio a fio", desc: "Efeito natural, um fio em cada cílio.", preco: "R$ 150", min: 120, img: "https://images.unsplash.com/photo-1683719312734-e31de63957ab" },
        { codigo: "L03", nome: "Volume brasileiro", desc: "Mais cheio, sem pesar.", preco: "R$ 180", min: 150, img: "https://images.unsplash.com/photo-1772235616130-b80e12f0ab7a" },
        { codigo: "L04", nome: "Manutenção", desc: "A cada 15 a 20 dias.", preco: "R$ 100", min: 60, img: "https://images.unsplash.com/photo-1770999086860-143f54adf01b" }
      ] },
      { nome: "Pele", itens: [
        { codigo: "P01", nome: "Limpeza de pele", desc: "Extração, máscara e hidratação.", preco: "R$ 130", min: 75, img: "https://images.unsplash.com/photo-1761718210055-e83ca7e2c9ad" },
        { codigo: "P02", nome: "Hidratação facial", desc: "Pra pele que repuxa ou descama.", preco: "R$ 110", min: 45, img: "https://images.unsplash.com/photo-1616394584738-fc6e612e71b9" },
        { codigo: "P03", nome: "Peeling", desc: "Renova a pele e clareia manchas leves.", preco: "R$ 150", min: 50, img: "https://images.unsplash.com/photo-1761718209708-9ab9ba1c7252" },
        { codigo: "P04", nome: "Máscara calmante", desc: "Depois da depilação ou do sol.", preco: "R$ 60", min: 30, img: "https://images.unsplash.com/photo-1731514771613-991a02407132" }
      ] }
    ]
  },

  provador: {
    titulo: "Provador de esmalte",
    texto: "Toque numa cor e veja como fica na mão antes de vir. Gostou? Manda a cor no WhatsApp que o Ângelo separa o esmalte.",
    foto: "provador-base.jpg", mascara: "provador-mascara.png", brilho: "provador-brilho.png",
    acabamentos: ["Cremoso", "Glitter"],
    botao: "Quero essa cor",
    mensagem: "Olá, vim pelo site do {nome} e quero fazer a unha na cor {cor}, {acabamento}. Qual o próximo horário?",
    cores: [
      { nome: "Vermelho", hex: "#C1121F", desc: "O mais pedido aqui." },
      { nome: "Framboesa", hex: "#A8314F", desc: "Rosa escuro, fica lindo na unha curta." },
      { nome: "Nude areia", hex: "#D2B49A", desc: "Combina com tudo." },
      { nome: "Rosa clarinho", hex: "#EBC2C0", desc: "Discreto, parece unha saudável." },
      { nome: "Café", hex: "#4B3328", desc: "Escuro sem ser preto." },
      { nome: "Vinho", hex: "#5E1424", desc: "Bom pro inverno e pra festa." },
      { nome: "Coral", hex: "#E56A54", desc: "Pro verão." },
      { nome: "Cinza fendi", hex: "#A79E94", desc: "Moderno e neutro." },
      { nome: "Preto", hex: "#1E1C1C", desc: "Curto e quadrado ou longo e amendoado." },
      { nome: "Branco leite", hex: "#F3EEE8", desc: "Fica lindo com francesinha." }
    ]
  },

  quiz: {
    chamada: "Não sabe o que fazer? Responde 3 perguntas e a gente indica.",
    botaoAbrir: "Fazer o teste",
    rotuloResultado: "Pra você, a gente indica",
    botao: "Agendar pelo WhatsApp",
    botaoHorario: "Pôr no meu horário",
    mensagem: "Olá, vim pelo site do {nome}. Fiz o teste e deu {resultado}. Qual o próximo horário?",
    perguntas: [
      { p: "O que mais te incomoda hoje?", opcoes: [
        { t: "A unha quebra ou o esmalte lasca", v: { unhas: 3 } },
        { t: "A sobrancelha tem falhas", v: { sobrancelha: 3 } },
        { t: "O olhar parece cansado", v: { cilios: 3 } },
        { t: "A pele está sem viço", v: { pele: 3 } }
      ] },
      { p: "Quanto tempo você tem?", opcoes: [
        { t: "Uma horinha no almoço", v: { sobrancelha: 2, unhas: 1 } },
        { t: "Uma tarde", v: { cilios: 2, pele: 1 } },
        { t: "Quero fazer tudo de uma vez", v: { combo: 3 } }
      ] },
      { p: "É pra quê?", opcoes: [
        { t: "Dia a dia, quero praticidade", v: { cilios: 1, sobrancelha: 1, unhas: 1 } },
        { t: "Tenho festa ou evento", v: { combo: 2, unhas: 1 } },
        { t: "Quero me cuidar", v: { pele: 2 } }
      ] }
    ],
    resultados: {
      unhas: { titulo: "Esmaltação em gel", texto: "Seca na hora e dura umas 3 semanas sem lascar. Prova a cor no provador antes de vir.", preco: "R$ 70", img: "https://images.unsplash.com/photo-1571290274554-6a2eaa771e5f", codigos: ["U03"] },
      sobrancelha: { titulo: "Embelezamento de sobrancelha", texto: "O design acerta o formato pelo seu rosto e a henna preenche as falhas. Leva uns 45 minutos.", preco: "R$ 55", img: "https://images.unsplash.com/photo-1785860945533-918a531bcdeb", codigos: ["S02"] },
      cilios: { titulo: "Lifting de cílios", texto: "Curva no seu próprio cílio, sem extensão. Abre o olhar por umas 6 semanas.", preco: "R$ 120", img: "https://images.unsplash.com/photo-1639629509821-c54cdd984227", codigos: ["L01"] },
      pele: { titulo: "Limpeza de pele", texto: "Extração, máscara e hidratação. A pele sai leve e a maquiagem assenta melhor.", preco: "R$ 130", img: "https://images.unsplash.com/photo-1761718210055-e83ca7e2c9ad", codigos: ["P01"] },
      combo: { titulo: "Mão, pé e sobrancelha", texto: "Manicure e pedicure com o Ângelo e o design de sobrancelha, um atrás do outro.", preco: "R$ 110", img: "https://images.unsplash.com/photo-1519014816548-bf5fe059798b", codigos: ["U01", "U02", "S01"] }
    }
  },

  manifesto: {
    texto: "Cada serviço tem quem entende dele. As unhas são do Ângelo, do formato ao esmalte. Sobrancelha é medida antes de tirar o primeiro fio, e o gel tem retorno sem custo se descolar em 7 dias.",
    fotos: ["https://images.unsplash.com/photo-1561505445-3d89277edf4c", "https://images.unsplash.com/photo-1730226995154-efe9e13db300"]
  },

  modalidades: {
    titulo: "Pra cada ocasião",
    texto: "Da manutenção de sempre ao dia da festa.",
    aviso: "Prazos e valores de exemplo, só pra mostrar como fica. A gente troca pelos dados reais do studio.",
    dica: "Arraste pro lado pra ver todas.",
    itens: [
      { nome: "Mão e pé em dia", publico: "Pra andar sempre com a unha feita", horarios: ["Gel a cada 3 semanas", "Comum a cada 7 a 10 dias"], desc: "Você já sai com o próximo horário com o Ângelo marcado, e a gente lembra no WhatsApp um dia antes.", img: "https://images.unsplash.com/photo-1610992015762-45dca7fa3a85?w=800&q=75" },
      { nome: "Olhar pronto", publico: "Pra acordar sem rímel", horarios: ["Lifting a cada 6 semanas", "Design a cada 20 dias"], desc: "Lifting de cílios e design de sobrancelha no mesmo horário. Nas primeiras 24 horas não molha.", img: "https://images.unsplash.com/photo-1683408640631-2c99fff964d7?w=800&q=75" },
      { nome: "Noiva e madrinhas", publico: "Casamento, formatura e 15 anos", horarios: ["Teste antes", "Unha feita 1 ou 2 dias antes"], desc: "Unha, sobrancelha e cílios na mesma agenda. A noiva faz o teste de cor umas duas semanas antes.", img: "https://images.unsplash.com/photo-1672788725446-c303ec2b318e?w=800&q=75" },
      { nome: "Pele em dia", publico: "Quem quer cuidar da pele", horarios: ["Limpeza a cada 30 a 45 dias", "Hidratação entre uma e outra"], desc: "A gente olha o tipo da sua pele na primeira visita e indica o intervalo certo.", img: "https://images.unsplash.com/photo-1552693673-1bf958298935?w=800&q=75" }
    ]
  },

  planos: {
    titulo: "Pacotes",
    texto: "Pra quem faz sempre os mesmos serviços. Sai mais barato que pagar um por um.",
    aviso: "Valores de exemplo, só pra mostrar como fica. A gente troca pelos preços do studio.",
    itens: [
      { nome: "Mão e pé", preco: "R$ 70", periodo: "por visita", inclui: ["Manicure e pedicure", "Esmalte comum ou cremoso"] },
      { nome: "Unha e olhar", preco: "R$ 180", periodo: "por visita", inclui: ["Esmaltação em gel", "Design de sobrancelha", "Lifting de cílios"], destaque: "Mais pedido" },
      { nome: "Noiva", preco: "R$ 450", periodo: "pacote", inclui: ["Teste de cor da unha", "Gel na mão e no pé", "Sobrancelha e cílios antes"] }
    ],
    rodape: "Pix, cartão de crédito em até 3x sem juros e débito. Pra desmarcar, avisa com 24 horas de antecedência."
  },

  galeria: {
    titulo: "Trabalhos do studio",
    texto: "As quatro primeiras são da ficha do studio no Google. As outras são de exemplo.",
    fotos: [
      { img: "g-unha-vermelha.jpg", legenda: "Vermelho amendoado", semFiltro: true },
      { img: "g-sobrancelha.jpg", legenda: "Sobrancelha e delineado", semFiltro: true },
      { img: "g-unha-rosa.jpg", legenda: "Framboesa na unha curta", semFiltro: true },
      { img: "g-make.jpg", legenda: "Sobrancelha e make", semFiltro: true },
      { img: "https://images.unsplash.com/photo-1770999086860-143f54adf01b", legenda: "Material dos cílios" },
      { img: "https://images.unsplash.com/photo-1757689373248-a6cd07328ba5", legenda: "Cuidados com a pele" }
    ]
  },

  professor: {
    titulo: "Quem faz as unhas",
    nome: "Ângelo Gustavo",
    cargo: "Nail designer",
    texto: "O Ângelo cuida das unhas do studio, da manicure ao alongamento. Na primeira visita ele olha a sua unha natural, pergunta o que já descolou antes e só depois escolhe com você o formato e a técnica.",
    foto: "angelo.jpg",
    legendaFoto: "Ângelo Gustavo, nail designer",
    fatos: [["Mãos", "Manicure e gel"], ["Pés", "Pedicure e spa"], ["Alongamento", "Fibra e gel"]]
  },

  contato: {
    titulo: "Onde fica",
    endereco: "Rua de exemplo, 100, Centro, São Paulo",
    referencia: "Endereço de exemplo, a gente troca pelo do studio",
    google: "",
    horario: [["Terça a sexta", "9h às 19h"], ["Sábado", "8h às 17h"], ["Domingo e segunda", "Fechado"]],
    faqTitulo: "Dúvidas de quem vai marcar",
    faq: [
      { p: "Precisa marcar horário?", r: "Precisa. Chama no WhatsApp com o serviço e o dia que prefere, e a gente responde com os horários livres." },
      { p: "Dá pra fazer unha e sobrancelha no mesmo dia?", r: "Dá. Adiciona os dois serviços no site e manda tudo numa mensagem só, que a gente encaixa um depois do outro." },
      { p: "A unha em gel estraga a unha natural?", r: "Não, se a retirada for feita aqui. O que estraga é arrancar em casa." },
      { p: "Quanto tempo dura o lifting de cílios?", r: "Umas 6 semanas. Nas primeiras 24 horas não pode molhar nem usar rímel." },
      { p: "E se eu precisar desmarcar?", r: "Avisa com 24 horas de antecedência pelo WhatsApp que a gente remarca sem custo." }
    ]
  },

  rodape: "AB Beauty Studio, unhas com o nail designer Ângelo Gustavo, sobrancelha, cílios e cuidados com a pele."
}
