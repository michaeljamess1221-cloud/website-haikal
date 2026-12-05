export type ProductCategory =
  | 'Lifestyle'
  | 'Retro & Klasik'
  | 'Running'
  | 'Skate & Kanvas';

export interface ShoeColorOption {
  name: string;
  hex: string;
  image: string;
}

export interface ShoeProduct {
  id: string;
  name: string;
  price: string;
  priceNumeric: number;
  category: string;
  categoryGroup: ProductCategory;
  image: string;
  shortDescription: string;
  material: string;
  sizes: number[];
  colors: ShoeColorOption[];
}

export const HERO_BANNER_IMAGE =
  '/src/assets/images/hero_sneaker_banner_1795518019570.jpg';

export const DEFAULT_CREATOR_PHOTO =
  '/src/assets/images/creator_profile_photo_1795518021154.jpg';

export function formatRupiah(amount: number): string {
  return `Rp${amount.toLocaleString('id-ID')}`;
}

export const PRODUCTS: ShoeProduct[] = [
  {
    id: 'nike-air-force-1',
    name: 'Nike Air Force 1',
    price: 'Rp1.299.000',
    priceNumeric: 1299000,
    category: 'Lifestyle · Low-Top',
    categoryGroup: 'Lifestyle',
    image: '/src/assets/images/product_nike_af1_1795518020172.jpg',
    shortDescription:
      'Siluet klasik dengan material kulit halus yang kokoh dan bantalan udara empuk untuk kenyamanan sepanjang hari.',
    material: 'Kulit Sintetis Premium & Sol Karet',
    sizes: [39, 40, 41, 42, 43, 44],
    colors: [
      {
        name: 'Putih (Triple White)',
        hex: '#f5f5f4',
        image: '/src/assets/images/product_nike_af1_1795518020172.jpg',
      },
      {
        name: 'Hitam (Triple Black)',
        hex: '#171717',
        image: '/src/assets/images/color_af1_black_1795741740117.jpg',
      },
    ],
  },
  {
    id: 'adidas-samba',
    name: 'Adidas Samba',
    price: 'Rp1.499.000',
    priceNumeric: 1499000,
    category: 'Retro & Klasik · Indoor',
    categoryGroup: 'Retro & Klasik',
    image: '/src/assets/images/product_adidas_samba_1795518020212.jpg',
    shortDescription:
      'Sneaker ikonik bergaya retro dengan kombinasi kulit lembut, aksen suede di ujung kaki, serta sol karet gum yang fleksibel.',
    material: 'Kulit Alami, Suede & Sol Karet Gum',
    sizes: [38, 39, 40, 41, 42, 43],
    colors: [
      {
        name: 'Putih / Hitam',
        hex: '#f5f5f4',
        image: '/src/assets/images/product_adidas_samba_1795518020212.jpg',
      },
      {
        name: 'Hitam / Putih',
        hex: '#171717',
        image: '/src/assets/images/color_samba_black_1795741740749.jpg',
      },
    ],
  },
  {
    id: 'converse-chuck-taylor',
    name: 'Converse Chuck Taylor',
    price: 'Rp899.000',
    priceNumeric: 899000,
    category: 'Skate & Kanvas · High-Top',
    categoryGroup: 'Skate & Kanvas',
    image: '/src/assets/images/product_converse_chuck_1795518020855.jpg',
    shortDescription:
      'Sepatu kanvas potongan tinggi yang tak lekang oleh waktu dengan ujung karet putih khas dan sol vulkanisir ringan.',
    material: 'Kanvas Tebal & Sol Karet Vulkanisir',
    sizes: [38, 39, 40, 41, 42, 43, 44],
    colors: [
      {
        name: 'Hitam Klasik',
        hex: '#171717',
        image: '/src/assets/images/product_converse_chuck_1795518020855.jpg',
      },
      {
        name: 'Putih Gading',
        hex: '#f5f5f4',
        image: '/src/assets/images/color_converse_white_1795741741662.jpg',
      },
      {
        name: 'Merah Marun',
        hex: '#7f1d1d',
        image: '/src/assets/images/color_converse_maroon_1795741743169.jpg',
      },
    ],
  },
  {
    id: 'nike-air-force-1-forest',
    name: 'Nike Air Force 1 Forest',
    price: 'Rp1.399.000',
    priceNumeric: 1399000,
    category: 'Lifestyle · Court Low',
    categoryGroup: 'Lifestyle',
    image: '/src/assets/images/product_nb_550_1795518439844.jpg',
    shortDescription:
      'Varian warna putih bersih dengan aksen hijau hutan pada logo dan outsole karet untuk tampilan kasual yang segar.',
    material: 'Kulit Halus & Outsole Karet Warna',
    sizes: [39, 40, 41, 42, 43, 44],
    colors: [
      {
        name: 'Putih / Hijau Hutan',
        hex: '#14532d',
        image: '/src/assets/images/product_nb_550_1795518439844.jpg',
      },
    ],
  },
  {
    id: 'vans-old-skool',
    name: 'Vans Old Skool',
    price: 'Rp999.000',
    priceNumeric: 999000,
    category: 'Skate & Kanvas · Low-Top',
    categoryGroup: 'Skate & Kanvas',
    image: '/src/assets/images/product_vans_oldskool_1795518438922.jpg',
    shortDescription:
      'Sepatu skate klasik berbahan kanvas dan suede dengan garis samping putih ikonik serta sol waffle berdaya cengkeram kuat.',
    material: 'Suede, Kanvas & Sol Karet Waffle',
    sizes: [38, 39, 40, 41, 42, 43],
    colors: [
      {
        name: 'Hitam / Putih',
        hex: '#171717',
        image: '/src/assets/images/product_vans_oldskool_1795518438922.jpg',
      },
      {
        name: 'Biru Navy',
        hex: '#1e3a8a',
        image: '/src/assets/images/color_vans_navy_1795741742238.jpg',
      },
    ],
  },
  {
    id: 'nike-dunk-low-panda',
    name: 'Nike Dunk Low',
    price: 'Rp1.549.000',
    priceNumeric: 1549000,
    category: 'Lifestyle · Two-Tone',
    categoryGroup: 'Lifestyle',
    image: '/src/assets/images/product_nike_dunk_1795518440106.jpg',
    shortDescription:
      'Desain dua warna yang serbaguna dengan potongan rendah yang nyaman dipadukan untuk berbagai gaya harian.',
    material: 'Kulit Berlapis & Sol Karet Cupsole',
    sizes: [38, 39, 40, 41, 42, 43, 44],
    colors: [
      {
        name: 'Hitam / Putih (Panda)',
        hex: '#171717',
        image: '/src/assets/images/product_nike_dunk_1795518440106.jpg',
      },
      {
        name: 'Abu-Abu Muda (Grey Fog)',
        hex: '#9ca3af',
        image: '/src/assets/images/color_dunk_grey_1795741743651.jpg',
      },
    ],
  },
  {
    id: 'puma-suede-classic',
    name: 'Puma Suede Classic',
    price: 'Rp1.149.000',
    priceNumeric: 1149000,
    category: 'Retro & Klasik · Suede',
    categoryGroup: 'Retro & Klasik',
    image: '/src/assets/images/product_puma_suede_1795518440869.jpg',
    shortDescription:
      'Sepatu berbahan suede bertekstur lembut dengan strip samping kulit putih yang elegan dan ringan dipakai.',
    material: 'Full Suede & Sol Karet Bertekstur',
    sizes: [39, 40, 41, 42, 43],
    colors: [
      {
        name: 'Hitam Suede',
        hex: '#171717',
        image: '/src/assets/images/product_puma_suede_1795518440869.jpg',
      },
      {
        name: 'Merah Klasik',
        hex: '#b91c1c',
        image: '/src/assets/images/color_puma_red_1795741743588.jpg',
      },
    ],
  },
  {
    id: 'adidas-stan-smith',
    name: 'Adidas Stan Smith',
    price: 'Rp1.349.000',
    priceNumeric: 1349000,
    category: 'Retro & Klasik · Court',
    categoryGroup: 'Retro & Klasik',
    image: '/src/assets/images/product_adidas_stansmith_1795518440158.jpg',
    shortDescription:
      'Sepatu tenis minimalis berwarna putih bersih dengan detail perforasi tiga titik dan aksen hijau klasik di bagian tumit.',
    material: 'Kulit Full-Grain & Lapisan Dalam Lembut',
    sizes: [38, 39, 40, 41, 42, 43, 44],
    colors: [
      {
        name: 'Putih / Hijau',
        hex: '#f5f5f4',
        image: '/src/assets/images/product_adidas_stansmith_1795518440158.jpg',
      },
    ],
  },
  {
    id: 'new-balance-990v6',
    name: 'New Balance 990v6',
    price: 'Rp2.499.000',
    priceNumeric: 2499000,
    category: 'Running · Heritage',
    categoryGroup: 'Running',
    image: '/src/assets/images/product_nb_990_1795518441692.jpg',
    shortDescription:
      'Sepatu lari warisan berwarna abu-abu dengan kombinasi suede premium, mesh sirkulasi udara, dan bantalan ENCAP yang stabil.',
    material: 'Pigskin Suede, Mesh & Midsole ENCAP',
    sizes: [40, 41, 42, 43, 44],
    colors: [
      {
        name: 'Abu-Abu Klasik',
        hex: '#737373',
        image: '/src/assets/images/product_nb_990_1795518441692.jpg',
      },
    ],
  },
  {
    id: 'reebok-club-c-85',
    name: 'Reebok Club C 85',
    price: 'Rp1.199.000',
    priceNumeric: 1199000,
    category: 'Retro & Klasik · Tennis',
    categoryGroup: 'Retro & Klasik',
    image: '/src/assets/images/product_reebok_clubc_1795518441295.jpg',
    shortDescription:
      'Siluet tenis vintage berwarna putih gading dengan bahan kulit lembut dan midsole EVA yang empuk untuk mobilitas harian.',
    material: 'Kulit Lembut & Midsole EVA Ringan',
    sizes: [38, 39, 40, 41, 42, 43],
    colors: [
      {
        name: 'Putih Kapur',
        hex: '#edece6',
        image: '/src/assets/images/product_reebok_clubc_1795518441295.jpg',
      },
    ],
  },
  {
    id: 'asics-gel-kayano-14',
    name: 'Asics Gel-Kayano 14',
    price: 'Rp2.199.000',
    priceNumeric: 2199000,
    category: 'Running · Technical',
    categoryGroup: 'Running',
    image: '/src/assets/images/product_asics_kayano_1795518442242.jpg',
    shortDescription:
      'Sepatu lari bernuansa retro-futuristik dengan panel silver metalik, mesh berpori tinggi, dan teknologi bantalan peredam benturan.',
    material: 'Open Mesh, Panel Metalik & Gel Cushion',
    sizes: [39, 40, 41, 42, 43, 44],
    colors: [
      {
        name: 'Silver / Putih',
        hex: '#d4d4d8',
        image: '/src/assets/images/product_asics_kayano_1795518442242.jpg',
      },
    ],
  },
  {
    id: 'salomon-xt-6-trail',
    name: 'Salomon XT-6 Trail',
    price: 'Rp2.699.000',
    priceNumeric: 2699000,
    category: 'Running · Trail Outdoor',
    categoryGroup: 'Running',
    image: '/src/assets/images/product_salomon_xt6_1795518444920.jpg',
    shortDescription:
      'Sepatu lintas alam serba hitam tangguh dengan sistem tali tarik cepat, pelindung lumpur, dan outsole bergerigi berdaya cengkeram tinggi.',
    material: 'Ripstop Mesh, TPU Film & Outsole Lug',
    sizes: [40, 41, 42, 43, 44],
    colors: [
      {
        name: 'Hitam / Charcoal',
        hex: '#18181b',
        image: '/src/assets/images/product_salomon_xt6_1795518444920.jpg',
      },
    ],
  },
  {
    id: 'nike-air-max-90',
    name: 'Nike Air Max 90',
    price: 'Rp1.899.000',
    priceNumeric: 1899000,
    category: 'Lifestyle · Air Cushion',
    categoryGroup: 'Lifestyle',
    image: '/src/assets/images/product_airmax_90_1795742452938.jpg',
    shortDescription:
      'Sneaker ikonik era 90-an dengan jendela bantalan udara di tumit, kombinasi mesh putih, abu-abu, dan aksen merah infrared yang mencolok.',
    material: 'Mesh, Kulit Sintetis & Unit Air Max',
    sizes: [39, 40, 41, 42, 43, 44],
    colors: [
      {
        name: 'Putih / Abu / Infrared',
        hex: '#ef4444',
        image: '/src/assets/images/product_airmax_90_1795742452938.jpg',
      },
    ],
  },
  {
    id: 'nike-air-max-97',
    name: 'Nike Air Max 97',
    price: 'Rp2.399.000',
    priceNumeric: 2399000,
    category: 'Running · Silver Bullet',
    categoryGroup: 'Running',
    image: '/src/assets/images/product_airmax_97_1795742453123.jpg',
    shortDescription:
      'Terinspirasi dari desain kereta cepat dengan garis bergelombang reflektif berwarna silver metalik dan bantalan udara penuh dari ujung ke tumit.',
    material: 'Mesh Reflektif, Kulit Sintetis & Full Air Unit',
    sizes: [39, 40, 41, 42, 43, 44],
    colors: [
      {
        name: 'Silver Bullet',
        hex: '#a1a1aa',
        image: '/src/assets/images/product_airmax_97_1795742453123.jpg',
      },
    ],
  },
  {
    id: 'nike-cortez-classic',
    name: 'Nike Cortez Classic',
    price: 'Rp1.249.000',
    priceNumeric: 1249000,
    category: 'Retro & Klasik · Heritage',
    categoryGroup: 'Retro & Klasik',
    image: '/src/assets/images/product_nike_cortez_1795742453673.jpg',
    shortDescription:
      'Sepatu lari klasik dengan kulit putih bersih, logo merah menyala, serta garis biru khas pada midsole busa bergerigi yang ringan.',
    material: 'Kulit Halus & Midsole Busa EVA',
    sizes: [38, 39, 40, 41, 42, 43],
    colors: [
      {
        name: 'Putih / Merah / Biru',
        hex: '#dc2626',
        image: '/src/assets/images/product_nike_cortez_1795742453673.jpg',
      },
    ],
  },
  {
    id: 'nike-blazer-mid-77',
    name: "Nike Blazer Mid '77",
    price: 'Rp1.499.000',
    priceNumeric: 1499000,
    category: 'Lifestyle · Vintage Mid',
    categoryGroup: 'Lifestyle',
    image: '/src/assets/images/product_nike_blazer_1795742454293.jpg',
    shortDescription:
      'Sepatu basket bergaya vintage potongan mid-top dengan kulit putih, aksen suede di bagian depan, dan sol karet krem klasik.',
    material: 'Kulit Alami, Suede & Sol Vulkanisir',
    sizes: [39, 40, 41, 42, 43, 44],
    colors: [
      {
        name: 'Putih / Hitam',
        hex: '#f5f5f4',
        image: '/src/assets/images/product_nike_blazer_1795742454293.jpg',
      },
    ],
  },
  {
    id: 'adidas-gazelle',
    name: 'Adidas Gazelle',
    price: 'Rp1.599.000',
    priceNumeric: 1599000,
    category: 'Retro & Klasik · Suede',
    categoryGroup: 'Retro & Klasik',
    image: '/src/assets/images/product_adidas_gazelle_1795742454776.jpg',
    shortDescription:
      'Siluet teras klasik berbahan suede biru royal yang lembut dipadukan tiga garis putih kontras dan sol karet gum yang nyaman.',
    material: 'Suede Premium & Sol Karet Gum',
    sizes: [38, 39, 40, 41, 42, 43],
    colors: [
      {
        name: 'Biru Royal / Gum',
        hex: '#1d4ed8',
        image: '/src/assets/images/product_adidas_gazelle_1795742454776.jpg',
      },
    ],
  },
  {
    id: 'adidas-handball-spezial',
    name: 'Adidas Handball Spezial',
    price: 'Rp1.699.000',
    priceNumeric: 1699000,
    category: 'Retro & Klasik · Terrace',
    categoryGroup: 'Retro & Klasik',
    image: '/src/assets/images/product_adidas_spezial_1795742455374.jpg',
    shortDescription:
      'Sepatu indoor retro berwarna biru langit lembut dengan aksen tiga garis biru tua dan outsole gum gelap berdaya cengkeram mantap.',
    material: 'Suede Lembut & Outsole Gum Gelap',
    sizes: [38, 39, 40, 41, 42, 43],
    colors: [
      {
        name: 'Biru Langit / Navy',
        hex: '#60a5fa',
        image: '/src/assets/images/product_adidas_spezial_1795742455374.jpg',
      },
    ],
  },
  {
    id: 'adidas-campus-00s',
    name: 'Adidas Campus 00s',
    price: 'Rp1.699.000',
    priceNumeric: 1699000,
    category: 'Skate & Kanvas · Chunky',
    categoryGroup: 'Skate & Kanvas',
    image: '/src/assets/images/product_adidas_campus_1795742456071.jpg',
    shortDescription:
      'Terinspirasi gaya skate awal tahun 2000-an dengan proporsi tebal, lidah sepatu empuk, tali lebar putih, dan suede abu-abu gelap.',
    material: 'Suede Tebal & Sol Karet Cupsole',
    sizes: [38, 39, 40, 41, 42, 43, 44],
    colors: [
      {
        name: 'Abu-Abu Charcoal',
        hex: '#3f3f46',
        image: '/src/assets/images/product_adidas_campus_1795742456071.jpg',
      },
    ],
  },
  {
    id: 'adidas-superstar',
    name: 'Adidas Superstar',
    price: 'Rp1.499.000',
    priceNumeric: 1499000,
    category: 'Lifestyle · Shell Toe',
    categoryGroup: 'Lifestyle',
    image: '/src/assets/images/product_adidas_superstar_1795742455931.jpg',
    shortDescription:
      'Sepatu legendaris dengan ujung karet bermotif kerang (shell-toe) yang kokoh, kulit putih bersih, dan tiga garis hitam bergerigi.',
    material: 'Kulit Full-Grain & Shell-Toe Karet',
    sizes: [38, 39, 40, 41, 42, 43, 44],
    colors: [
      {
        name: 'Putih / Hitam',
        hex: '#f5f5f4',
        image: '/src/assets/images/product_adidas_superstar_1795742455931.jpg',
      },
    ],
  },
  {
    id: 'adidas-ultraboost-light',
    name: 'Adidas Ultraboost Light',
    price: 'Rp2.799.000',
    priceNumeric: 2799000,
    category: 'Running · Performance',
    categoryGroup: 'Running',
    image: '/src/assets/images/product_adidas_ultraboost_1795742456782.jpg',
    shortDescription:
      'Sepatu lari berteknologi rajut Primeknit adaptif dengan pengembalian energi responsif untuk lari jarak jauh maupun latihan harian.',
    material: 'Primeknit+ Upper & Midsole Boost',
    sizes: [39, 40, 41, 42, 43, 44],
    colors: [
      {
        name: 'Putih / Hitam Knit',
        hex: '#e5e5e5',
        image: '/src/assets/images/product_adidas_ultraboost_1795742456782.jpg',
      },
    ],
  },
  {
    id: 'new-balance-530',
    name: 'New Balance 530',
    price: 'Rp1.599.000',
    priceNumeric: 1599000,
    category: 'Running · Retro Mesh',
    categoryGroup: 'Running',
    image: '/src/assets/images/product_nb_530_1795742457241.jpg',
    shortDescription:
      'Sneaker bergaya lari klasik tahun 2000-an dengan kombinasi mesh putih berpori, panel silver metalik, dan bantalan ABZORB yang empuk.',
    material: 'Open Mesh, Kulit Sintetis & ABZORB',
    sizes: [38, 39, 40, 41, 42, 43, 44],
    colors: [
      {
        name: 'Putih / Silver / Navy',
        hex: '#e4e4e7',
        image: '/src/assets/images/product_nb_530_1795742457241.jpg',
      },
    ],
  },
  {
    id: 'new-balance-327',
    name: 'New Balance 327',
    price: 'Rp1.599.000',
    priceNumeric: 1599000,
    category: 'Retro & Klasik · Sculpted',
    categoryGroup: 'Retro & Klasik',
    image: '/src/assets/images/product_nb_327_1795742457355.jpg',
    shortDescription:
      'Menggabungkan inspirasi lari era 70-an dengan sentuhan modern, menampilkan logo N besar dan sol karet bertatah yang melingkar ke tumit.',
    material: 'Nilon Ringan, Suede & Outsole Trail Gum',
    sizes: [38, 39, 40, 41, 42, 43],
    colors: [
      {
        name: 'Krem / Biru Navy',
        hex: '#1e3a8a',
        image: '/src/assets/images/product_nb_327_1795742457355.jpg',
      },
    ],
  },
  {
    id: 'new-balance-2002r',
    name: 'New Balance 2002R',
    price: 'Rp2.299.000',
    priceNumeric: 2299000,
    category: 'Running · Lifestyle Tech',
    categoryGroup: 'Running',
    image: '/src/assets/images/product_nb_2002r_1795742458425.jpg',
    shortDescription:
      'Sneaker lari premium berwarna abu-abu mendung dengan detail suede halus, mesh gelap, dan sistem peredam kejut N-ergy di bagian tumit.',
    material: 'Suede Premium, Mesh & Sol N-ergy',
    sizes: [39, 40, 41, 42, 43, 44],
    colors: [
      {
        name: 'Rain Cloud Grey',
        hex: '#52525b',
        image: '/src/assets/images/product_nb_2002r_1795742458425.jpg',
      },
    ],
  },
  {
    id: 'vans-sk8-hi',
    name: 'Vans Sk8-Hi',
    price: 'Rp1.149.000',
    priceNumeric: 1149000,
    category: 'Skate & Kanvas · High-Top',
    categoryGroup: 'Skate & Kanvas',
    image: '/src/assets/images/product_vans_sk8hi_1795742543495.jpg',
    shortDescription:
      'Sepatu skate potongan tinggi dengan kerah pergelangan kaki empuk, kanvas dan suede hitam tahan lama, serta garis samping putih.',
    material: 'Kanvas, Suede & Sol Waffle Karet',
    sizes: [38, 39, 40, 41, 42, 43, 44],
    colors: [
      {
        name: 'Hitam / Putih',
        hex: '#171717',
        image: '/src/assets/images/product_vans_sk8hi_1795742543495.jpg',
      },
    ],
  },
  {
    id: 'vans-authentic',
    name: 'Vans Authentic',
    price: 'Rp849.000',
    priceNumeric: 849000,
    category: 'Skate & Kanvas · Low-Top',
    categoryGroup: 'Skate & Kanvas',
    image: '/src/assets/images/product_vans_authentic_1795742458342.jpg',
    shortDescription:
      'Model paling simpel dan klasik dengan bahan kanvas biru navy yang kokoh, lubang tali logam, serta sol karet putih vulkanisir.',
    material: 'Kanvas Tebal & Sol Karet Waffle',
    sizes: [38, 39, 40, 41, 42, 43],
    colors: [
      {
        name: 'Biru Navy',
        hex: '#1e3a8a',
        image: '/src/assets/images/product_vans_authentic_1795742458342.jpg',
      },
    ],
  },
  {
    id: 'converse-run-star-hike',
    name: 'Converse Run Star Hike',
    price: 'Rp1.399.000',
    priceNumeric: 1399000,
    category: 'Lifestyle · Platform',
    categoryGroup: 'Lifestyle',
    image: '/src/assets/images/product_converse_runstar_1795742542573.jpg',
    shortDescription:
      'Evolusi modern dari sepatu kanvas tinggi dengan sol platform tebal dan outsole bergerigi dua warna yang berani dan nyaman dipakai.',
    material: 'Kanvas Organik, Sol EVA & Karet Bergerigi',
    sizes: [37, 38, 39, 40, 41, 42],
    colors: [
      {
        name: 'Hitam / Putih / Gum',
        hex: '#171717',
        image: '/src/assets/images/product_converse_runstar_1795742542573.jpg',
      },
    ],
  },
  {
    id: 'puma-palermo',
    name: 'Puma Palermo',
    price: 'Rp1.399.000',
    priceNumeric: 1399000,
    category: 'Retro & Klasik · Terrace',
    categoryGroup: 'Retro & Klasik',
    image: '/src/assets/images/product_puma_palermo_1795742542809.jpg',
    shortDescription:
      'Sepatu bergaya teras Eropa berwarna pink pastel berbahan suede lembut dengan strip putih bersih, detail emas, dan sol karet gum.',
    material: 'Suede Lembut & Sol Karet Gum',
    sizes: [37, 38, 39, 40, 41, 42],
    colors: [
      {
        name: 'Pastel Pink / Putih',
        hex: '#f472b6',
        image: '/src/assets/images/product_puma_palermo_1795742542809.jpg',
      },
    ],
  },
  {
    id: 'puma-rs-x',
    name: 'Puma RS-X',
    price: 'Rp1.799.000',
    priceNumeric: 1799000,
    category: 'Running · Chunky Tech',
    categoryGroup: 'Running',
    image: '/src/assets/images/product_puma_rsx_1795742525993.jpg',
    shortDescription:
      'Desain futuristik bervolume tebal dengan perpaduan warna putih, abu-abu, dan biru kobalt serta bantalan empuk untuk gaya streetwear aktif.',
    material: 'Mesh Berlapis, Kulit Sintetis & RS Foam',
    sizes: [39, 40, 41, 42, 43, 44],
    colors: [
      {
        name: 'Putih / Abu / Biru Kobalt',
        hex: '#2563eb',
        image: '/src/assets/images/product_puma_rsx_1795742525993.jpg',
      },
    ],
  },
  {
    id: 'onitsuka-tiger-mexico-66',
    name: 'Onitsuka Tiger Mexico 66',
    price: 'Rp2.199.000',
    priceNumeric: 2199000,
    category: 'Retro & Klasik · Slim',
    categoryGroup: 'Retro & Klasik',
    image: '/src/assets/images/product_onitsuka_mexico66_1795742543324.jpg',
    shortDescription:
      'Sepatu warisan berprofil ramping dari bahan kulit krem lembut dengan garis silang biru navy dan merah klasik yang ringan dan fleksibel.',
    material: 'Kulit Alami Lembut & Sol Karet Tipis',
    sizes: [38, 39, 40, 41, 42, 43, 44],
    colors: [
      {
        name: 'Krem / Navy / Merah',
        hex: '#fef3c7',
        image: '/src/assets/images/product_onitsuka_mexico66_1795742543324.jpg',
      },
    ],
  },
  {
    id: 'hoka-clifton-9',
    name: 'Hoka Clifton 9',
    price: 'Rp2.499.000',
    priceNumeric: 2499000,
    category: 'Running · Max Cushion',
    categoryGroup: 'Running',
    image: '/src/assets/images/product_hoka_clifton_1795742544213.jpg',
    shortDescription:
      'Sepatu lari jalan raya dengan bantalan busa ekstra tebal namun sangat ringan, menjaga kenyamanan kaki untuk lari maupun jalan santai.',
    material: 'Engineered Knit & CMEVA Foam',
    sizes: [39, 40, 41, 42, 43, 44],
    colors: [
      {
        name: 'Putih / Biru Slate',
        hex: '#64748b',
        image: '/src/assets/images/product_hoka_clifton_1795742544213.jpg',
      },
    ],
  },
  {
    id: 'on-cloudmonster',
    name: 'On Cloudmonster',
    price: 'Rp2.699.000',
    priceNumeric: 2699000,
    category: 'Running · CloudTec',
    categoryGroup: 'Running',
    image: '/src/assets/images/product_on_cloudmonster_1795742525224.jpg',
    shortDescription:
      'Sepatu lari berperforma tinggi dengan rongga bantalan CloudTec berukuran besar yang memberikan pantulan lembut di setiap langkah.',
    material: 'Recycled Mesh & Helion Superfoam',
    sizes: [39, 40, 41, 42, 43, 44],
    colors: [
      {
        name: 'Putih / Hitam',
        hex: '#f5f5f4',
        image: '/src/assets/images/product_on_cloudmonster_1795742525224.jpg',
      },
    ],
  },
];
