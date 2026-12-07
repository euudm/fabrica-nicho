{
  estilo: "d",
  nome: "Império da Sobrancelha",
  complemento: "by Ana Paula Barbosa",
  nicho: "Estúdio de sobrancelha",
  tipoSchema: "BeautySalon",
  whatsapp: "[WHATSAPP]",
  telefone: "[WHATSAPP]",
  cidade: "São Paulo",
  bairro: "Centro",
  uf: "SP",
  endereco: "Rua de exemplo, 100, Centro",
  pontoReferencia: "Endereço de exemplo",
  mapsEmbed: "https://www.google.com/maps?q=Sao+Paulo+SP&z=12&output=embed",
  cor: "#7A5A2E",            /* dourado da coroa, aprofundado pra dar contraste nos botões */
  corClara: "#E6C998",       /* champanhe da coroa */
  fundo: "#F7EFE3",          /* bege do fundo do logo */
  tinta: "#1A1410",          /* o preto da sobrancelha do logo */
  marca: { img: "logo.png", imgClaro: "logo-claro.png", prop: 1.756, nomeNoHeader: false, noHero: true },
  mensagemWhatsApp: "Olá, vim pelo site do {nome} e queria marcar um horário com a Ana Paula.",
  menu: [["#catalogo", "Serviços"], ["#espaco", "Trabalhos"], ["#planos", "Pacotes"], ["#professor", "A Ana Paula"], ["#contato", "Onde fica"]],

  seo: {
    title: "Império da Sobrancelha by Ana Paula Barbosa | Design, henna e brow lamination",
    description: "Design de sobrancelha, henna, brow lamination, micropigmentação e cílios com a Ana Paula Barbosa. Monte seu horário pelo site e mande tudo numa mensagem só no WhatsApp.",
    ogImage: "https://images.unsplash.com/photo-1581003250898-36050e78fcd3?w=1200&q=80"
  },

  hero: {
    titulo: "Sobrancelha, henna e brow lamination.",
    apoio: "Com a Ana Paula Barbosa, desenho medido no seu rosto antes do primeiro fio. Escolha o serviço e chama no WhatsApp pra marcar.",
    botao: "Agendar pelo WhatsApp",
    link2: ["#quiz", "Qual serviço é pra mim?"],
    chipsRotulo: "O que a Ana Paula faz",
    chips: [
      { nome: "Design", img: "https://images.unsplash.com/photo-1581003250898-36050e78fcd3", foco: "50% 35%", linha: "Na pinça ou na linha, medido pelo formato do rosto, a partir de R$ 40." },
      { nome: "Henna", img: "https://images.unsplash.com/photo-1785860945533-918a531bcdeb", foco: "45% 40%", linha: "Preenche as falhas e dura de 7 a 15 dias, R$ 55." },
      { nome: "Brow lamination", img: "https://images.unsplash.com/photo-1783013951101-2d9ed3eac234", foco: "50% 40%", linha: "Fios penteados pra cima por umas 6 semanas, R$ 130." },
      { nome: "Cílios", img: "https://images.unsplash.com/photo-1792679430507-70d169602db1", foco: "50% 40%", linha: "Lash lifting e extensão fio a fio, a partir de R$ 110." }
    ]
  },

  faixa: ["Design de sobrancelha", "Henna", "Brow lamination", "Micropigmentação", "Lash lifting", "Cílios", "Buço com linha"],

  catalogo: {
    titulo: "Serviços e preços",
    texto: "Toque em \"Adicionar\" nos serviços que quer fazer. O site soma o preço e o tempo, e você manda tudo numa mensagem só pra Ana Paula.",
    aviso: "Preços e fotos de exemplo, só pra mostrar como fica. A gente troca pela tabela e pelas fotos do estúdio.",
    botao: "Agendar este",
    mensagem: "Olá, vim pelo site do {nome} e quero agendar {item}. Qual o próximo horário?",
    carrinho: { botaoAdd: "Adicionar", botaoOk: "No horário", enviar: "Agendar tudo", mensagem: "Olá, vim pelo site do {nome} e quero agendar:\n{lista}\nTotal {total}, umas {tempo}. Qual o próximo horário?" },
    rodape: "Pix, cartão de crédito e débito. Micropigmentação começa com uma avaliação: manda uma foto da sua sobrancelha sem maquiagem no WhatsApp.",
    categorias: [
      { nome: "Sobrancelha", itens: [
        { codigo: "S01", nome: "Design de sobrancelha", desc: "Medido pelo formato do rosto, na pinça ou na linha.", preco: "R$ 40", min: 30, img: "https://images.unsplash.com/photo-1792679430491-328fd662ac0c" },
        { codigo: "S02", nome: "Design com henna", desc: "Cor no fio e na pele, preenche as falhas.", preco: "R$ 55", min: 45, img: "https://images.unsplash.com/photo-1785860945533-918a531bcdeb" },
        { codigo: "S03", nome: "Brow lamination", desc: "Fios alinhados pra cima, com design incluso.", preco: "R$ 130", min: 60, img: "https://images.unsplash.com/photo-1783013951101-2d9ed3eac234" },
        { codigo: "S04", nome: "Micro fio a fio", desc: "Micropigmentação: o desenho é marcado antes, retoque em 30 dias.", preco: "a partir de R$ 550", min: 120, img: "https://images.unsplash.com/photo-1622336889416-8d790ad807d7" }
      ] },
      { nome: "Cílios", itens: [
        { codigo: "L01", nome: "Lash lifting", desc: "Curva no seu próprio cílio, sem extensão.", preco: "R$ 110", min: 60, img: "https://images.unsplash.com/photo-1674049406467-824ea37c7184" },
        { codigo: "L02", nome: "Extensão fio a fio", desc: "Efeito natural, um fio em cada cílio.", preco: "R$ 150", min: 120, img: "https://images.unsplash.com/photo-1792679430507-70d169602db1" },
        { codigo: "L03", nome: "Volume brasileiro", desc: "Mais cheio, sem pesar no olho.", preco: "R$ 180", min: 150, img: "https://images.unsplash.com/photo-1792679430682-c8e456f10bca" },
        { codigo: "L04", nome: "Tintura de cílios", desc: "Escurece o fio claro, dura umas 4 semanas.", preco: "R$ 35", min: 20, img: "https://images.unsplash.com/photo-1648854866219-c1db77b5e0d2" }
      ] },
      { nome: "Rosto e make", itens: [
        { codigo: "R01", nome: "Buço com linha", desc: "Tira o pelo pela raiz, sem cera.", preco: "R$ 20", min: 15, img: "https://images.unsplash.com/photo-1733145820348-042a1ae7682a" },
        { codigo: "R02", nome: "Rosto completo com linha", desc: "Buço, testa, queixo e lateral.", preco: "R$ 45", min: 30, img: "https://images.unsplash.com/photo-1666858619985-701e36b3bc57" },
        { codigo: "R03", nome: "Maquiagem social", desc: "Pra festa, formatura e evento.", preco: "R$ 140", min: 60, img: "https://images.unsplash.com/photo-1758739011301-0d348a60d32e" },
        { codigo: "R04", nome: "Aula de automaquiagem", desc: "Você aprende a fazer no seu rosto, com o seu kit.", preco: "R$ 180", min: 120, img: "https://images.unsplash.com/photo-1733145818828-645fc7499ca5" }
      ] }
    ]
  },

  quiz: {
    chamada: "Não sabe qual fazer? Responde 3 perguntas e a gente indica.",
    botaoAbrir: "Fazer o teste",
    rotuloResultado: "Pra você, a Ana Paula indica",
    botao: "Agendar pelo WhatsApp",
    mensagem: "Olá, vim pelo site do {nome}. Fiz o teste e deu {resultado}. Qual o próximo horário?",
    perguntas: [
      { p: "Como está a sua sobrancelha hoje?", opcoes: [
        { t: "Fina ou com falhas", v: { henna: 3, micro: 1 } },
        { t: "Cheia, mas os fios não param no lugar", v: { lamination: 3 } },
        { t: "Boa, só perdeu o formato", v: { design: 3 } },
        { t: "Quase não tenho fio", v: { micro: 3 } }
      ] },
      { p: "De quanto em quanto tempo quer voltar?", opcoes: [
        { t: "Todo mês, sem problema", v: { design: 2, henna: 1 } },
        { t: "Umas 6 semanas", v: { lamination: 2 } },
        { t: "O mais longe possível", v: { micro: 3 } }
      ] },
      { p: "O que você quer ver no espelho?", opcoes: [
        { t: "Natural, parecendo que nasci assim", v: { design: 2, micro: 1 } },
        { t: "Sobrancelha cheia e penteada", v: { lamination: 2, henna: 1 } },
        { t: "Desenho marcado, sem lápis", v: { henna: 2, micro: 2 } }
      ] }
    ],
    resultados: {
      design: { titulo: "Design de sobrancelha", texto: "A Ana Paula mede o seu rosto e mostra o desenho no espelho antes de tirar o primeiro fio. Uns 30 minutos.", preco: "R$ 40", img: "https://images.unsplash.com/photo-1792679430491-328fd662ac0c", codigos: ["S01"] },
      henna: { titulo: "Design com henna", texto: "A henna dá cor ao fio e à pele por baixo, e as falhas somem por 7 a 15 dias.", preco: "R$ 55", img: "https://images.unsplash.com/photo-1785860945533-918a531bcdeb", codigos: ["S02"] },
      lamination: { titulo: "Brow lamination", texto: "Os fios ficam penteados pra cima e a sobrancelha parece mais cheia. Dura umas 6 semanas.", preco: "R$ 130", img: "https://images.unsplash.com/photo-1783013951101-2d9ed3eac234", codigos: ["S03"] },
      micro: { titulo: "Micropigmentação fio a fio", texto: "Os fios são desenhados na pele e duram de 1 a 2 anos. Começa com uma avaliação pelo WhatsApp.", preco: "a partir de R$ 550", img: "https://images.unsplash.com/photo-1622336889416-8d790ad807d7", codigos: ["S04"] }
    }
  },

  manifesto: {
    texto: "Cada rosto pede um desenho. A Ana Paula mede, marca e mostra no espelho antes de tirar o primeiro fio, e só segue quando você aprova. Sobrancelha não é molde: é o seu rosto.",
    fotos: ["https://images.unsplash.com/photo-1761169563770-c6b8e61eb57a", "https://images.unsplash.com/photo-1540544732960-63c240c37388"]
  },

  modalidades: {
    titulo: "Pra cada momento",
    texto: "Da manutenção do mês à sobrancelha que dura um ano.",
    aviso: "Prazos e valores de exemplo, só pra mostrar como fica. A gente troca pelos dados reais do estúdio.",
    dica: "Arraste pro lado pra ver todas.",
    itens: [
      { nome: "Manutenção do mês", publico: "Pra andar sempre com a sobrancelha feita", horarios: ["Design a cada 20 dias", "Uns 30 minutos"], desc: "Você já sai com o próximo horário marcado, e o desenho não se perde entre uma visita e outra.", img: "https://images.unsplash.com/photo-1592999177797-0f96d5617ed3?w=800&q=75" },
      { nome: "Sobrancelha que cresceu errada", publico: "Quem tirou demais ou fez em outro lugar", horarios: ["Avaliação na primeira visita", "Henna enquanto o fio cresce"], desc: "A Ana Paula marca o desenho novo e diz quais fios deixar crescer. Em uns 2 meses o formato volta.", img: "https://images.unsplash.com/photo-1564278692313-b2d65996fc93?w=800&q=75" },
      { nome: "Primeira brow lamination", publico: "Quem nunca fez", horarios: ["Avaliação do fio antes", "Uma hora no estúdio"], desc: "Ela olha a espessura do fio e diz se a lamination é pra você antes de começar. Nas primeiras 24 horas não molha.", img: "https://images.unsplash.com/photo-1738248393412-87ecae54d5b1?w=800&q=75" },
      { nome: "Festa e casamento", publico: "Noiva, madrinha e formanda", horarios: ["Sobrancelha 3 dias antes", "Make no dia"], desc: "A sobrancelha é feita uns dias antes pra pele acalmar, e a make no dia da festa.", img: "https://images.unsplash.com/photo-1758739011301-0d348a60d32e?w=800&q=75" }
    ]
  },

  planos: {
    titulo: "Pacotes",
    texto: "Pra quem faz sempre os mesmos serviços. Sai mais barato que pagar um por um.",
    aviso: "Valores de exemplo, só pra mostrar como fica. A gente troca pelos preços do estúdio.",
    itens: [
      { nome: "Sobrancelha e buço", preco: "R$ 55", periodo: "por visita", inclui: ["Design de sobrancelha", "Buço com linha"] },
      { nome: "Olhar de rainha", preco: "R$ 210", periodo: "por visita", inclui: ["Brow lamination", "Lash lifting", "Design incluso"], destaque: "Mais pedido" },
      { nome: "Festa", preco: "R$ 190", periodo: "pacote", inclui: ["Design com henna 3 dias antes", "Maquiagem social no dia"] }
    ],
    rodape: "Pix, cartão de crédito e débito. Pra desmarcar, avisa com 24 horas de antecedência."
  },

  galeria: {
    titulo: "Trabalhos",
    texto: "Sobrancelhas de clientes. Toque pra ampliar.",
    fotos: [
      { img: "https://images.unsplash.com/photo-1592999177797-0f96d5617ed3", legenda: "Design natural" },
      { img: "https://images.unsplash.com/photo-1564278692313-b2d65996fc93", legenda: "Fio cheio, só o formato" },
      { img: "https://images.unsplash.com/photo-1587910234573-d6fc84743bc8", legenda: "Sobrancelha clara com henna" },
      { img: "https://images.unsplash.com/photo-1738248393412-87ecae54d5b1", legenda: "Brow lamination" },
      { img: "https://images.unsplash.com/photo-1780628982371-147d6ff8f69b", legenda: "Arco suave" },
      { img: "https://images.unsplash.com/photo-1615652431553-6e2a40ff06cb", legenda: "Desenho marcado" }
    ]
  },

  professor: {
    titulo: "Quem atende",
    nome: "Ana Paula Barbosa",
    cargo: "Designer de sobrancelha",
    texto: "A Ana Paula atende do design à micropigmentação. Na primeira visita ela pergunta o que você já fez na sobrancelha e o que não gostou, pra não repetir.",
    foto: "professor.jpg",
    legendaFoto: "Império da Sobrancelha by Ana Paula Barbosa",
    fatos: [["Serviço", "Sobrancelha e cílios"], ["Atendimento", "Com hora marcada"], ["Pagamento", "Pix e cartão"]]
  },

  contato: {
    titulo: "Onde fica",
    endereco: "Rua de exemplo, 100, Centro, São Paulo",
    referencia: "Endereço de exemplo, a gente troca pelo do estúdio",
    google: "",
    horario: [["Terça a sexta", "9h às 19h"], ["Sábado", "9h às 16h"], ["Domingo e segunda", "Fechado"]],
    faqTitulo: "Dúvidas de quem vai marcar",
    faq: [
      { p: "Precisa marcar horário?", r: "Precisa. Chama no WhatsApp com o serviço e o dia que prefere, e a Ana Paula responde com os horários livres." },
      { p: "Tirei demais. Tem como arrumar?", r: "Tem. Ela marca o desenho novo, diz quais fios deixar crescer e usa henna pra disfarçar enquanto isso." },
      { p: "Henna ou micropigmentação?", r: "A henna sai em até 15 dias e é boa pra testar o formato. A micropigmentação dura de 1 a 2 anos. Se nunca fez, comece pela henna." },
      { p: "Brow lamination estraga a sobrancelha?", r: "Não, se o tempo de produto for o certo pro seu tipo de fio. Por isso a Ana Paula avalia antes. Nas primeiras 24 horas não pode molhar." },
      { p: "E se eu precisar desmarcar?", r: "Avisa com 24 horas de antecedência pelo WhatsApp que a gente remarca sem custo." }
    ]
  },

  rodape: "Império da Sobrancelha by Ana Paula Barbosa, design de sobrancelha, henna, brow lamination e cílios."
}
