/**
 * projects-data.js — Catalogue + rich content for project pages
 * Paolo Cappello Portfolio
 *
 * Exposes globals:
 *   PROJECTS       — array of 49 projects (grid metadata)
 *   CAT_LABELS     — category → {it, en} labels
 *   IMAGE_URLS     — id → array of full image URLs (remote, paolocappello.com CDN)
 *   PROJECT_DATA   — id → full project page payload (built from the maps above)
 *
 * project.js reads PROJECT_DATA; works.js + editorial.js read PROJECTS + IMAGE_URLS + CAT_LABELS.
 *
 * Brand / year / category aligned to the live paolocappello.com catalogue.
 */

/* global var: PROJECTS, CAT_LABELS, IMAGE_URLS, PROJECT_DATA */

/* ═══════════════════════════════════════════════════════════
   1. PROJECTS — order drives prev/next chain on project page
   ═══════════════════════════════════════════════════════════ */
var PROJECTS = [
  /* ── Featured 6 (editorial home scenes 01–06) ─────────────────── */
  { id: 'caruso',           title: 'Caruso',            brand: 'Miniforms',      year: 2015, category: 'furniture',   slides: 3, featured: true  },
  { id: 'otto',             title: 'Otto',              brand: 'Miniforms',      year: 2011, category: 'furniture',   slides: 2, featured: true  },
  { id: 'ozz',              title: 'Ozz',               brand: 'Miniforms',      year: 2019, category: 'lighting',    slides: 3, featured: true  },
  { id: 'jumbo',            title: 'Jumbo',             brand: 'Miniforms',      year: 2019, category: 'furniture',   slides: 3, featured: true  },
  { id: 'basilea',          title: 'Basilea',           brand: 'Nodus',          year: 2017, category: 'furniture',   slides: 4, featured: true  },
  { id: 'milonga',          title: 'Milonga',           brand: 'Miniforms',      year: 2020, category: 'furniture',   slides: 2, featured: true  },

  /* ── Full catalogue, newest first ─────────────────────────────── */
  /* 2022 */
  { id: 'tototo',           title: 'Tototò',            brand: 'Miniforms',      year: 2022, category: 'furniture',   slides: 1, featured: false },
  /* 2018 */
  { id: 'gem',              title: 'Gem',               brand: 'MyYour',         year: 2018, category: 'outdoor',     slides: 3, featured: false },
  { id: 'cigales',          title: 'Cigales',           brand: 'Miniforms',      year: 2018, category: 'accessories', slides: 3, featured: false },
  { id: 'emile',            title: 'Emile',             brand: 'Miniforms',      year: 2018, category: 'furniture',   slides: 2, featured: false },
  /* 2017 */
  { id: 'luciano',          title: 'Luciano',           brand: 'Prototype',      year: 2017, category: 'accessories', slides: 3, featured: false },
  { id: 'basilio',          title: 'Basilio',           brand: 'Miniforms',      year: 2017, category: 'furniture',   slides: 3, featured: false },
  { id: 'odile-collection', title: 'Odile Collection',  brand: 'Lumen Center',   year: 2017, category: 'lighting',    slides: 1, featured: false },
  /* 2016 */
  { id: 'louis',            title: 'Louis',             brand: 'Prototype',      year: 2016, category: 'accessories', slides: 4, featured: false },
  { id: 'odile',            title: 'Odile',             brand: 'Lumen Center',   year: 2016, category: 'lighting',    slides: 4, featured: false },
  /* 2015 */
  { id: 'kiki',             title: 'Kiki',              brand: 'Miniforms',      year: 2015, category: 'lighting',    slides: 4, featured: false },
  { id: 'tangles',          title: 'Tangles',           brand: 'London Art',     year: 2015, category: 'textiles',    slides: 5, featured: false },
  { id: 'tilta',            title: 'Tilta',             brand: 'SlowWood',       year: 2015, category: 'furniture',   slides: 3, featured: false },
  /* 2014 */
  { id: 'alter-ego',        title: 'Alter Ego',         brand: 'Fiam Italia',    year: 2014, category: 'accessories', slides: 3, featured: false },
  { id: 'iri',              title: 'Iri',               brand: 'Prototype',      year: 2014, category: 'furniture',   slides: 3, featured: false },
  { id: 'grimilde',         title: 'Grimilde',          brand: 'Miniforms',      year: 2014, category: 'accessories', slides: 1, featured: false },
  { id: 'ovidio',           title: 'Ovidio',            brand: 'Fiam Italia',    year: 2014, category: 'furniture',   slides: 2, featured: false },
  { id: 'emulsioni',        title: 'Emulsioni',         brand: 'Ercole Moretti', year: 2014, category: 'accessories', slides: 4, featured: false },
  /* 2013 */
  { id: 'bigger-brothers',  title: 'Bigger Brothers',   brand: 'Miniforms',      year: 2013, category: 'accessories', slides: 2, featured: false },
  { id: 'gustave',           title: 'Gustave',          brand: 'Miniforms',      year: 2013, category: 'furniture',   slides: 2, featured: false },
  { id: 'lintrigue-japonais',title: "L'Intrigue Japonais", brand: 'Nodus',       year: 2013, category: 'textiles',    slides: 3, featured: false },
  /* 2012 */
  { id: 'vitos',            title: 'Vitos',             brand: 'Miniforms',      year: 2012, category: 'furniture',   slides: 3, featured: false },
  { id: 'gualtiero',        title: 'Gualtiero',         brand: 'Miniforms',      year: 2012, category: 'furniture',   slides: 2, featured: false },
  { id: 'ouverture',        title: 'Ouverture',         brand: 'Miniforms',      year: 2012, category: 'furniture',   slides: 3, featured: false },
  { id: 'monks',            title: 'Monks',             brand: 'Valsecchi 1918', year: 2012, category: 'furniture',   slides: 4, featured: false },
  { id: 'kabuki',           title: 'Kabuki',            brand: 'Miniforms',      year: 2012, category: 'furniture',   slides: 2, featured: false },
  { id: 'edith',            title: 'Edith',             brand: 'Miniforms',      year: 2012, category: 'furniture',   slides: 2, featured: false },
  { id: 'milk',             title: 'Milk',              brand: 'Miniforms',      year: 2012, category: 'furniture',   slides: 1, featured: false },
  { id: 'bardino',          title: 'Bardino',           brand: 'Miniforms',      year: 2012, category: 'furniture',   slides: 1, featured: false },
  { id: 'caixa',            title: 'Caixa',             brand: 'Miniforms',      year: 2012, category: 'furniture',   slides: 4, featured: false },
  { id: 'level',            title: 'Level',             brand: 'Albed',          year: 2012, category: 'accessories', slides: 3, featured: false },
  { id: 'tago',             title: 'Tago',              brand: 'Valsecchi 1918', year: 2012, category: 'accessories', slides: 2, featured: false },
  { id: 'traco',            title: 'Traco',             brand: 'D3CO',           year: 2012, category: 'furniture',   slides: 3, featured: false },
  { id: 'torototela',       title: 'Torototela',        brand: 'Miniforms',      year: 2012, category: 'furniture',   slides: 2, featured: false },
  /* 2011 */
  { id: 'avia',             title: 'Avia',              brand: 'Miniforms',      year: 2011, category: 'furniture',   slides: 2, featured: false },
  { id: 'fil',              title: 'Fil',               brand: 'Miniforms',      year: 2011, category: 'furniture',   slides: 3, featured: false },
  { id: 'mr-nest',          title: 'Mr. Nest',          brand: 'Nodus',          year: 2011, category: 'textiles',    slides: 5, featured: false },
  { id: 'les-brothers',     title: 'Les Brothers',      brand: 'Miniforms',      year: 2011, category: 'accessories', slides: 5, featured: false },
  { id: 'mede',             title: 'Mede',              brand: 'Miniforms',      year: 2011, category: 'furniture',   slides: 1, featured: false },
  { id: 'caio',             title: 'Caio',              brand: 'Miniforms',      year: 2011, category: 'accessories', slides: 1, featured: false },
  /* 2010 */
  { id: 'anacleto',         title: 'Anacleto',          brand: 'Miniforms',      year: 2010, category: 'accessories', slides: 1, featured: false },
  { id: 'aleifo',           title: 'Aleifo',            brand: 'Bes',            year: 2010, category: 'furniture',   slides: 2, featured: false },
  /* 2009 */
  { id: 'funny-west',       title: 'Funny West',        brand: 'Antoniolupi',    year: 2009, category: 'accessories', slides: 3, featured: false },
  { id: 'nami',             title: 'Nami',              brand: 'Prototype',      year: 2009, category: 'furniture',   slides: 2, featured: false },
];

