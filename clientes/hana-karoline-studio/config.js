{
  estilo: "d",
  nome: "Hana Karoline",
  complemento: "Beauty studio",
  nicho: "Estúdio de sobrancelha",
  tipoSchema: "BeautySalon",
  whatsapp: "",
  telefone: "",
  whatsappLink: "https://wa.me/message/74LVZNSWUG7RK1",   /* link da bio (bio.site/Hanakaroline) */
  semTelefone: true,
  cidade: "Barueri",
  bairro: "",
  uf: "SP",
  endereco: "Barueri",
  pontoReferencia: "",
  mapsEmbed: "https://www.google.com/maps/embed?origin=mfe&pb=!1m3!3m2!1m1!4s13792468501269023050",   /* pino real da ficha do Google */
  cor: "#9C4A57",            /* rosé do logo, aprofundado pra dar contraste nos botões */
  corClara: "#EBB5B9",       /* rosé claro do logo */
  fundo: "#F8EFEE",
  tinta: "#171112",          /* o preto do HK Black */
  marca: { img: "logo.png", imgClaro: "logo-claro.png", prop: 2.143, noHero: true },
  mensagemWhatsApp: "Olá, vim pelo site da {nome} e queria marcar um horário.",
  menu: [["#catalogo", "Serviços"], ["#antes", "Antes e depois"], ["#planos", "Pacotes"], ["#professor", "A Hana"], ["#contato", "Onde fica"]],

  seo: {
    title: "Hana Karoline Beauty | Sobrancelha, brow lamination e cílios em Barueri",
    description: "Design de sobrancelha, brow lamination, henna, microblading, lash lifting e extensão de cílios em Barueri. Mais de 1500 clientes atendidas. Também tem curso de sobrancelha.",
    ogImage: "https://images.unsplash.com/photo-1534143826428-81fc61582afd?w=1200&q=80"
  },

  hero: {
    titulo: "Sobrancelha e brow lamination em Barueri.",
    apoio: "Mais de 1500 clientes atendidas e destaque em campeonato internacional. Chama no WhatsApp pra marcar.",
    botao: "Agendar pelo WhatsApp",
    link2: ["#quiz", "Qual serviço é pra mim?"],
    chipsRotulo: "O que a Hana faz",
    chips: [
      { nome: "Sobrancelha", img: "https://images.unsplash.com/photo-1637851497145-0faa2e456081", foco: "50% 30%", linha: "Design na pinça, na linha ou com henna, a partir de R$ 45." },
      { nome: "Brow lamination", img: "https://images.unsplash.com/photo-1534143826428-81fc61582afd", foco: "50% 58%", linha: "Fios alinhados pra cima por umas 6 semanas, R$ 140." },
      { nome: "Cílios", img: "https://images.unsplash.com/photo-1589710751893-f9a6770ad71b", foco: "50% 40%", linha: "Lash lifting e extensão fio a fio, a partir de R$ 120." },
      { nome: "Curso", img: "https://images.unsplash.com/photo-1792679430669-caa0d70a9c52", foco: "50% 40%", linha: "Curso de design e brow lamination pra quem quer trabalhar na área." }
    ]
  },

  faixa: ["Sobrancelha", "Brow lamination", "Henna", "Microblading", "Lash lifting", "Cílios", "Curso"],

  catalogo: {
    titulo: "Serviços e preços",
    texto: "Escolha o serviço e chame a Hana no WhatsApp. Ela responde com os horários livres da semana.",
    aviso: "Preços e fotos de exemplo, só pra mostrar como fica. A gente troca pela tabela e pelas fotos do estúdio.",
    botao: "Agendar este",
    mensagem: "Olá, vim pelo site da {nome} e quero agendar {item}. Qual o próximo horário?",
    rodape: "Pix, cartão de crédito e débito. Curso tem turma pequena: chama no WhatsApp em \"Orçamentos e cursos\" pra saber a próxima data.",
    categorias: [
      { nome: "Sobrancelha", itens: [
        { codigo: "S01", nome: "Design de sobrancelha", desc: "Medida pelo formato do rosto, na pinça ou na linha.", preco: "R$ 45", img: "https://images.unsplash.com/photo-1651839633408-3fccd671b832" },
        { codigo: "S02", nome: "Design com henna", desc: "Preenche as falhas, dura de 7 a 15 dias.", preco: "R$ 60", img: "https://images.unsplash.com/photo-1785559628246-d1530927c2ab" },
        { codigo: "S03", nome: "Brow lamination", desc: "Fios penteados pra cima, efeito cheio. Dura umas 6 semanas.", preco: "R$ 140", img: "https://images.unsplash.com/photo-1516220362602-dba5272034e7" },
        { codigo: "S04", nome: "Microblading", desc: "Fio a fio desenhado na pele, com retoque em 30 dias.", preco: "a partir de R$ 600", img: "https://images.unsplash.com/photo-1783110782727-b1b79df0c06f" }
      ] },
      { nome: "Cílios", itens: [
        { codigo: "L01", nome: "Lash lifting", desc: "Curva no seu próprio cílio, sem extensão.", preco: "R$ 120", img: "https://images.unsplash.com/photo-1548902378-2ec44c906391" },
        { codigo: "L02", nome: "Extensão fio a fio", desc: "Efeito natural, um fio em cada cílio.", preco: "R$ 160", img: "https://images.unsplash.com/photo-1674049406179-d7bf2c263e71" },
        { codigo: "L03", nome: "Volume", desc: "Mais cheio e marcado, sem pesar.", preco: "R$ 190", img: "https://images.unsplash.com/photo-1528047128849-2382ff646073" },
        { codigo: "L04", nome: "Manutenção de cílios", desc: "A cada 15 a 20 dias.", preco: "R$ 100", img: "https://images.unsplash.com/photo-1770999086860-143f54adf01b" }
      ] },
      { nome: "Depilação e pele", itens: [
        { codigo: "D01", nome: "Rosto com linha", desc: "Buço, testa e lateral do rosto.", preco: "R$ 30", img: "https://images.unsplash.com/photo-1718720410649-7524fcb0f0a5" },
        { codigo: "D02", nome: "Cera buço e axila", desc: "Cera quente, com calmante no final.", preco: "R$ 35", img: "https://images.unsplash.com/photo-1696192410531-dc179772a0e8" },
        { codigo: "D03", nome: "Pernas e virilha", desc: "Inclui depilação brasileira.", preco: "a partir de R$ 70", img: "https://images.unsplash.com/photo-1788014085353-23ecfcc1b670" },
        { codigo: "D04", nome: "Limpeza de pele", desc: "Extração, máscara e hidratação.", preco: "R$ 130", img: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881" }
      ] },
      { nome: "Make e cursos", itens: [
        { codigo: "K01", nome: "Maquiagem social", desc: "Pra festa, formatura e evento.", preco: "R$ 150", img: "https://images.unsplash.com/photo-1709477542153-5bedab2b5657" },
        { codigo: "K02", nome: "Make de noiva", desc: "Com teste antes do dia.", preco: "a partir de R$ 450", img: "https://images.unsplash.com/photo-1617655345937-95fafc9013f3" },
        { codigo: "K03", nome: "Curso de design de sobrancelha", desc: "Teoria, medição e prática em modelo.", preco: "sob consulta", img: "g-atendimento.jpg" },
        { codigo: "K04", nome: "Curso de brow lamination", desc: "Pra quem já faz design e quer somar o serviço.", preco: "sob consulta", img: "https://images.unsplash.com/photo-1735151225868-3f40c5b51396" }
      ] }
    ]
  },

  antesDepois: {
    titulo: "Antes e depois",
    texto: "Arraste a barra pro lado pra comparar.",
    aviso: "A primeira é de uma cliente do estúdio, tirada do Instagram. As outras duas são ilustrativas: o antes é a mesma foto com filtro.",
    itens: [
      { nome: "Brow lamination", depois: "depois-sobrancelha.jpg", antes: "antes-sobrancelha.jpg", foco: "24% 50%", legenda: "Brow lamination com design, cliente do estúdio." },
      { nome: "Henna", depois: "https://images.unsplash.com/photo-1666858619985-701e36b3bc57", filtroAntes: "saturate(.4) brightness(1.12) contrast(.82)", legenda: "Design com henna pra preencher as falhas." },
      { nome: "Lash lifting", depois: "https://images.unsplash.com/photo-1656484899207-0fe871c028c3", filtroAntes: "saturate(.5) brightness(1.08) contrast(.85) blur(.5px)", legenda: "Lash lifting, curva no cílio natural." }
    ]
  },

  quiz: {
    chamada: "Não sabe o que fazer? Responde 3 perguntas e a gente indica.",
    botaoAbrir: "Fazer o teste",
    rotuloResultado: "Pra você, a gente indica",
    botao: "Agendar pelo WhatsApp",
    mensagem: "Olá, vim pelo site da {nome}. Fiz o teste e deu {resultado}. Qual o próximo horário?",
    perguntas: [
      { p: "Como está a sua sobrancelha hoje?", opcoes: [
        { t: "Fina ou com falhas", v: { henna: 3, micro: 1 } },
        { t: "Cheia, mas rebelde", v: { lamination: 3 } },
        { t: "Boa, só precisa de formato", v: { design: 3 } },
        { t: "Quero cuidar dos cílios", v: { lash: 3 } }
      ] },
      { p: "Quanto tempo quer ficar sem mexer?", opcoes: [
        { t: "Faço todo mês, sem problema", v: { design: 2, henna: 1 } },
        { t: "Umas 6 semanas", v: { lamination: 2, lash: 2 } },
        { t: "O máximo possível", v: { micro: 3 } }
      ] },
      { p: "O que você quer no espelho?", opcoes: [
        { t: "Natural, parecendo que nasci assim", v: { design: 2, lash: 1 } },
        { t: "Sobrancelha cheia e marcada", v: { lamination: 2, henna: 1 } },
        { t: "Acordar pronta, sem maquiagem", v: { micro: 2, lash: 2 } }
      ] }
    ],
    resultados: {
      design: { titulo: "Design de sobrancelha", texto: "A Hana mede pelo formato do seu rosto antes de tirar o primeiro fio. Leva uns 30 minutos.", preco: "R$ 45", img: "https://images.unsplash.com/photo-1651839633408-3fccd671b832" },
      henna: { titulo: "Design com henna", texto: "A henna preenche as falhas e dá cor ao fio por 7 a 15 dias.", preco: "R$ 60", img: "https://images.unsplash.com/photo-1785559628246-d1530927c2ab" },
      lamination: { titulo: "Brow lamination", texto: "Os fios ficam alinhados pra cima e a sobrancelha parece mais cheia. Dura umas 6 semanas.", preco: "R$ 140", img: "https://images.unsplash.com/photo-1516220362602-dba5272034e7" },
      micro: { titulo: "Microblading", texto: "Fio a fio desenhado na pele, dura de 1 a 2 anos. Começa com uma avaliação.", preco: "a partir de R$ 600", img: "https://images.unsplash.com/photo-1783110782727-b1b79df0c06f" },
      lash: { titulo: "Lash lifting", texto: "Curva no seu próprio cílio, sem extensão. Abre o olhar por umas 6 semanas.", preco: "R$ 120", img: "https://images.unsplash.com/photo-1548902378-2ec44c906391" }
    }
  },

  manifesto: {
    texto: "Sobrancelha não tem molde pronto. A Hana mede o seu rosto antes de tirar o primeiro fio, mostra o desenho no espelho e só segue quando você aprova. Foi assim com mais de 1500 clientes.",
    fotos: ["https://images.unsplash.com/photo-1777521778743-d152c0404e32", "https://images.unsplash.com/photo-1614199548741-d99514d5a8d8"]
  },

  modalidades: {
    titulo: "Pra cada momento",
    texto: "Da manutenção do mês ao curso pra quem quer trabalhar com sobrancelha.",
    aviso: "Prazos e valores de exemplo, só pra mostrar como fica. A gente troca pelos dados reais do estúdio.",
    dica: "Arraste pro lado pra ver todas.",
    itens: [
      { nome: "Manutenção do mês", publico: "Pra andar sempre com a sobrancelha feita", horarios: ["Design a cada 20 dias", "Uns 30 minutos"], desc: "Você já sai com o próximo horário marcado. Assim o desenho não se perde entre uma visita e outra.", img: "https://images.unsplash.com/photo-1552693673-1bf958298935?w=800&q=75" },
      { nome: "Primeira brow lamination", publico: "Quem nunca fez", horarios: ["Avaliação do fio antes", "Uma hora no estúdio"], desc: "A Hana olha a espessura do fio e diz se a lamination é pra você antes de começar. Nas primeiras 24 horas não molha.", img: "https://images.unsplash.com/photo-1594715271011-63c18acf1489?w=800&q=75" },
      { nome: "Noiva e madrinhas", publico: "Casamento, formatura e 15 anos", horarios: ["Teste uma semana antes", "Sobrancelha, cílios e make"], desc: "A sobrancelha é feita uns dias antes da festa, e a make no dia. As madrinhas entram na mesma agenda.", img: "https://images.unsplash.com/photo-1773688189414-7637b9b138e1?w=800&q=75" },
      { nome: "Curso", publico: "Quem quer trabalhar na área", horarios: ["Turma pequena", "Prática em modelo"], desc: "Design de sobrancelha e brow lamination, com a técnica que a Hana usa no estúdio. Pergunte a próxima data no WhatsApp.", img: "https://images.unsplash.com/photo-1645477120165-a9f27bcb19d2?w=800&q=75" }
    ]
  },

  planos: {
    titulo: "Pacotes",
    texto: "Pra quem faz sempre os mesmos serviços. Sai mais barato que pagar um por um.",
    aviso: "Valores de exemplo, só pra mostrar como fica. A gente troca pelos preços do estúdio.",
    itens: [
      { nome: "Sobrancelha e buço", preco: "R$ 65", periodo: "por visita", inclui: ["Design de sobrancelha", "Buço com linha"] },
      { nome: "Olhar completo", preco: "R$ 230", periodo: "por visita", inclui: ["Brow lamination", "Lash lifting", "Design incluso"], destaque: "Mais pedido" },
      { nome: "Noiva", preco: "R$ 650", periodo: "pacote", inclui: ["Teste de make", "Sobrancelha e cílios antes", "Make no dia"] }
    ],
    rodape: "Pix, cartão de crédito e débito. Pra desmarcar, avisa com 24 horas de antecedência."
  },

  galeria: {
    titulo: "O estúdio",
    texto: "Fotos do Instagram do estúdio, em Barueri.",
    fotos: [
      { img: "g-parede.jpg", legenda: "A parede rosa do estúdio" },
      { img: "g-atendimento.jpg", legenda: "Atendimento de sobrancelha" },
      { img: "g-black.jpg", legenda: "HK Black", semFiltro: true },
      { img: "g-modelo.jpg", legenda: "Sobrancelha e cílios prontos" },
      { img: "g-cafe.jpg", legenda: "Cliente da casa" },
      { img: "https://images.unsplash.com/photo-1547078902-2911dfaaa53a", legenda: "Olhar marcado" }
    ]
  },

  professor: {
    titulo: "Quem atende",
    nome: "Hana Karoline",
    cargo: "Designer de sobrancelha e professora",
    texto: "A Hana atende do design ao microblading e dá curso pra quem quer entrar na área. Na primeira visita ela pergunta o que você já fez na sobrancelha e o que não gostou, pra não repetir.",
    foto: "professor.jpg",
    legendaFoto: "Hana Karoline",
    fatos: [["Clientes", "Mais de 1500"], ["Campeonato", "Destaque internacional"], ["Curso", "Design e lamination"]]
  },

  contato: {
    titulo: "Onde fica",
    endereco: "Barueri, SP. Toque pra abrir no Maps",
    referencia: "O ponto do estúdio está no mapa abaixo",
    link: "https://maps.google.com/maps?cid=13792468501269023050",
    google: "",
    horario: [["Terça a sexta", "9h às 19h"], ["Sábado", "9h às 17h"], ["Domingo e segunda", "Fechado"]],
    faqTitulo: "Dúvidas de quem vai marcar",
    faq: [
      { p: "Precisa marcar horário?", r: "Precisa. Chama no WhatsApp com o serviço e o dia que prefere, e a Hana responde com os horários livres." },
      { p: "Brow lamination estraga a sobrancelha?", r: "Não, se for feita com o tempo certo de produto pro seu tipo de fio. Por isso a Hana avalia antes. Nas primeiras 24 horas não pode molhar." },
      { p: "Henna ou microblading?", r: "A henna sai em até 15 dias e é boa pra testar o formato. O microblading dura de 1 a 2 anos. Se nunca fez, comece pela henna." },
      { p: "Como faço pra entrar no curso?", r: "Chama no WhatsApp e pergunta a próxima turma. As turmas são pequenas e a prática é em modelo." },
      { p: "E se eu precisar desmarcar?", r: "Avisa com 24 horas de antecedência pelo WhatsApp que a gente remarca sem custo." }
    ]
  },

  rodape: "Hana Karoline Beauty, sobrancelha, brow lamination, cílios e curso, em Barueri."
}
