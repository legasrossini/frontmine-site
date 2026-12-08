// Fonte única dos dados públicos. Atualize este objeto a cada relatório.
window.FRONTMINE = {
  "updated": "08/12/2026",
  "phase": "Pré-release pública · 0.6.1",
  "military": {
    "total": 94,
    "implemented": 35,
    "partial": 59,
    "validated": 24,
    "version": "0.1.0-alpha.22-dev",
    "installed": "0.1.0-alpha.21"
  },
  "core": {
    "version": "0.5.11",
    "installed": "0.5.10"
  },
  "modules": [
    [
      "Core",
      "Avançado",
      "Facções, profissões, cinco habilidades, requisitos de uso e fabricação.",
      "Homologação final, balanceamento e validação de crafts alternativos."
    ],
    [
      "Military",
      "Em desenvolvimento",
      "Mercenários, guardas, soldados, Hostiles, Wanted, Central de Procurados, regeneração e combate.",
      "IA coletiva, perfis, contornos, equipamentos, artilheiros e testes integrados."
    ],
    [
      "Modpack e sobrevivência",
      "Em integração",
      "Forge 1.20.1, tecnologia industrial, clima, temperatura, fome, sede e segurança.",
      "Compatibilidade, configurações finais e desempenho sustentado."
    ],
    [
      "Mundo e territórios",
      "Planejado",
      "Ilhas capitalista e comunista, zonas neutras, comércio e exploração.",
      "Mapa oficial, regiões, spawns e regras de proteção."
    ],
    [
      "Economia e progressão",
      "Em integração",
      "FM Coins, Lightman’s Currency, habilidades e requisitos.",
      "Preços, lojas, balanceamento industrial e missões FTB Quests."
    ],
    [
      "Servidor e lançamento",
      "Planejado",
      "Experiência multiplayer de sobrevivência e guerra fria.",
      "Beta integrada, segurança, carga, distribuição e abertura."
    ]
  ],
  "roadmap": [
    [
      "01",
      "Concluir Military",
      "Em desenvolvimento",
      "IA tática, cobertura, supressão, coordenação, painel, perfis e veículos."
    ],
    [
      "02",
      "Finalizar Core",
      "A seguir",
      "Requisitos, profissões, progressão e QA final."
    ],
    [
      "03",
      "Integrar modpack e mapa",
      "A seguir",
      "Clima, territórios, economia, quests e proteção."
    ],
    [
      "04",
      "Beta integrada",
      "Planejado",
      "Homologação de gameplay, multiplayer, desempenho e estabilidade."
    ],
    [
      "05",
      "Lançamento",
      "Planejado",
      "Distribuição oficial e abertura do servidor; sem data anunciada."
    ]
  ],
  "backlog": [
    [
      "National Progression",
      "Doações de equipamentos e evolução militar por nação."
    ],
    [
      "National Investment",
      "Investimento coletivo em capacidade militar."
    ],
    [
      "National Warfare",
      "Conflitos programados em regiões neutras."
    ],
    [
      "Recrutamento por rádio",
      "Entrega aérea de mercenários e paraquedas."
    ],
    [
      "Medicina militar",
      "Suporte médico e integração opcional com PlayerRevive, incluindo reanimação do dono por mercenários se viável."
    ],
    [
      "Personalização",
      "Aparências avançadas de mercenários."
    ],
    [
      "Recompensas por procurados",
      "FM Coins por eliminações elegíveis, com prevenção de exploração."
    ]
  ],
  "updates": [
    {"version": "0.6.1", "date": "08/12/2026", "group": "platform", "title": "O arquipélago fala português", "summary": "Pré-release pública para Minecraft Java 1.20.1.", "items": ["O cliente inclui busca bilíngue no JEI e traduções de livros, itens e descrições. O CurseForge importa o Brazilian Localization Project e o complemento do FrontMine.", "A escolha de facção recebeu novas artes com neve e brasas. Novos perfis começam em português do Brasil e com escala de interface 2×.", "M abre o mapa, F6 controla o microfone e F7 abre o mapa tático. A configuração de fair-play restringe o radar e a exibição de cavernas."], "pending": "Validação pelos jogadores dos livros, das descrições e da busca no cliente importado."},
    {"version":"0.1.0-beta.1","date":"Primeira beta pública","group":"military","title":"O rádio do Recrutador","summary":"A primeira distribuição pública levou o menu Cold War e o Rádio Militar aos jogadores.","items":["Compre o rádio no Recrutador para consultar seus mercenários e enviar ordens ao esquadrão.","Em veículos compatíveis, a tripulação pode recarregar com munição da mochila."]},
    {
      "version": "Military · alpha.22-dev",
      "date": "06/12/2026 · 19h09",
      "group": "military",
      "title": "Combate dinâmico e integração naval",
      "summary": "Checkpoint interno, ainda não distribuído.",
      "items": [
        "Precisão dinâmica, supressão e prevenção de fogo amigo demonstradas em arena TaCZ.",
        "Embarque e desembarque de mercenário em cargueiro Pax Naval testados.",
        "Administração de forças de resposta: serviço e rede validados; edição visual pendente.",
        "Teste preliminar de 12 segundos: 20 TPS até 60 NPCs; não representa a capacidade final do servidor."
      ],
      "pending": "Cobertura sob supressão, esquadrões, perfis personalizados, assentos armados e carga sustentada."
    },
    {
      "version": "Military · alpha.22-dev",
      "date": "06/12/2026",
      "group": "military",
      "title": "Percepção, natação e resposta global",
      "summary": "Checkpoint interno; testes visuais ainda pendentes.",
      "items": [
        "Aquisição de alvo a 35 blocos em terreno aberto; alcance configurável por perfil.",
        "Forças de resposta passam a usar Wanted global, respeitando autorização territorial.",
        "Propulsão horizontal na água e pose de natação implementadas; saída testada em ambiente isolado.",
        "Contornos por observador e sincronização de equipamentos em validação."
      ],
      "pending": "Visual com dois clientes, reposição, cinco estrelas e comportamento de natação em jogo."
    },
    {
      "version": "Military · alpha.21",
      "date": "06/12/2026",
      "group": "military",
      "title": "Central de Procurados e forças de resposta",
      "summary": "Versão na instância de desenvolvimento; não é lançamento público.",
      "items": [
        "Central com facção, profissão, filtros e tempo formatado aprovada manualmente.",
        "Snapshots compartilhados de coordenadas a cada 60 segundos.",
        "Guardas temporários previstos: dois em quatro estrelas e quatro em cinco.",
        "Navegação terrestre e prevenção de entrada em lava aprovadas nos cenários observados."
      ],
      "pending": "Spawn no mundo de teste e natação natural ainda exigem homologação."
    },
    {
      "version": "Military · alpha.20",
      "date": "06/12/2026",
      "group": "military",
      "title": "Wanted acumulativo e mercenários",
      "summary": "Entrega anterior de desenvolvimento.",
      "items": [
        "Penas acumulativas: 10, 30, 60, 120 e 240 minutos para crimes consecutivos.",
        "Comandos administrativos para definir e resetar Wanted.",
        "Retaliação e elegibilidade criminal herdada pelos mercenários.",
        "Ficha com habilidades, atributos e regeneração."
      ],
      "pending": "Regressões visuais de equipamentos e segurança multiplayer."
    },
    {
      "version": "Core · 0.5.11",
      "date": "Dezembro de 2026",
      "group": "core",
      "title": "Base de progressão e facções",
      "summary": "Código local em 0.5.11; instância de desenvolvimento em 0.5.10.",
      "items": [
        "Cinco habilidades com requisitos de fabricação e uso.",
        "Facções com afinidades climáticas e profissões especializadas.",
        "Administração de requisitos e integração com itens de mods."
      ],
      "pending": "QA final de progressão, profissões e compatibilidade com Military."
    },
    {
      "version": "v0.5.9",
      "date": "DEZ 2026 • CLIMA",
      "group": "world",
      "title": "Tempestades sob controle",
      "summary": "Perfil conservador do Weather2 e ferramentas de diagnóstico térmico.",
      "items": [
        "Tornados naturais mais raros, limitados inicialmente às categorias mais baixas.",
        "Destruição restrita a folhas selecionadas e redução de partículas.",
        "Auditoria de bônus térmicos sem acúmulo nos ciclos testados."
      ],
      "pending": ""
    },
    {
      "version": "v0.5.6",
      "date": "DEZ 2026 • PROGRESSÃO",
      "group": "core",
      "title": "O editor ganha vida",
      "summary": "Editor de Requirements simplificado e livro piloto de quests.",
      "items": [
        "Busca por mod, scroll e edição por habilidades.",
        "Configuração avançada mantém ações e variantes.",
        "Primeira versão de missões educativas instalada; reformulação das árvores de Skills planejada."
      ],
      "pending": ""
    },
    {
      "version": "v0.5.5",
      "date": "DEZ 2026 • ADMINISTRAÇÃO",
      "group": "core",
      "title": "12.498 itens na palma da mão",
      "summary": "Uma nova forma de controlar a progressão do servidor.",
      "items": [
        "Catálogo de 44 namespaces de itens no mundo de teste.",
        "Importação e exportação JSON com prévia e backup.",
        "Validações administrativas no servidor e auditoria de permissões."
      ],
      "pending": ""
    },
    {
      "version": "v0.5.2",
      "date": "DEZ 2026 • FACÇÕES",
      "group": "core",
      "title": "Escolha seu lado",
      "summary": "As facções receberam kits térmicos, menu aprimorado e comunicação direta.",
      "items": [
        "Conjuntos Desert e Snow de sobrevivência.",
        "Rolagem independente na escolha da facção.",
        "Atalho de chat privado /ffc."
      ],
      "pending": ""
    }
  ],
  "access": {
    "public": true,
    "download": "https://github.com/legasrossini/frontmine-client/releases/download/v0.6.1/FrontMine-Client.zip",
    "server": "",
    "community": "",
    "message": "O cliente 0.6.1 está disponível para testes. O servidor oficial ainda aguarda abertura."
  }
};