/* ═══════════════════════════════════════════════════════════
   2. CAT_LABELS — category display labels
   ═══════════════════════════════════════════════════════════ */
var CAT_LABELS = {
  furniture:   { it: 'Arredamento',   en: 'Furniture'   },
  lighting:    { it: 'Illuminazione', en: 'Lighting'    },
  outdoor:     { it: 'Outdoor',       en: 'Outdoor'     },
  accessories: { it: 'Accessori',     en: 'Accessories' },
  textiles:    { it: 'Tessili',       en: 'Textiles'    },
};

/* ═══════════════════════════════════════════════════════════
   3. IMAGE_URLS — remote photos from paolocappello.com
   ═══════════════════════════════════════════════════════════ */
var IMAGE_URLS = {
  'caruso':              ['assets/images/projects/caruso/caruso-01.jpg', 'assets/images/projects/caruso/caruso-02.jpg', 'assets/images/projects/caruso/caruso-03.jpg', 'assets/images/projects/caruso/caruso-04.jpg', 'assets/images/projects/caruso/caruso-05.jpg', 'assets/images/projects/caruso/caruso-06.jpg'],
  'otto':                ['assets/images/projects/otto/otto-01.jpg', 'assets/images/projects/otto/otto-02.jpg', 'assets/images/projects/otto/otto-03.jpg'],
  'ozz':                 ['assets/images/projects/ozz/ozz-01.jpg', 'assets/images/projects/ozz/ozz-02.jpg', 'assets/images/projects/ozz/ozz-03.jpg'],
  'jumbo':               ['assets/images/projects/jumbo/jumbo-01.jpg', 'assets/images/projects/jumbo/jumbo-02.jpg', 'assets/images/projects/jumbo/jumbo-03.jpg'],
  'basilea':             ['assets/images/projects/basilea/basilea-01.jpg', 'assets/images/projects/basilea/basilea-02.jpg', 'assets/images/projects/basilea/basilea-03.jpg', 'assets/images/projects/basilea/basilea-04.jpg', 'assets/images/projects/basilea/basilea-05.jpg'],
  'milonga':             ['assets/images/projects/milonga/milonga-01.jpg', 'assets/images/projects/milonga/milonga-02.jpg'],
  'tototo':              ['assets/images/projects/tototo/tototo-01.jpg'],
  'gem':                 ['assets/images/projects/gem/gem-01.jpg', 'assets/images/projects/gem/gem-02.jpg', 'assets/images/projects/gem/gem-03.jpg'],
  'cigales':             ['assets/images/projects/cigales/cigales-01.jpg', 'assets/images/projects/cigales/cigales-02.jpg', 'assets/images/projects/cigales/cigales-03.jpg'],
  'emile':               ['assets/images/projects/emile/emile-01.jpg', 'assets/images/projects/emile/emile-02.jpg'],
  'luciano':             ['assets/images/projects/luciano/luciano-01.jpg', 'assets/images/projects/luciano/luciano-02.jpg', 'assets/images/projects/luciano/luciano-03.jpg', 'assets/images/projects/luciano/luciano-04.jpg', 'assets/images/projects/luciano/luciano-05.jpg'],
  'basilio':             ['assets/images/projects/basilio/basilio-01.jpg', 'assets/images/projects/basilio/basilio-02.jpg', 'assets/images/projects/basilio/basilio-03.jpg'],
  'odile-collection':    ['assets/images/projects/odile-collection/odile-collection-01.jpg'],
  'louis':               ['assets/images/projects/louis/louis-01.jpg', 'assets/images/projects/louis/louis-02.jpg', 'assets/images/projects/louis/louis-03.jpg', 'assets/images/projects/louis/louis-04.jpg'],
  'odile':               ['assets/images/projects/odile/odile-01.jpg', 'assets/images/projects/odile/odile-02.jpg', 'assets/images/projects/odile/odile-03.jpg', 'assets/images/projects/odile/odile-04.jpg'],
  'kiki':                ['assets/images/projects/kiki/kiki-01.jpg', 'assets/images/projects/kiki/kiki-02.jpg', 'assets/images/projects/kiki/kiki-03.jpg', 'assets/images/projects/kiki/kiki-04.jpg'],
  'tangles':             ['assets/images/projects/tangles/tangles-01.jpg', 'assets/images/projects/tangles/tangles-02.jpg', 'assets/images/projects/tangles/tangles-03.jpg', 'assets/images/projects/tangles/tangles-04.jpg', 'assets/images/projects/tangles/tangles-05.jpg'],
  'tilta':               ['assets/images/projects/tilta/tilta-01.jpg', 'assets/images/projects/tilta/tilta-02.jpg', 'assets/images/projects/tilta/tilta-03.jpg'],
  'alter-ego':           ['assets/images/projects/alter-ego/alter-ego-01.jpg', 'assets/images/projects/alter-ego/alter-ego-02.jpg', 'assets/images/projects/alter-ego/alter-ego-03.jpg'],
  'iri':                 ['assets/images/projects/iri/iri-01.jpg', 'assets/images/projects/iri/iri-02.jpg', 'assets/images/projects/iri/iri-03.jpg'],
  'grimilde':            ['assets/images/projects/grimilde/grimilde-01.jpg'],
  'ovidio':              ['assets/images/projects/ovidio/ovidio-01.jpg', 'assets/images/projects/ovidio/ovidio-02.jpg'],
  'emulsioni':           ['assets/images/projects/emulsioni/emulsioni-01.jpg', 'assets/images/projects/emulsioni/emulsioni-02.jpg', 'assets/images/projects/emulsioni/emulsioni-03.jpg', 'assets/images/projects/emulsioni/emulsioni-04.jpg'],
  'bigger-brothers':     ['assets/images/projects/bigger-brothers/bigger-brothers-01.jpg', 'assets/images/projects/bigger-brothers/bigger-brothers-02.jpg'],
  'gustave':             ['assets/images/projects/gustave/gustave-01.jpg', 'assets/images/projects/gustave/gustave-02.jpg'],
  'lintrigue-japonais':  ['assets/images/projects/lintrigue-japonais/lintrigue-japonais-01.jpg', 'assets/images/projects/lintrigue-japonais/lintrigue-japonais-02.jpg', 'assets/images/projects/lintrigue-japonais/lintrigue-japonais-03.jpg'],
  'vitos':               ['assets/images/projects/vitos/vitos-01.jpg', 'assets/images/projects/vitos/vitos-02.jpg', 'assets/images/projects/vitos/vitos-03.jpg'],
  'gualtiero':           ['assets/images/projects/gualtiero/gualtiero-01.jpg', 'assets/images/projects/gualtiero/gualtiero-02.jpg'],
  'ouverture':           ['assets/images/projects/ouverture/ouverture-01.jpg', 'assets/images/projects/ouverture/ouverture-02.jpg', 'assets/images/projects/ouverture/ouverture-03.jpg'],
  'monks':               ['assets/images/projects/monks/monks-01.jpg', 'assets/images/projects/monks/monks-02.jpg', 'assets/images/projects/monks/monks-03.jpg', 'assets/images/projects/monks/monks-04.jpg'],
  'kabuki':              ['assets/images/projects/kabuki/kabuki-01.jpg', 'assets/images/projects/kabuki/kabuki-02.jpg'],
  'edith':               ['assets/images/projects/edith/edith-01.jpg', 'assets/images/projects/edith/edith-02.jpg'],
  'milk':                ['assets/images/projects/milk/milk-01.jpg'],
  'bardino':             ['assets/images/projects/bardino/bardino-01.jpg'],
  'caixa':               ['assets/images/projects/caixa/caixa-01.jpg', 'assets/images/projects/caixa/caixa-02.jpg', 'assets/images/projects/caixa/caixa-03.jpg', 'assets/images/projects/caixa/caixa-04.jpg'],
  'level':               ['assets/images/projects/level/level-01.jpg', 'assets/images/projects/level/level-02.jpg', 'assets/images/projects/level/level-03.jpg'],
  'tago':                ['assets/images/projects/tago/tago-01.jpg', 'assets/images/projects/tago/tago-02.jpg'],
  'traco':               ['assets/images/projects/traco/traco-01.jpg', 'assets/images/projects/traco/traco-02.jpg', 'assets/images/projects/traco/traco-03.jpg'],
  'torototela':          ['assets/images/projects/torototela/torototela-01.jpg', 'assets/images/projects/torototela/torototela-02.jpg'],
  'avia':                ['assets/images/projects/avia/avia-01.jpg', 'assets/images/projects/avia/avia-02.jpg'],
  'fil':                 ['assets/images/projects/fil/fil-01.jpg', 'assets/images/projects/fil/fil-02.jpg', 'assets/images/projects/fil/fil-03.jpg'],
  'mr-nest':             ['assets/images/projects/mr-nest/mr-nest-01.jpg', 'assets/images/projects/mr-nest/mr-nest-02.jpg', 'assets/images/projects/mr-nest/mr-nest-03.jpg', 'assets/images/projects/mr-nest/mr-nest-04.jpg', 'assets/images/projects/mr-nest/mr-nest-05.jpg'],
  'les-brothers':        ['assets/images/projects/les-brothers/les-brothers-01.jpg', 'assets/images/projects/les-brothers/les-brothers-02.jpg', 'assets/images/projects/les-brothers/les-brothers-03.jpg', 'assets/images/projects/les-brothers/les-brothers-04.jpg', 'assets/images/projects/les-brothers/les-brothers-05.jpg'],
  'mede':                ['assets/images/projects/mede/mede-01.jpg'],
  'caio':                ['assets/images/projects/caio/caio-01.jpg'],
  'anacleto':            ['assets/images/projects/anacleto/anacleto-01.jpg'],
  'aleifo':              ['assets/images/projects/aleifo/aleifo-01.jpg', 'assets/images/projects/aleifo/aleifo-02.jpg'],
  'funny-west':          ['assets/images/projects/funny-west/funny-west-01.jpg', 'assets/images/projects/funny-west/funny-west-02.jpg', 'assets/images/projects/funny-west/funny-west-03.jpg'],
  'nami':                ['assets/images/projects/nami/nami-01.jpg', 'assets/images/projects/nami/nami-02.jpg'],
};

/* ═══════════════════════════════════════════════════════════
   4. _PROJECT_CONTENT — editorial tagline + description + details
   per project (IT + EN). Brand/year aligned to the real site.
   ═══════════════════════════════════════════════════════════ */
var _PROJECT_CONTENT = {
  /* ── Featured 6 ────────────────────────────────────────── */
  'caruso': {
    tagline_it: "Il mobile che fa cantare gli oggetti.",
    tagline_en: "The cabinet that makes objects sing.",
    description_it: "Caruso è un cabinet con speaker hi-fi bluetooth integrato, capace di trasformare qualsiasi smartphone o tablet in un giradischi moderno. Le linee retrò e la tromba in legno richiamano l'epoca d'oro della musica registrata, ma il gesto è contemporaneo.",
    description_en: "Caruso is a cabinet with a built-in bluetooth hi-fi speaker that turns any smartphone or tablet into a modern record player. The retro lines and wooden trumpet evoke the golden age of recorded music — through a contemporary gesture.",
    details_it: ['Tipo: Music cabinet', 'Produttore: Miniforms', 'Anno: 2015', 'Speaker hi-fi bluetooth integrato'],
    details_en: ['Type: Music cabinet', 'Manufacturer: Miniforms', 'Year: 2015', 'Built-in hi-fi bluetooth speaker']
  },
  'otto': {
    tagline_it: "Struttura essenziale, piano sospeso.",
    tagline_en: "Essential structure, floating top.",
    description_it: "Otto è un tavolo dove la struttura in legno e il piano in vetro convivono in equilibrio. Le gambe affusolate sostengono un piano che sembra fluttuare, dialogando con la luce dell'ambiente.",
    description_en: "Otto is a table where wooden structure and glass top live in balance. Tapered legs support a top that seems to float, dialoguing with the light of the room.",
    details_it: ['Tipo: Tavolo', 'Produttore: Miniforms', 'Anno: 2011', 'Struttura in legno, piano in vetro'],
    details_en: ['Type: Table', 'Manufacturer: Miniforms', 'Year: 2011', 'Wooden structure, glass top']
  },
  'ozz': {
    tagline_it: "Luce come scultura organica.",
    tagline_en: "Light as organic sculpture.",
    description_it: "Ozz è una lampada-scultura dove la ceramica modella la luce in forme inattese. Co-disegnata con Simone Sabatti, crea giochi di chiaroscuro che trasformano l'ambiente in un teatro di ombre.",
    description_en: "Ozz is a light-sculpture where ceramic shapes light into unexpected forms. Co-designed with Simone Sabatti, it creates plays of light and shadow that turn the room into a theatre of silhouettes.",
    details_it: ['Tipo: Lampada', 'Produttore: Miniforms', 'Anno: 2019', 'Materiale: Ceramica', 'Co-design: Simone Sabatti'],
    details_en: ['Type: Lamp', 'Manufacturer: Miniforms', 'Year: 2019', 'Material: Ceramic', 'Co-design: Simone Sabatti']
  },
  'jumbo': {
    tagline_it: "Una scrivania che pesa il giusto.",
    tagline_en: "A desk that weighs just right.",
    description_it: "Jumbo reinterpreta la piccola scrivania come gesto compositivo minimo. Una superficie sospesa, le gambe disegnate al millimetro, lo spazio necessario al pensiero — niente di più.",
    description_en: "Jumbo reinterprets the small desk as a minimal compositional gesture. A floating surface, legs drawn to the millimetre, just enough space for thought — nothing more.",
    details_it: ['Tipo: Scrivania', 'Produttore: Miniforms', 'Anno: 2019'],
    details_en: ['Type: Desk', 'Manufacturer: Miniforms', 'Year: 2019']
  },
  'basilea': {
    tagline_it: "Architettura domestica in legno e ottone.",
    tagline_en: "Domestic architecture in wood and brass.",
    description_it: "Basilea è una libreria in legno massello con dettagli in metallo laccato e ottone brunito. Le proporzioni rigorose la rendono protagonista discreta di ogni ambiente, dove la composizione si fa architettura intima.",
    description_en: "Basilea is a solid wood bookshelf with brass and lacquered metal details. Rigorous proportions make it a discreet protagonist of every space, where composition becomes intimate architecture.",
    details_it: ['Tipo: Libreria', 'Produttore: Nodus', 'Anno: 2017', 'Legno massello, ottone, metallo laccato'],
    details_en: ['Type: Bookshelf', 'Manufacturer: Nodus', 'Year: 2017', 'Solid wood, brass, lacquered metal']
  },
  'milonga': {
    tagline_it: "Una libreria che danza.",
    tagline_en: "A bookshelf that dances.",
    description_it: "Milonga è una libreria che traduce il ritmo del tango in struttura: pieni e vuoti si alternano in una composizione che invita lo sguardo a muoversi, come un passo di danza.",
    description_en: "Milonga is a bookshelf that translates the rhythm of tango into structure: solids and voids alternate in a composition that invites the eye to move, like a dance step.",
    details_it: ['Tipo: Libreria', 'Produttore: Miniforms', 'Anno: 2020'],
    details_en: ['Type: Bookshelf', 'Manufacturer: Miniforms', 'Year: 2020']
  },

  /* ── 2022 ──────────────────────────────────────────────── */
  'tototo': {
    tagline_it: "Terracotta che diventa silhouette.",
    tagline_en: "Terracotta turned silhouette.",
    description_it: "Tototò è un piccolo tavolo da fianco in terracotta lavorata a mano. Co-disegnato con Simone Sabatti, porta la materia primigenia del Mediterraneo nella casa contemporanea, con un gesto tattile e atemporale.",
    description_en: "Tototò is a handmade terracotta side table. Co-designed with Simone Sabatti, it brings the primordial Mediterranean material into the contemporary home, through a tactile and timeless gesture.",
    details_it: ['Tipo: Tavolino', 'Produttore: Miniforms', 'Anno: 2022', 'Terracotta lavorata a mano', 'Co-design: Simone Sabatti'],
    details_en: ['Type: Side table', 'Manufacturer: Miniforms', 'Year: 2022', 'Handmade terracotta', 'Co-design: Simone Sabatti']
  },

  /* ── 2018 ──────────────────────────────────────────────── */
  'gem': {
    tagline_it: "Geometrie per il giardino.",
    tagline_en: "Geometries for the garden.",
    description_it: "Gem è una famiglia di vasi outdoor dalle geometrie sfaccettate, disegnata per portare un linguaggio scultoreo negli spazi aperti. La luce gioca sulle superfici cambiando con il sole della giornata.",
    description_en: "Gem is a family of outdoor planters with faceted geometries, designed to bring a sculptural language into open spaces. Light plays on the surfaces, shifting with the day's sun.",
    details_it: ['Tipo: Vasi outdoor', 'Produttore: MyYour', 'Anno: 2018', 'Uso outdoor/indoor'],
    details_en: ['Type: Outdoor planters', 'Manufacturer: MyYour', 'Year: 2018', 'Indoor/outdoor use']
  },
  'cigales': {
    tagline_it: "Vasi e specchio, come un coro.",
    tagline_en: "Planters and mirror, like a chorus.",
    description_it: "Cigales è una collezione che mette in dialogo vasi a parete o freestanding e uno specchio dalla cornice sottile. Il nome richiama il canto delle cicale: una presenza discreta che si fa sentire.",
    description_en: "Cigales is a collection that pairs wall-mounted or freestanding planters with a thin-framed mirror. The name evokes the song of cicadas: a discreet presence that makes itself heard.",
    details_it: ['Tipo: Vasi e specchio', 'Produttore: Miniforms', 'Anno: 2018'],
    details_en: ['Type: Planters and mirror', 'Manufacturer: Miniforms', 'Year: 2018']
  },
  'emile': {
    tagline_it: "Un tavolo che racconta poco.",
    tagline_en: "A table that says little.",
    description_it: "Emile è un tavolo che fa della reticenza la sua qualità. Le linee essenziali e i materiali sinceri lasciano parlare lo spazio in cui si trova, accogliendo la vita che vi si svolge intorno.",
    description_en: "Emile is a table that makes reticence its quality. Essential lines and honest materials let the surrounding space speak, welcoming the life that unfolds around it.",
    details_it: ['Tipo: Tavolo', 'Produttore: Miniforms', 'Anno: 2018'],
    details_en: ['Type: Table', 'Manufacturer: Miniforms', 'Year: 2018']
  },

  /* ── 2017 ──────────────────────────────────────────────── */
  'luciano': {
    tagline_it: "Quando il suono ha un corpo.",
    tagline_en: "When sound has a body.",
    description_it: "Luciano è uno speaker bluetooth in ceramica nato come prototipo di ricerca: la materia ceramica diventa cassa di risonanza, restituendo un suono caldo e una presenza scultorea.",
    description_en: "Luciano is a ceramic bluetooth speaker born as a research prototype: ceramic becomes a resonance chamber, returning warm sound and a sculptural presence.",
    details_it: ['Tipo: Speaker', 'Stato: Prototipo', 'Anno: 2017', 'Materiale: Ceramica'],
    details_en: ['Type: Speaker', 'Status: Prototype', 'Year: 2017', 'Material: Ceramic']
  },
  'basilio': {
    tagline_it: "Legno e ottone, dettaglio dopo dettaglio.",
    tagline_en: "Wood and brass, detail after detail.",
    description_it: "Basilio è un tavolo in legno massello con incastri in ottone lucidato. Ogni giuntura è esposta come un piccolo manifesto della falegnameria contemporanea: nulla è nascosto, tutto è progetto.",
    description_en: "Basilio is a solid wood table with polished brass joints. Each junction is exposed like a small manifesto of contemporary woodworking: nothing is hidden, everything is design.",
    details_it: ['Tipo: Tavolo', 'Produttore: Miniforms', 'Anno: 2017', 'Legno massello, dettagli in ottone lucidato'],
    details_en: ['Type: Table', 'Manufacturer: Miniforms', 'Year: 2017', 'Solid wood, polished brass details']
  },
  'odile-collection': {
    tagline_it: "Una famiglia di luci con un solo nome.",
    tagline_en: "A family of lights with one name.",
    description_it: "Odile Collection estende il linguaggio della lampada Odile a una famiglia coerente: lampade da tavolo, da lettura e applique che dialogano fra loro con la stessa silhouette opaca.",
    description_en: "Odile Collection extends the language of the Odile lamp into a coherent family: table, reading and wall lamps that dialogue with one another through the same matte silhouette.",
    details_it: ['Tipo: Collezione lampade', 'Produttore: Lumen Center', 'Anno: 2017', 'Da tavolo, da lettura, applique'],
    details_en: ['Type: Lamp collection', 'Manufacturer: Lumen Center', 'Year: 2017', 'Table, reading and wall lamps']
  },

  /* ── 2016 ──────────────────────────────────────────────── */
  'louis': {
    tagline_it: "Il vinile reinventato in legno.",
    tagline_en: "The vinyl reinvented in wood.",
    description_it: "Louis è uno speaker in legno la cui tromba ricorda i grammofoni di un'epoca. Una app dedicata avvia la musica appena lo smartphone trova il suo posto: un gesto rituale che restituisce dignità all'ascolto.",
    description_en: "Louis is a wooden speaker whose trumpet recalls the gramophones of another era. A dedicated app starts the music as soon as the smartphone finds its place: a ritual gesture that restores dignity to listening.",
    details_it: ['Tipo: Speaker', 'Stato: Prototipo', 'Anno: 2016', 'Materiale: Legno', 'App dedicata iOS/Android'],
    details_en: ['Type: Speaker', 'Status: Prototype', 'Year: 2016', 'Material: Wood', 'Dedicated iOS/Android app']
  },
  'odile': {
    tagline_it: "Sospensione opaca, in due misure.",
    tagline_en: "Matte suspension, in two sizes.",
    description_it: "Odile è una lampada a sospensione disponibile in due dimensioni e in colori opachi. Il volume bombato e la finitura matte creano una presenza domestica calma, capace di scolpire la luce senza imporsi.",
    description_en: "Odile is a suspension lamp available in two sizes and matte colours. The rounded volume and matte finish create a calm domestic presence that sculpts light without overpowering.",
    details_it: ['Tipo: Sospensione', 'Produttore: Lumen Center', 'Anno: 2016', 'Due dimensioni', 'Finitura opaca'],
    details_en: ['Type: Pendant lamp', 'Manufacturer: Lumen Center', 'Year: 2016', 'Two sizes', 'Matte finish']
  },

  /* ── 2015 ──────────────────────────────────────────────── */
  'kiki': {
    tagline_it: "Leggera come l'aria.",
    tagline_en: "Light as air.",
    description_it: "Kiki è una lampada a sospensione in ceramica colorata opaca. La superficie matte cattura e restituisce la luce in una gradazione morbida, trasformando ogni accensione in un gesto rituale.",
    description_en: "Kiki is a suspension lamp in matte coloured ceramic. The matte surface catches and returns light in a soft gradation, making every switch-on a ritual gesture.",
    details_it: ['Tipo: Sospensione', 'Produttore: Miniforms', 'Anno: 2015', 'Materiale: Ceramica matte'],
    details_en: ['Type: Pendant lamp', 'Manufacturer: Miniforms', 'Year: 2015', 'Material: Matte ceramic']
  },
  'tangles': {
    tagline_it: "Sette stampe giapponesi diventano carta.",
    tagline_en: "Seven Japanese prints turned into wallpaper.",
    description_it: "Tangles è una collezione di sette carte da parati nate dalla rilettura delle stampe giapponesi del XVIII secolo. I soggetti sono completamente ridisegnati, intessuti in un pattern complesso di intrecci che non si sovrappongono mai.",
    description_en: "Tangles is a collection of seven wallpapers born from a rereading of 18th-century Japanese prints. The subjects are completely redrawn, woven into a complex pattern of twists that never overlap.",
    details_it: ['Tipo: Collezione carte da parati', 'Produttore: London Art', 'Anno: 2015', 'Sette varianti', 'Ispirazione: stampe giapponesi XVIII sec.'],
    details_en: ['Type: Wallpaper collection', 'Manufacturer: London Art', 'Year: 2015', 'Seven variants', 'Inspired by 18th-century Japanese prints']
  },
  'tilta': {
    tagline_it: "Rovere naturale, modulo dopo modulo.",
    tagline_en: "Natural oak, module by module.",
    description_it: "Tilta è una libreria in rovere naturale composta da tre moduli con 2, 4 o 6 ripiani. Le proporzioni snelle e la struttura sobria la rendono adattabile a qualsiasi configurazione domestica.",
    description_en: "Tilta is a natural oak bookcase made of three modules with 2, 4 or 6 shelves. Lean proportions and a sober structure make it adaptable to any domestic configuration.",
    details_it: ['Tipo: Libreria modulare', 'Produttore: SlowWood', 'Anno: 2015', 'Materiale: Rovere naturale', 'Moduli: 2/4/6 ripiani'],
    details_en: ['Type: Modular bookcase', 'Manufacturer: SlowWood', 'Year: 2015', 'Material: Natural oak', 'Modules: 2/4/6 shelves']
  },

  /* ── 2014 ──────────────────────────────────────────────── */
  'alter-ego': {
    tagline_it: "Lo specchio che si appende come vuole.",
    tagline_en: "The mirror that hangs however it likes.",
    description_it: "Alter Ego è uno specchio dalla struttura laccata che può essere appeso in qualunque posizione. La cornice diventa una traccia grafica che incornicia il riflesso da angolazioni sempre diverse.",
    description_en: "Alter Ego is a mirror with a lacquered frame that can be hung in any position. The frame becomes a graphic trace that surrounds the reflection from ever-changing angles.",
    details_it: ['Tipo: Specchio', 'Produttore: Fiam Italia', 'Anno: 2014', 'Struttura laccata, qualunque orientamento'],
    details_en: ['Type: Mirror', 'Manufacturer: Fiam Italia', 'Year: 2014', 'Lacquered frame, any orientation']
  },
  'iri': {
    tagline_it: "Sedia con un nome breve.",
    tagline_en: "A chair with a short name.",
    description_it: "Iri è una sedia in legno (rovere o noce), naturale o laccata. Le proporzioni asciutte e la cura del giunto la rendono adatta a casa come al ristorante, declinata in molte finiture senza perdere identità.",
    description_en: "Iri is a chair in oak or walnut, natural or lacquered. Lean proportions and careful joinery make it suited to home as well as restaurant, declined in many finishes without losing identity.",
    details_it: ['Tipo: Sedia', 'Stato: Prototipo', 'Anno: 2014', 'Rovere o noce, naturale o laccata'],
    details_en: ['Type: Chair', 'Status: Prototype', 'Year: 2014', 'Oak or walnut, natural or lacquered']
  },
  'grimilde': {
    tagline_it: "Specchi a parete, senza enfasi.",
    tagline_en: "Wall mirrors, without emphasis.",
    description_it: "Grimilde è una famiglia di specchi a parete che fa della discrezione la sua qualità. La cornice essenziale lascia il riflesso libero di parlare per sé.",
    description_en: "Grimilde is a family of wall mirrors that makes discretion its quality. The essential frame leaves the reflection free to speak for itself.",
    details_it: ['Tipo: Specchi a parete', 'Produttore: Miniforms', 'Anno: 2014'],
    details_en: ['Type: Wall mirrors', 'Manufacturer: Miniforms', 'Year: 2014']
  },
  'ovidio': {
    tagline_it: "Tavolini con gambe di vetro.",
    tagline_en: "Side tables with glass legs.",
    description_it: "Ovidio è una famiglia di tavolini con gambe in vetro e piano in legno. La trasparenza solleva il piano, che sembra fluttuare grazie a quattro lame di luce.",
    description_en: "Ovidio is a family of side tables with glass legs and a wooden top. The transparency lifts the top, which seems to float on four blades of light.",
    details_it: ['Tipo: Tavolini', 'Produttore: Fiam Italia', 'Anno: 2014', 'Gambe in vetro, piano in legno'],
    details_en: ['Type: Side tables', 'Manufacturer: Fiam Italia', 'Year: 2014', 'Glass legs, wooden top']
  },
  'emulsioni': {
    tagline_it: "Vetro di Murano, un piatto alla volta.",
    tagline_en: "Murano glass, one plate at a time.",
    description_it: "Emulsioni è una serie di piatti in vetro lavorati a mano con la tecnica delle 'murrine' di Murano. Ogni esemplare cattura nell'impasto vitreo una nuvola di colori, irripetibile.",
    description_en: "Emulsioni is a series of handmade glass plates produced with Murano's 'murrine' technique. Each piece captures within the glass paste a cloud of colours that is impossible to repeat.",
    details_it: ['Tipo: Piatti in vetro', 'Produttore: Ercole Moretti', 'Anno: 2014', 'Tecnica: murrine di Murano', 'Pezzi unici'],
    details_en: ['Type: Glass plates', 'Manufacturer: Ercole Moretti', 'Year: 2014', 'Technique: Murano murrine', 'Unique pieces']
  },

  /* ── 2013 ──────────────────────────────────────────────── */
  'bigger-brothers': {
    tagline_it: "Specchi appesi a un perno.",
    tagline_en: "Mirrors hung on a peg.",
    description_it: "Bigger Brothers è una famiglia di specchi a parete sospesi a un perno in legno. La struttura minimale lascia respirare il riflesso, mentre il perno aggiunge un dettaglio caldo all'oggetto puro.",
    description_en: "Bigger Brothers is a family of wall mirrors hung from a wooden peg. The minimal structure lets the reflection breathe, while the peg adds a warm detail to the pure object.",
    details_it: ['Tipo: Specchi a parete', 'Produttore: Miniforms', 'Anno: 2013', 'Perno in legno'],
    details_en: ['Type: Wall mirrors', 'Manufacturer: Miniforms', 'Year: 2013', 'Wooden peg']
  },
  'gustave': {
    tagline_it: "Metallo e legno, una conversazione.",
    tagline_en: "Metal and wood, a conversation.",
    description_it: "Gustave è un tavolo dove gambe in metallo e piano in legno entrano in dialogo. La struttura industriale incornicia un piano caldo, in un'alternanza di materie che è la sua firma.",
    description_en: "Gustave is a table where metal legs and wooden top enter into dialogue. The industrial structure frames a warm surface, in an alternation of materials that is its signature.",
    details_it: ['Tipo: Tavolo', 'Produttore: Miniforms', 'Anno: 2013'],
    details_en: ['Type: Table', 'Manufacturer: Miniforms', 'Year: 2013']
  },
  'lintrigue-japonais': {
    tagline_it: "Maschere giapponesi, fili di seta.",
    tagline_en: "Japanese masks, silk threads.",
    description_it: "L'Intrigue Japonais è un tappeto in seta fatto a mano, in cui le figure del teatro giapponese tradizionale sono ridisegnate in un pattern complesso di intrecci che non si toccano mai. La narrazione si fa trama.",
    description_en: "L'Intrigue Japonais is a handmade silk rug in which traditional Japanese theatre figures are redrawn in a complex pattern of twists that never touch. Narrative becomes weave.",
    details_it: ['Tipo: Tappeto in seta', 'Produttore: Nodus', 'Anno: 2013', 'Lavorazione a mano', 'Pattern: figure del teatro giapponese'],
    details_en: ['Type: Silk rug', 'Manufacturer: Nodus', 'Year: 2013', 'Handmade', 'Pattern: Japanese theatre figures']
  },

  /* ── 2012 ──────────────────────────────────────────────── */
  'vitos': {
    tagline_it: "Lo sgabello a vite.",
    tagline_en: "The screw stool.",
    description_it: "Vitos è uno sgabello regolabile in altezza tramite un meccanismo a vite. Un dettaglio tecnico esposto che diventa cifra estetica, in equilibrio fra artigianato e meccanica.",
    description_en: "Vitos is a stool whose height is adjusted via a screw mechanism. A technical detail brought to the surface that becomes an aesthetic signature, balanced between craft and engineering.",
    details_it: ['Tipo: Sgabello regolabile', 'Produttore: Miniforms', 'Anno: 2012'],
    details_en: ['Type: Adjustable stool', 'Manufacturer: Miniforms', 'Year: 2012']
  },
  'gualtiero': {
    tagline_it: "Allungare lo sguardo, allungare il tavolo.",
    tagline_en: "Extend the view, extend the table.",
    description_it: "Gualtiero è un tavolo allungabile disegnato per espandere lo spazio della conversazione. Il meccanismo è nascosto, il gesto è discreto: ciò che resta in vista è la calma del piano.",
    description_en: "Gualtiero is an extendable table designed to expand the space of conversation. The mechanism is hidden, the gesture is discreet: what remains visible is the calm of the surface.",
    details_it: ['Tipo: Tavolo allungabile', 'Produttore: Miniforms', 'Anno: 2012'],
    details_en: ['Type: Extendable table', 'Manufacturer: Miniforms', 'Year: 2012']
  },
  'ouverture': {
    tagline_it: "Una sedia, un'apertura.",
    tagline_en: "A chair, an opening.",
    description_it: "Ouverture è una sedia in legno con sedile e schienale imbottiti. Lo schienale si apre in un gesto accogliente, suggerendo l'inizio di una conversazione.",
    description_en: "Ouverture is a wooden chair with upholstered seat and backrest. The backrest opens in a welcoming gesture, suggesting the start of a conversation.",
    details_it: ['Tipo: Sedia', 'Produttore: Miniforms', 'Anno: 2012'],
    details_en: ['Type: Chair', 'Manufacturer: Miniforms', 'Year: 2012']
  },
  'monks': {
    tagline_it: "Madie con un profilo che ricorda il Giappone.",
    tagline_en: "Sideboards with a Japanese profile.",
    description_it: "Monks è una famiglia di madie il cui profilo colorato di ante e cassetti evoca i paraventi delle case tradizionali giapponesi. Il colore diventa architettura.",
    description_en: "Monks is a family of sideboards whose coloured door and drawer profiles evoke the screens of traditional Japanese houses. Colour becomes architecture.",
    details_it: ['Tipo: Madia', 'Produttore: Valsecchi 1918', 'Anno: 2012', 'Profili colorati'],
    details_en: ['Type: Sideboard', 'Manufacturer: Valsecchi 1918', 'Year: 2012', 'Coloured profiles']
  },
  'kabuki': {
    tagline_it: "Il tavolo si apre, come un sipario.",
    tagline_en: "The table opens, like a curtain.",
    description_it: "Kabuki è un tavolo allungabile la cui meccanica resta nascosta sotto un piano puro. Il gesto di estendere diventa rito: come un sipario teatrale che si apre per accogliere ospiti in più.",
    description_en: "Kabuki is an extendable table whose mechanics remain hidden under a pure top. The act of extending becomes ritual: like a theatre curtain that opens to welcome more guests.",
    details_it: ['Tipo: Tavolo allungabile', 'Produttore: Miniforms', 'Anno: 2012'],
    details_en: ['Type: Extendable table', 'Manufacturer: Miniforms', 'Year: 2012']
  },
  'edith': {
    tagline_it: "Una sedia di legno, in tante voci.",
    tagline_en: "A wooden chair, in many voices.",
    description_it: "Edith è una sedia in legno disponibile in faggio o quercia, naturale o laccata. Le linee asciutte e le proporzioni misurate la rendono un compagno discreto di tavolo, ufficio o ristorante.",
    description_en: "Edith is a wooden chair available in beech or oak, natural or lacquered. Lean lines and measured proportions make it a discreet companion for table, office or restaurant.",
    details_it: ['Tipo: Sedia', 'Produttore: Miniforms', 'Anno: 2012', 'Faggio o quercia, naturale o laccata'],
    details_en: ['Type: Chair', 'Manufacturer: Miniforms', 'Year: 2012', 'Beech or oak, natural or lacquered']
  },
  'milk': {
    tagline_it: "Lo sgabello che ricorda la stalla.",
    tagline_en: "The stool that remembers the barn.",
    description_it: "Milk è uno sgabello dalla struttura tubolare in metallo con sedile in legno e tre gambe, ispirato ai tradizionali sgabelli da mungitura. Un piccolo omaggio alla forma elementare che la funzione ha già perfezionato.",
    description_en: "Milk is a tubular metal stool with a wooden seat and three legs, inspired by traditional milking stools. A small homage to the elementary form that function had already perfected.",
    details_it: ['Tipo: Sgabello', 'Produttore: Miniforms', 'Anno: 2012', 'Metallo tubolare, sedile in legno'],
    details_en: ['Type: Stool', 'Manufacturer: Miniforms', 'Year: 2012', 'Tubular metal, wooden seat']
  },
  'bardino': {
    tagline_it: "La scrivania che suona.",
    tagline_en: "The desk that plays.",
    description_it: "Bardino è una scrivania in legno laccato con impianto hi-fi integrato. La presenza tecnologica si fa scenografia silenziosa, nascosta in un volume che resta di per sé un mobile.",
    description_en: "Bardino is a lacquered wood desk with built-in hi-fi system. Technology becomes silent scenography, hidden within a volume that remains, in itself, a piece of furniture.",
    details_it: ['Tipo: Scrivania con hi-fi', 'Produttore: Miniforms', 'Anno: 2012', 'Legno laccato, hi-fi integrato'],
    details_en: ['Type: Desk with hi-fi', 'Manufacturer: Miniforms', 'Year: 2012', 'Lacquered wood, built-in hi-fi']
  },
  'caixa': {
    tagline_it: "Un mobile, un impianto audio.",
    tagline_en: "A cabinet, a sound system.",
    description_it: "Caixa è un cabinet in legno laccato con impianto hi-fi integrato. Il volume puro nasconde la tecnologia: la qualità del suono si manifesta solo all'accensione, restituendo lo stupore di un'orchestra invisibile.",
    description_en: "Caixa is a lacquered wood cabinet with built-in hi-fi system. The pure volume hides the technology: sound quality reveals itself only at switch-on, returning the wonder of an invisible orchestra.",
    details_it: ['Tipo: Cabinet con hi-fi', 'Produttore: Miniforms', 'Anno: 2012', 'Legno laccato, impianto integrato'],
    details_en: ['Type: Cabinet with hi-fi', 'Manufacturer: Miniforms', 'Year: 2012', 'Lacquered wood, integrated system']
  },
  'level': {
    tagline_it: "Una porta che pare un foglio.",
    tagline_en: "A door that looks like a sheet.",
    description_it: "Level è una porta a battente progettata per dare l'illusione di uno spessore di un solo centimetro appoggiato alla parete. Il dettaglio tecnico diventa effetto magico: la separazione fra ambienti si fa quasi grafica.",
    description_en: "Level is a swing door designed to give the illusion of a single-centimetre thickness laid against the wall. The technical detail becomes a magical effect: the separation between rooms turns almost graphic.",
    details_it: ['Tipo: Porta a battente', 'Produttore: Albed', 'Anno: 2012', 'Effetto spessore 1 cm'],
    details_en: ['Type: Swing door', 'Manufacturer: Albed', 'Year: 2012', '1 cm thickness effect']
  },
  'tago': {
    tagline_it: "Appendiabiti, faggio sincero.",
    tagline_en: "Coat hanger, honest beech.",
    description_it: "Tago è un appendiabiti freestanding in legno, disponibile in faggio o in versione laccata. Una struttura aperta e diritta, fatta per durare quanto la casa che la ospita.",
    description_en: "Tago is a freestanding wooden coat hanger, available in beech or in a lacquered version. An open, upright structure made to last as long as the home that hosts it.",
    details_it: ['Tipo: Appendiabiti freestanding', 'Produttore: Valsecchi 1918', 'Anno: 2012', 'Faggio o laccato'],
    details_en: ['Type: Freestanding coat hanger', 'Manufacturer: Valsecchi 1918', 'Year: 2012', 'Beech or lacquered']
  },
  'traco': {
    tagline_it: "Un divano per pomeriggi lunghi.",
    tagline_en: "A sofa for long afternoons.",
    description_it: "Traco è un divano rivestito in pelle o tessuto, costruito attorno a un'idea di comfort generoso e linee classiche. Le proporzioni morbide invitano alla sosta prolungata.",
    description_en: "Traco is a sofa upholstered in leather or fabric, built around an idea of generous comfort and classic lines. Soft proportions invite a prolonged pause.",
    details_it: ['Tipo: Divano', 'Produttore: D3CO', 'Anno: 2012', 'Rivestimento: Pelle o tessuto'],
    details_en: ['Type: Sofa', 'Manufacturer: D3CO', 'Year: 2012', 'Upholstery: Leather or fabric']
  },
  'torototela': {
    tagline_it: "La scrivania che canta.",
    tagline_en: "The desk that sings.",
    description_it: "Torototela è una micro-scrivania con speaker integrati, collegabile a qualsiasi smartphone, tablet o laptop. Un oggetto domestico minuto che diventa banco di lavoro e impianto musicale insieme.",
    description_en: "Torototela is a micro-desk with integrated speakers, connectable to any smartphone, tablet or laptop. A diminutive domestic object that becomes both workbench and music system at once.",
    details_it: ['Tipo: Scrivania compatta', 'Produttore: Miniforms', 'Anno: 2012', 'Speaker integrati'],
    details_en: ['Type: Compact desk', 'Manufacturer: Miniforms', 'Year: 2012', 'Built-in speakers']
  },

  /* ── 2011 ──────────────────────────────────────────────── */
  'avia': {
    tagline_it: "Faggio e laccatura.",
    tagline_en: "Beech and lacquer.",
    description_it: "Avia è una sedia in faggio con sedile e schienale laccati. Le proporzioni leggere e la doppia natura — naturale sotto, colorata sopra — la rendono adatta a ogni atmosfera.",
    description_en: "Avia is a beech chair with lacquered seat and backrest. Light proportions and a double nature — natural below, coloured above — make it suited to any atmosphere.",
    details_it: ['Tipo: Sedia', 'Produttore: Miniforms', 'Anno: 2011', 'Faggio, sedile e schienale laccati'],
    details_en: ['Type: Chair', 'Manufacturer: Miniforms', 'Year: 2011', 'Beech, lacquered seat and backrest']
  },
  'fil': {
    tagline_it: "Tavolini, sottili come un filo.",
    tagline_en: "Side tables, thin as a thread.",
    description_it: "Fil è una famiglia di tavolini dalla struttura essenziale: gambe in metallo dal disegno filiforme sostengono piani in vetro. Tre altezze diverse compongono un piccolo coro domestico.",
    description_en: "Fil is a family of side tables with an essential structure: thread-like metal legs support glass tops. Three different heights compose a small domestic chorus.",
    details_it: ['Tipo: Tavolini', 'Produttore: Miniforms', 'Anno: 2011', 'Struttura metallo, piano vetro'],
    details_en: ['Type: Side tables', 'Manufacturer: Miniforms', 'Year: 2011', 'Metal structure, glass top']
  },
  'mr-nest': {
    tagline_it: "Un disegno, quattro paesi, un tappeto.",
    tagline_en: "One drawing, four countries, one rug.",
    description_it: "Mr. Nest è un progetto in cui una stessa grafica è stata affidata a manifatture diverse in India, Nepal, Pakistan e Iran, che hanno realizzato un tappeto e grandi cuscini in seta e lana. Il risultato sono varianti della stessa forma, ciascuna intrecciata di tradizione locale.",
    description_en: "Mr. Nest is a project in which a single graphic was entrusted to different workshops in India, Nepal, Pakistan and Iran, which produced a rug and large cushions in silk and wool. The result is variants of the same form, each woven through local tradition.",
    details_it: ['Tipo: Tappeto e cuscini', 'Produttore: Nodus', 'Anno: 2011', 'Materiali: Seta e lana', 'Manifatture: India, Nepal, Pakistan, Iran'],
    details_en: ['Type: Rug and cushions', 'Manufacturer: Nodus', 'Year: 2011', 'Materials: Silk and wool', 'Workshops: India, Nepal, Pakistan, Iran']
  },
  'les-brothers': {
    tagline_it: "Specchi appesi a un piolo.",
    tagline_en: "Mirrors hung from a peg.",
    description_it: "Les Brothers è una famiglia di specchi a parete appesi a un piolo in legno. La struttura minimale aggiunge calore all'oggetto, trasformando il riflesso in un dettaglio domestico.",
    description_en: "Les Brothers is a family of wall mirrors hung from a wooden peg. The minimal structure adds warmth to the object, turning the reflection into a domestic detail.",
    details_it: ['Tipo: Specchi a parete', 'Produttore: Miniforms', 'Anno: 2011', 'Piolo in legno'],
    details_en: ['Type: Wall mirrors', 'Manufacturer: Miniforms', 'Year: 2011', 'Wooden peg']
  },
  'mede': {
    tagline_it: "Tavolini bassi, sguardo lungo.",
    tagline_en: "Low tables, long gaze.",
    description_it: "Mede è una collezione di tavolini bassi con struttura in metallo e piano in vetro. L'estrema sottigliezza del piano e la geometria delle gambe creano un equilibrio visivo sospeso fra industria e domesticità.",
    description_en: "Mede is a collection of low tables with metal structure and glass top. The extreme thinness of the top and the geometry of the legs create a visual balance suspended between industry and domesticity.",
    details_it: ['Tipo: Tavolini bassi', 'Produttore: Miniforms', 'Anno: 2011', 'Struttura metallo, piano vetro'],
    details_en: ['Type: Coffee tables', 'Manufacturer: Miniforms', 'Year: 2011', 'Metal structure, glass top']
  },
  'caio': {
    tagline_it: "Un appendiabiti dal nome breve.",
    tagline_en: "A coat hanger with a short name.",
    description_it: "Caio è un appendiabiti freestanding in metallo tubolare. Una struttura lineare, quasi grafica, che organizza l'ingresso o la stanza con un gesto leggero.",
    description_en: "Caio is a freestanding tubular metal coat hanger. A linear, almost graphic structure that organises the entrance or the room with a light gesture.",
    details_it: ['Tipo: Appendiabiti', 'Produttore: Miniforms', 'Anno: 2011', 'Metallo tubolare freestanding'],
    details_en: ['Type: Coat hanger', 'Manufacturer: Miniforms', 'Year: 2011', 'Freestanding tubular metal']
  },

  /* ── 2010 ──────────────────────────────────────────────── */
  'anacleto': {
    tagline_it: "Un appendiabiti come un disegno.",
    tagline_en: "A coat hanger like a drawing.",
    description_it: "Anacleto è un appendiabiti in metallo dalla silhouette grafica e immediata. Una struttura che non si nasconde, ma esibisce la propria geometria come arredo a sé.",
    description_en: "Anacleto is a metal coat hanger with a graphic, immediate silhouette. A structure that does not hide, but displays its own geometry as a piece of furniture in itself.",
    details_it: ['Tipo: Appendiabiti', 'Produttore: Miniforms', 'Anno: 2010', 'Metallo'],
    details_en: ['Type: Coat hanger', 'Manufacturer: Miniforms', 'Year: 2010', 'Metal']
  },
  'aleifo': {
    tagline_it: "Faggio sotto, colore sopra.",
    tagline_en: "Beech below, colour above.",
    description_it: "Aleifo è un tavolo con gambe in faggio e piano laccato. La doppia natura — naturale alla base, brillante in superficie — racconta due materie in un solo gesto.",
    description_en: "Aleifo is a table with beech legs and a lacquered top. The double nature — natural at the base, glossy on the surface — tells two materials in a single gesture.",
    details_it: ['Tipo: Tavolo', 'Produttore: Bes', 'Anno: 2010', 'Gambe in faggio, piano laccato'],
    details_en: ['Type: Table', 'Manufacturer: Bes', 'Year: 2010', 'Beech legs, lacquered top']
  },

  /* ── 2009 ──────────────────────────────────────────────── */
  'funny-west': {
    tagline_it: "Una vasca che cita il west.",
    tagline_en: "A bathtub citing the west.",
    description_it: "Funny West è una vasca freestanding in Cristalplant, disegnata per Antoniolupi. La forma ironica reinterpreta gli abbeveratoi dei film western trasformandoli in un oggetto di domesticità sofisticata.",
    description_en: "Funny West is a freestanding Cristalplant bathtub designed for Antoniolupi. The ironic shape reinterprets the watering troughs of Western films, turning them into an object of sophisticated domesticity.",
    details_it: ['Tipo: Vasca freestanding', 'Produttore: Antoniolupi', 'Anno: 2009', 'Materiale: Cristalplant'],
    details_en: ['Type: Freestanding bathtub', 'Manufacturer: Antoniolupi', 'Year: 2009', 'Material: Cristalplant']
  },
  'nami': {
    tagline_it: "La scrivania trasparente.",
    tagline_en: "The transparent desk.",
    description_it: "Nami è una scrivania prototipale dove la struttura in metallo sostiene un piano e una cassettiera composta da pannelli di vetro. La trasparenza diventa metodo: nulla è nascosto, tutto è esposto.",
    description_en: "Nami is a prototype desk where a metal structure supports a tabletop and a chest of drawers made of glass panels. Transparency becomes method: nothing is hidden, everything is exposed.",
    details_it: ['Tipo: Scrivania', 'Stato: Prototipo', 'Anno: 2009', 'Struttura in metallo, piano e cassetti in vetro'],
    details_en: ['Type: Desk', 'Status: Prototype', 'Year: 2009', 'Metal structure, glass top and drawers']
  }
};

/* ═══════════════════════════════════════════════════════════
   5. PROJECT_DATA — built from PROJECTS + IMAGE_URLS + _PROJECT_CONTENT
   prev/next wrap at the ends so navigation never dead-ends.
   ═══════════════════════════════════════════════════════════ */
var PROJECT_DATA = (function () {
  var out = {};
  var n = PROJECTS.length;
  PROJECTS.forEach(function (p, i) {
    var content = _PROJECT_CONTENT[p.id] || {};
    var cat     = CAT_LABELS[p.category] || { it: p.category, en: p.category };
    out[p.id] = {
      name:              p.title,
      brand:             p.brand,
      year:              String(p.year),
      category:          p.category,
      category_label_it: cat.it,
      category_label_en: cat.en,
      tagline_it:        content.tagline_it     || '',
      tagline_en:        content.tagline_en     || '',
      description_it:    content.description_it || '',
      description_en:    content.description_en || '',
      details_it:        content.details_it     || [],
      details_en:        content.details_en     || [],
      images:            IMAGE_URLS[p.id]       || [],
      prev:              PROJECTS[(i - 1 + n) % n].id,
      next:              PROJECTS[(i + 1) % n].id,
    };
  });
  return out;
})();
