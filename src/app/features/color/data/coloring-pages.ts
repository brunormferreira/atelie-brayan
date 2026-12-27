export type ColoringCategoryId =
  'classicos' | 'veiculos' | 'herois' | 'dinossauros' | 'fundo-do-mar';

export interface ColoringCategory {
  readonly id: ColoringCategoryId;
  readonly name: string;
  readonly emoji: string;
  readonly tagline: string;
  /** Accent used by the group switcher. */
  readonly accent: string;
}

export interface ColoringPage {
  readonly id: string;
  readonly name: string;
  readonly emoji: string;
  readonly category: ColoringCategoryId;
  /** Card color in the page picker. */
  readonly accent: string;
  readonly description: string;
  readonly regionCount: number;
  readonly regionIds: readonly string[];
  readonly svg: string;
}

interface PageSeed {
  readonly id: string;
  readonly name: string;
  readonly emoji: string;
  readonly category: ColoringCategoryId;
  readonly accent: string;
  readonly description: string;
  readonly svg: string;
}

/** Groups shown in the coloring book picker. Order here is the display order. */
export const COLORING_CATEGORIES: readonly ColoringCategory[] = [
  {
    id: 'classicos',
    name: 'Clássicos',
    emoji: '🌈',
    tagline: 'Os primeiros favoritos',
    accent: '#ffd166',
  },
  {
    id: 'veiculos',
    name: 'Veículos',
    emoji: '🚜',
    tagline: 'Motores em ação',
    accent: '#63a4ff',
  },
  {
    id: 'herois',
    name: 'Super-heróis',
    emoji: '🦸',
    tagline: 'Poderes de colorir',
    accent: '#ff7b7b',
  },
  {
    id: 'dinossauros',
    name: 'Dinossauros',
    emoji: '🦖',
    tagline: 'Rugidos e descobertas',
    accent: '#8fd68d',
  },
  {
    id: 'fundo-do-mar',
    name: 'Fundo do mar',
    emoji: '🌊',
    tagline: 'Bolhas e aventuras',
    accent: '#63c7ff',
  },
];

/**
 * Hand-authored SVG line art.
 *
 * Conventions:
 * - every fillable shape has `data-region="unique-id"` and starts white;
 * - outlines use presentation attributes (not CSS) so PNG export just works;
 * - decorative bits are wrapped in a `pointer-events="none"` group.
 */
const PAGE_SEEDS: readonly PageSeed[] = [
  {
    id: 'peixe',
    name: 'Peixinho',
    emoji: '🐟',
    category: 'classicos',
    accent: '#8fd8ff',
    description: 'Um peixinho curioso nadando entre bolhas.',
    svg: `
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400">
        <rect data-region="fundo" x="0" y="0" width="400" height="400" fill="#ffffff" stroke="none"/>
        <g pointer-events="none" opacity=".7">
          <circle cx="332" cy="66" r="5" fill="#ffe7a3"/>
          <circle cx="360" cy="120" r="4" fill="#ffd1dc"/>
          <circle cx="54" cy="74" r="4" fill="#c7f0e3"/>
          <path d="M26 392c10-34-14-52 2-84 12-24-2-42 8-62" fill="none" stroke="#a8e6cf" stroke-width="10" stroke-linecap="round"/>
          <path d="M374 390c-8-28 12-44 0-70-10-22 4-38-4-58" fill="none" stroke="#a8e6cf" stroke-width="9" stroke-linecap="round"/>
        </g>
        <g fill="none" stroke="#33304d" stroke-width="5" stroke-linecap="round" stroke-linejoin="round">
          <circle data-region="bolha-1" cx="304" cy="132" r="22" fill="#ffffff"/>
          <circle data-region="bolha-2" cx="338" cy="88" r="13" fill="#ffffff"/>
          <circle cx="281" cy="72" r="7" fill="#ffffff" pointer-events="none"/>
          <path data-region="cauda" d="M112 211C82 178 62 172 42 184c19 20 28 27 28 27s-9 9-28 29c20 12 40 6 70-27Z" fill="#ffffff"/>
          <path data-region="barbatana-cima" d="M170 148c10-31 38-45 65-28-8 16-24 27-46 34Z" fill="#ffffff"/>
          <path data-region="barbatana-baixo" d="M182 271c12 28 39 38 63 22-9-15-24-26-44-32Z" fill="#ffffff"/>
          <ellipse data-region="corpo" cx="210" cy="211" rx="108" ry="70" fill="#ffffff"/>
          <path data-region="barbatana-lado" d="M199 205c16 15 33 22 51 20-3 17-24 27-46 18Z" fill="#ffffff"/>
          <circle cx="250" cy="190" r="15" fill="#ffffff"/>
          <circle cx="252" cy="191" r="6.5" fill="#33304d" stroke="none"/>
          <circle cx="249" cy="188" r="2.4" fill="#ffffff" stroke="none"/>
          <path d="M276 214c7 9 17 10 25 4"/>
          <g stroke-width="3.5" opacity=".45">
            <path d="M142 190c13 11 13 29 0 40"/>
            <path d="M164 182c14 15 14 40 0 56"/>
            <path d="M186 178c13 18 13 48 0 66"/>
          </g>
          <circle cx="232" cy="232" r="10" fill="#ffb3c1" stroke="none" opacity=".8"/>
        </g>
      </svg>
    `,
  },
  {
    id: 'foguete',
    name: 'Foguete',
    emoji: '🚀',
    category: 'classicos',
    accent: '#a9c7ff',
    description: 'Um foguete pronto para decolar entre estrelas.',
    svg: `
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400">
        <rect data-region="fundo" x="0" y="0" width="400" height="400" fill="#ffffff" stroke="none"/>
        <g pointer-events="none" opacity=".75">
          <circle cx="62" cy="72" r="4" fill="#ffe7a3"/>
          <circle cx="330" cy="148" r="4" fill="#ffd1dc"/>
          <circle cx="300" cy="58" r="3" fill="#c7f0e3"/>
          <circle cx="88" cy="270" r="3" fill="#d8ccff"/>
        </g>
        <g fill="none" stroke="#33304d" stroke-width="5" stroke-linecap="round" stroke-linejoin="round">
          <g data-region="estrela-1" fill="#ffffff">
            <path d="M322 286l7 15 16 2-12 11 3 16-14-8-14 8 3-16-12-11 16-2Z"/>
          </g>
          <g data-region="estrela-2" fill="#ffffff">
            <path d="M74 118l5 11 12 1-9 8 2 12-10-6-10 6 2-12-9-8 12-1Z"/>
          </g>
          <g pointer-events="none">
            <path d="M46 210l4 9 10 1-8 7 2 10-8-5-8 5 2-10-8-7 10-1Z" fill="#fff3c4" stroke="#33304d" stroke-width="4"/>
            <path d="M340 210l4 9 10 1-8 7 2 10-8-5-8 5 2-10-8-7 10-1Z" fill="#e6dcff" stroke="#33304d" stroke-width="4"/>
          </g>
          <path data-region="chama" d="M174 296c4 38 16 58 26 76 10-18 22-38 26-76Z" fill="#ffffff"/>
          <path d="M187 302c3 25 8 40 13 49 5-9 10-24 13-49Z" fill="#ffe08a" stroke="none" pointer-events="none"/>
          <path data-region="aleta-esq" d="M155 204c-28 14-42 45-38 78 17-14 29-31 38-51Z" fill="#ffffff"/>
          <path data-region="aleta-dir" d="M245 204c28 14 42 45 38 78-17-14-29-31-38-51Z" fill="#ffffff"/>
          <path data-region="corpo" d="M200 48c42 34 59 88 49 172H151C141 136 158 82 200 48Z" fill="#ffffff"/>
          <path data-region="faixa" d="M156 210h88v30h-88Z" fill="#ffffff"/>
          <circle data-region="janela" cx="200" cy="148" r="34" fill="#ffffff"/>
          <circle cx="200" cy="148" r="34" fill="none"/>
          <circle cx="200" cy="148" r="24" fill="none" stroke-width="3.5" opacity=".45"/>
          <path d="M186 136c4-5 10-8 17-8" opacity=".5" stroke-width="3.5"/>
          <path d="M184 286h32" stroke-width="3.5" opacity=".5"/>
          <circle cx="168" cy="256" r="3.5" fill="#33304d" stroke="none" opacity=".45"/>
          <circle cx="232" cy="256" r="3.5" fill="#33304d" stroke="none" opacity=".45"/>
        </g>
      </svg>
    `,
  },
  {
    id: 'flor',
    name: 'Flor',
    emoji: '🌸',
    category: 'classicos',
    accent: '#ffc8dd',
    description: 'Uma flor sorridente tomando sol.',
    svg: `
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400">
        <rect data-region="fundo" x="0" y="0" width="400" height="400" fill="#ffffff" stroke="none"/>
        <g pointer-events="none">
          <path d="M0 360c38-18 70-18 110 0s78 18 128 0 86-18 162 0v40H0Z" fill="#e9f9e3"/>
          <circle cx="48" cy="338" r="5" fill="#ffd1dc"/>
          <circle cx="352" cy="350" r="4" fill="#ffe7a3"/>
          <circle cx="330" cy="324" r="3" fill="#ffd1dc"/>
        </g>
        <g fill="none" stroke="#33304d" stroke-width="5" stroke-linecap="round" stroke-linejoin="round">
          <circle data-region="sol" cx="332" cy="66" r="34" fill="#ffffff"/>
          <g pointer-events="none" stroke-width="4">
            <path d="M332 16v-8M332 124v-8M282 66h-8M390 66h-8M296 30l-6-6M374 108l-6-6M368 30l6-6M290 108l6-6"/>
          </g>
          <g pointer-events="none" opacity=".8">
            <path d="M72 88c4-16 22-20 30-8 10-12 29-6 29 9 0 12-9 18-22 18H84c-10 0-16-8-12-19Z" fill="#eef6ff" stroke-width="4"/>
          </g>
          <rect data-region="caule" x="190" y="232" width="20" height="160" rx="10" fill="#ffffff"/>
          <path data-region="folha-esq" d="M186 300c-38 2-62-18-66-52 34-4 58 12 66 52Z" fill="#ffffff"/>
          <path data-region="folha-dir" d="M214 330c38-2 60-22 64-56-34-4-58 12-64 56Z" fill="#ffffff"/>
          <ellipse data-region="petala-1" cx="200" cy="112" rx="35" ry="52" fill="#ffffff"/>
          <ellipse data-region="petala-2" cx="200" cy="112" rx="35" ry="52" fill="#ffffff" transform="rotate(60 200 190)"/>
          <ellipse data-region="petala-3" cx="200" cy="112" rx="35" ry="52" fill="#ffffff" transform="rotate(120 200 190)"/>
          <ellipse data-region="petala-4" cx="200" cy="112" rx="35" ry="52" fill="#ffffff" transform="rotate(180 200 190)"/>
          <ellipse data-region="petala-5" cx="200" cy="112" rx="35" ry="52" fill="#ffffff" transform="rotate(240 200 190)"/>
          <ellipse data-region="petala-6" cx="200" cy="112" rx="35" ry="52" fill="#ffffff" transform="rotate(300 200 190)"/>
          <circle data-region="miolo" cx="200" cy="190" r="46" fill="#ffffff"/>
          <g pointer-events="none">
            <circle cx="185" cy="181" r="4.5" fill="#33304d" stroke="none"/>
            <circle cx="215" cy="181" r="4.5" fill="#33304d" stroke="none"/>
            <path d="M187 200c4 6 9 9 13 9s9-3 13-9"/>
            <circle cx="174" cy="199" r="7" fill="#ffb3c1" stroke="none" opacity=".8"/>
            <circle cx="226" cy="199" r="7" fill="#ffb3c1" stroke="none" opacity=".8"/>
          </g>
        </g>
      </svg>
    `,
  },
  {
    id: 'borboleta',
    name: 'Borboleta',
    emoji: '🦋',
    category: 'classicos',
    accent: '#c9b6ff',
    description: 'Uma borboleta de asas grandes e alegres.',
    svg: `
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400">
        <rect data-region="fundo" x="0" y="0" width="400" height="400" fill="#ffffff" stroke="none"/>
        <g pointer-events="none">
          <circle cx="48" cy="62" r="5" fill="#ffe7a3"/>
          <circle cx="352" cy="80" r="4" fill="#ffd1dc"/>
          <circle cx="326" cy="42" r="3" fill="#c7f0e3"/>
          <path d="M0 372c40-14 74-14 116 0s84 14 132 0 88-14 152 0v28H0Z" fill="#e9f9e3"/>
          <circle cx="62" cy="352" r="4" fill="#ffd1dc"/>
          <circle cx="338" cy="356" r="4" fill="#ffe7a3"/>
        </g>
        <g fill="none" stroke="#33304d" stroke-width="5" stroke-linecap="round" stroke-linejoin="round">
          <path data-region="asa-cima-esq" d="M195 202C166 120 86 80 56 125c-25 40 10 90 65 107 30 9 55 8 74 3Z" fill="#ffffff"/>
          <path data-region="asa-cima-dir" d="M205 202c29-82 109-122 139-77 25 40-10 90-65 107-30 9-55 8-74 3Z" fill="#ffffff"/>
          <path data-region="asa-baixo-esq" d="M193 240c-33 10-88 40-81 85 6 40 53 25 74-10 12-23 14-53 7-75Z" fill="#ffffff"/>
          <path data-region="asa-baixo-dir" d="M207 240c33 10 88 40 81 85-6 40-53 25-74-10-12-23-14-53-7-75Z" fill="#ffffff"/>
          <ellipse data-region="corpo" cx="200" cy="248" rx="17" ry="78" fill="#ffffff"/>
          <circle data-region="cabeca" cx="200" cy="158" r="21" fill="#ffffff"/>
          <path d="M188 142c-12-14-24-20-34-22"/>
          <path d="M212 142c12-14 24-20 34-22"/>
          <circle cx="153" cy="119" r="5" fill="#33304d" stroke="none"/>
          <circle cx="247" cy="119" r="5" fill="#33304d" stroke="none"/>
          <g pointer-events="none" opacity=".7">
            <circle cx="118" cy="160" r="13" fill="#ffffff"/>
            <circle cx="98" cy="205" r="8" fill="#ffffff"/>
            <circle cx="296" cy="150" r="10" fill="#ffffff"/>
            <circle cx="318" cy="191" r="6" fill="#ffffff"/>
            <circle cx="146" cy="300" r="12" fill="#ffffff"/>
            <circle cx="266" cy="300" r="9" fill="#ffffff"/>
          </g>
          <g pointer-events="none">
            <circle cx="192" cy="154" r="3.5" fill="#33304d" stroke="none"/>
            <circle cx="208" cy="154" r="3.5" fill="#33304d" stroke="none"/>
            <path d="M194 166c2 3 4 4 6 4s4-1 6-4"/>
          </g>
          <g pointer-events="none" stroke-width="3.5" opacity=".55">
            <path d="M200 210v56M200 286v20"/>
            <path d="M193 232h14M193 252h14M193 272h14"/>
          </g>
        </g>
      </svg>
    `,
  },
  {
    id: 'carro',
    name: 'Carro',
    emoji: '🚗',
    category: 'veiculos',
    accent: '#ffd166',
    description: 'Um carrinho simpático passeando ao sol.',
    svg: `
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400">
        <rect data-region="fundo" x="0" y="0" width="400" height="400" fill="#ffffff" stroke="none"/>
        <g pointer-events="none" opacity=".7">
          <path d="M36 96c4-15 21-19 28-8 10-11 27-5 27 9 0 11-8 17-21 17H47c-9 0-15-8-11-18Z" fill="#eef6ff" stroke="#33304d" stroke-width="4" stroke-linecap="round"/>
          <circle cx="62" cy="42" r="4" fill="#ffe7a3"/>
          <circle cx="300" cy="52" r="4" fill="#ffd1dc"/>
        </g>
        <g fill="none" stroke="#33304d" stroke-width="5" stroke-linecap="round" stroke-linejoin="round">
          <circle data-region="sol" cx="336" cy="72" r="32" fill="#ffffff"/>
          <g pointer-events="none" stroke-width="4">
            <path d="M336 26v-8M336 126v-8M290 72h-8M390 72h-8M303 39l-6-6M375 111l-6-6M369 39l6-6M297 111l6-6"/>
          </g>
          <g pointer-events="none">
            <rect x="0" y="312" width="400" height="88" fill="#fff5df" stroke="none"/>
            <path d="M0 312h400" stroke="#33304d" stroke-width="5"/>
            <path d="M40 356h34M116 356h34M192 356h34M268 356h34M344 356h34" stroke="#33304d" stroke-width="4" opacity=".35"/>
          </g>
          <circle data-region="roda-esq" cx="124" cy="292" r="46" fill="#ffffff"/>
          <circle data-region="aro-esq" cx="124" cy="292" r="22" fill="#ffffff"/>
          <circle data-region="roda-dir" cx="286" cy="292" r="46" fill="#ffffff"/>
          <circle data-region="aro-dir" cx="286" cy="292" r="22" fill="#ffffff"/>
          <path data-region="carroceria" d="M52 262c2-26 16-41 43-46l30-4 25-39c10-16 26-24 45-24h45c20 0 35 10 44 27l21 47c25 0 45 13 45 37v18c0 12-9 21-21 21H71c-12 0-21-9-21-21Z" fill="#ffffff"/>
          <path data-region="janela-esq" d="M158 172c6-9 14-14 25-14h20v43h-59Z" fill="#ffffff"/>
          <path data-region="janela-dir" d="M216 158h26c11 0 19 5 25 14l14 29h-65Z" fill="#ffffff"/>
          <path d="M216 158v43" stroke-width="4" opacity=".6"/>
          <circle cx="345" cy="244" r="9" fill="#ffe08a" stroke="none" pointer-events="none"/>
          <path d="M60 300h35" stroke-width="4" opacity=".5"/>
          <path d="M226 206h44" stroke-width="4" opacity=".55"/>
        </g>
      </svg>
    `,
  },
  {
    id: 'gatinho',
    name: 'Gatinho',
    emoji: '🐱',
    category: 'classicos',
    accent: '#ffb38a',
    description: 'Um gatinho fofo brincando com um novelo.',
    svg: `
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400">
        <rect data-region="fundo" x="0" y="0" width="400" height="400" fill="#ffffff" stroke="none"/>
        <g pointer-events="none" opacity=".7">
          <circle cx="54" cy="58" r="4" fill="#ffe7a3"/>
          <circle cx="342" cy="70" r="5" fill="#ffd1dc"/>
          <circle cx="300" cy="44" r="3" fill="#c7f0e3"/>
          <path d="M22 374c22-8 42-8 64 0s44 8 70 0" fill="none" stroke="#a8e6cf" stroke-width="7" stroke-linecap="round"/>
        </g>
        <g fill="none" stroke="#33304d" stroke-width="5" stroke-linecap="round" stroke-linejoin="round">
          <path data-region="rabo" d="M274 300c64 0 86-55 56-82-20-18-42-6-36 12 6 16 24 14 26 28 3 18-15 22-42 14Z" fill="#ffffff"/>
          <ellipse data-region="corpo" cx="200" cy="302" rx="84" ry="74" fill="#ffffff"/>
          <ellipse data-region="barriga" cx="200" cy="324" rx="44" ry="47" fill="#ffffff"/>
          <path data-region="orelha-esq" d="M140 122 126 54l61 48Z" fill="#ffffff"/>
          <path data-region="orelha-dir" d="M260 122 274 54l-61 48Z" fill="#ffffff"/>
          <circle data-region="cabeca" cx="200" cy="175" r="80" fill="#ffffff"/>
          <path d="M146 82l-8-12 33 25Z" fill="#ffb3c1" stroke="none" pointer-events="none"/>
          <path d="M254 82l8-12-33 25Z" fill="#ffb3c1" stroke="none" pointer-events="none"/>
          <g pointer-events="none">
            <circle cx="173" cy="166" r="7" fill="#33304d" stroke="none"/>
            <circle cx="227" cy="166" r="7" fill="#33304d" stroke="none"/>
            <circle cx="170" cy="163" r="2.4" fill="#ffffff" stroke="none"/>
            <circle cx="224" cy="163" r="2.4" fill="#ffffff" stroke="none"/>
            <path d="M194 189h12l-6 8Z" fill="#ff8fcf"/>
            <path d="M200 197v5M200 202c-4 0-6-2-8-4M200 202c4 0 6-2 8-4"/>
            <path d="M154 188h-24M154 198l-24 8M246 188h24M246 198l24 8"/>
            <circle cx="158" cy="204" r="9" fill="#ffb3c1" stroke="none" opacity=".75"/>
            <circle cx="242" cy="204" r="9" fill="#ffb3c1" stroke="none" opacity=".75"/>
            <path d="M184 124c5-6 11-9 16-9M216 124c-5-6-11-9-16-9" stroke-width="4" opacity=".5"/>
          </g>
          <ellipse cx="166" cy="366" rx="25" ry="13" fill="#ffffff"/>
          <ellipse cx="234" cy="366" rx="25" ry="13" fill="#ffffff"/>
          <g pointer-events="none" stroke-width="3.5" opacity=".45">
            <path d="M143 358v8M166 356v10M189 358v8M211 358v8M234 356v10M257 358v8"/>
          </g>
          <circle data-region="novelo" cx="338" cy="332" r="27" fill="#ffffff"/>
          <g pointer-events="none" stroke-width="3.5" opacity=".55">
            <path d="M318 318c12 6 20 18 20 28M326 306c10 8 18 20 18 32M338 306c-2 12 2 24 8 32"/>
            <path d="M316 348c-14 6-26 0-36-6"/>
          </g>
        </g>
      </svg>
    `,
  },
  {
    id: 'casinha',
    name: 'Casinha',
    emoji: '🏠',
    category: 'classicos',
    accent: '#9be7c4',
    description: 'Uma casinha no campo com árvore e jardim.',
    svg: `
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400">
        <rect data-region="fundo" x="0" y="0" width="400" height="400" fill="#ffffff" stroke="none"/>
        <g pointer-events="none" opacity=".8">
          <path d="M0 352c34-12 64-12 100 0s74 12 116 0 96-12 184 0v48H0Z" fill="#e9f9e3"/>
          <path d="M34 82c4-15 21-19 28-8 10-11 27-5 27 9 0 11-8 17-21 17H45c-9 0-15-8-11-18Z" fill="#eef6ff" stroke="#33304d" stroke-width="4" stroke-linecap="round"/>
          <circle cx="352" cy="92" r="4" fill="#ffd1dc"/>
          <path d="M34 346l4-8 4 8-8-5h8Z" fill="#ff9ecb" stroke="#33304d" stroke-width="3"/>
          <path d="M372 342l4-8 4 8-8-5h8Z" fill="#ffd166" stroke="#33304d" stroke-width="3"/>
        </g>
        <g fill="none" stroke="#33304d" stroke-width="5" stroke-linecap="round" stroke-linejoin="round">
          <circle data-region="sol" cx="56" cy="70" r="32" fill="#ffffff"/>
          <g pointer-events="none" stroke-width="4">
            <path d="M56 24v-8M56 124v-8M10 70h-8M110 70h-8M23 37l-6-6M95 109l-6-6M89 37l6-6M17 109l6-6"/>
          </g>
          <rect data-region="chamine" x="232" y="126" width="34" height="64" rx="4" fill="#ffffff"/>
          <rect data-region="parede" x="76" y="204" width="196" height="142" rx="6" fill="#ffffff"/>
          <path data-region="telhado" d="M56 208 174 106l118 102Z" fill="#ffffff"/>
          <path data-region="porta" d="M146 346v-55c0-23 15-36 28-36s28 13 28 36v55Z" fill="#ffffff"/>
          <circle cx="188" cy="312" r="4" fill="#33304d" stroke="none" pointer-events="none"/>
          <rect data-region="janela-esq" x="96" y="240" width="42" height="42" rx="4" fill="#ffffff"/>
          <rect data-region="janela-dir" x="212" y="240" width="42" height="42" rx="4" fill="#ffffff"/>
          <g pointer-events="none" stroke-width="3.5" opacity=".6">
            <path d="M117 240v42M96 261h42M233 240v42M212 261h42"/>
            <path d="M76 346h196"/>
            <path d="M96 132l78-70 78 70" opacity=".35"/>
          </g>
          <rect data-region="tronco" x="326" y="266" width="18" height="80" rx="7" fill="#ffffff"/>
          <circle data-region="copa" cx="335" cy="238" r="43" fill="#ffffff"/>
          <g pointer-events="none" stroke-width="3.5" opacity=".45">
            <path d="M312 222c10 6 18 12 24 22M356 214c-8 10-12 18-14 28"/>
          </g>
        </g>
      </svg>
    `,
  },
  {
    id: 'sorvete',
    name: 'Sorvete',
    emoji: '🍦',
    category: 'classicos',
    accent: '#ffa8c5',
    description: 'Três bolas de sorvete com cerejinha no topo.',
    svg: `
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400">
        <rect data-region="fundo" x="0" y="0" width="400" height="400" fill="#ffffff" stroke="none"/>
        <g pointer-events="none" opacity=".75">
          <circle cx="330" cy="312" r="5" fill="#ffe7a3"/>
          <circle cx="70" cy="300" r="4" fill="#c7f0e3"/>
          <circle cx="352" cy="46" r="3" fill="#ffd1dc"/>
          <path d="M340 340l5 11 12 1-9 8 2 12-10-6-10 6 2-12-9-8 12-1Z" fill="#fff3c4" stroke="#33304d" stroke-width="3"/>
        </g>
        <g fill="none" stroke="#33304d" stroke-width="5" stroke-linecap="round" stroke-linejoin="round">
          <circle data-region="sol" cx="58" cy="64" r="30" fill="#ffffff"/>
          <g pointer-events="none" stroke-width="4">
            <path d="M58 20v-8M58 116v-8M14 64h-8M110 64h-8M27 33l-6-6M93 101l-6-6M89 33l6-6M23 101l6-6"/>
          </g>
          <path data-region="casquinha" d="M144 226h112l-40 139c-4 14-28 14-32 0Z" fill="#ffffff"/>
          <g pointer-events="none" stroke-width="3.5" opacity=".5">
            <path d="M154 246l32 44M184 232l46 62M216 232l36 48M246 236l21 28M146 264l24 32M160 300l20 28M201 300l17 24"/>
          </g>
          <circle data-region="bola-esq" cx="157" cy="180" r="51" fill="#ffffff"/>
          <circle data-region="bola-dir" cx="243" cy="180" r="51" fill="#ffffff"/>
          <circle data-region="bola-topo" cx="200" cy="120" r="59" fill="#ffffff"/>
          <circle data-region="cereja" cx="200" cy="46" r="18" fill="#ffffff"/>
          <path d="M200 28c4-14 14-22 28-24" stroke-width="4"/>
          <g pointer-events="none" stroke-width="3" opacity=".5">
            <path d="M166 104l6 3M226 94l6 3M190 150l6 3M212 154l6 3M144 168l6 3M252 162l6 3M180 190l6 3M220 196l6 3"/>
          </g>
        </g>
      </svg>
    `,
  },
  {
    id: 'trator',
    name: 'Trator',
    emoji: '🚜',
    category: 'veiculos',
    accent: '#b8e986',
    description: 'Um trator forte para ajudar na fazenda.',
    svg: `
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400">
        <rect data-region="fundo" x="0" y="0" width="400" height="400" fill="#ffffff" stroke="none"/>
        <g pointer-events="none" opacity=".75">
          <path d="M236 80c4-15 21-19 28-8 10-11 27-5 27 9 0 11-8 17-21 17h-23c-9 0-15-8-11-18Z" fill="#eef6ff" stroke="#33304d" stroke-width="4" stroke-linecap="round"/>
          <circle cx="112" cy="48" r="5" fill="#ffe7a3"/>
          <circle cx="372" cy="54" r="4" fill="#ffd1dc"/>
          <circle cx="352" cy="124" r="10" fill="#eef6ff" stroke="#33304d" stroke-width="4"/>
          <circle cx="370" cy="100" r="14" fill="#eef6ff" stroke="#33304d" stroke-width="4"/>
        </g>
        <g fill="none" stroke="#33304d" stroke-width="5" stroke-linecap="round" stroke-linejoin="round">
          <circle data-region="sol" cx="58" cy="64" r="30" fill="#ffffff"/>
          <g pointer-events="none" stroke-width="4">
            <path d="M58 20v-8M58 116v-8M14 64h-8M110 64h-8M27 33l-6-6M93 101l-6-6M89 33l6-6M23 101l6-6"/>
          </g>
          <g pointer-events="none">
            <rect x="0" y="332" width="400" height="68" fill="#fff5df" stroke="none"/>
            <path d="M0 332h400" stroke-width="5"/>
            <path d="M40 372h34M116 372h34M192 372h34M268 372h34M344 372h34" stroke-width="4" opacity=".35"/>
          </g>
          <rect data-region="escapamento" x="322" y="146" width="18" height="86" rx="9" fill="#ffffff"/>
          <path data-region="motor" d="M158 230c0-14 12-24 28-26l120-18c20-3 38 10 42 30l12 56c3 12-6 24-19 24H176c-10 0-18-8-18-18Z" fill="#ffffff"/>
          <rect data-region="teto" x="50" y="106" width="140" height="34" rx="17" fill="#ffffff"/>
          <rect data-region="cabine" x="64" y="134" width="112" height="150" rx="18" fill="#ffffff"/>
          <rect data-region="janela" x="84" y="154" width="68" height="54" rx="12" fill="#ffffff"/>
          <path d="M158 226h12" stroke-width="4" opacity=".45" pointer-events="none"/>
          <circle data-region="farol" cx="342" cy="258" r="14" fill="#ffffff"/>
          <circle data-region="roda-tras" cx="126" cy="282" r="70" fill="#ffffff"/>
          <circle data-region="aro-tras" cx="126" cy="282" r="32" fill="#ffffff"/>
          <circle cx="126" cy="282" r="9" fill="#33304d" stroke="none" pointer-events="none"/>
          <circle data-region="roda-frente" cx="304" cy="310" r="44" fill="#ffffff"/>
          <circle data-region="aro-frente" cx="304" cy="310" r="19" fill="#ffffff"/>
          <circle cx="304" cy="310" r="6" fill="#33304d" stroke="none" pointer-events="none"/>
        </g>
      </svg>
    `,
  },
  {
    id: 'caminhao',
    name: 'Caminhão',
    emoji: '🚚',
    category: 'veiculos',
    accent: '#ffb86b',
    description: 'Um caminhão de carga cheio de aventuras.',
    svg: `
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400">
        <rect data-region="fundo" x="0" y="0" width="400" height="400" fill="#ffffff" stroke="none"/>
        <g pointer-events="none" opacity=".75">
          <path d="M206 78c4-15 21-19 28-8 10-11 27-5 27 9 0 11-8 17-21 17h-23c-9 0-15-8-11-18Z" fill="#eef6ff" stroke="#33304d" stroke-width="4" stroke-linecap="round"/>
          <circle cx="110" cy="56" r="5" fill="#ffe7a3"/>
          <circle cx="368" cy="46" r="4" fill="#ffd1dc"/>
        </g>
        <g fill="none" stroke="#33304d" stroke-width="5" stroke-linecap="round" stroke-linejoin="round">
          <circle data-region="sol" cx="58" cy="64" r="30" fill="#ffffff"/>
          <g pointer-events="none" stroke-width="4">
            <path d="M58 20v-8M58 116v-8M14 64h-8M110 64h-8M27 33l-6-6M93 101l-6-6M89 33l6-6M23 101l6-6"/>
          </g>
          <g pointer-events="none">
            <rect x="0" y="334" width="400" height="66" fill="#fff5df" stroke="none"/>
            <path d="M0 334h400" stroke-width="5"/>
            <path d="M40 370h34M116 370h34M192 370h34M268 370h34M344 370h34" stroke-width="4" opacity=".35"/>
          </g>
          <rect data-region="chassi" x="42" y="260" width="322" height="26" rx="13" fill="#ffffff"/>
          <rect data-region="carroceria" x="36" y="126" width="198" height="142" rx="16" fill="#ffffff"/>
          <g pointer-events="none" stroke-width="3.5" opacity=".3">
            <path d="M60 156h150M60 236h150"/>
          </g>
          <path data-region="cabine" d="M234 180c8-22 26-36 50-36h26c20 0 38 12 46 30l14 32c4 9 5 15 5 24v44c0 10-8 18-18 18H234Z" fill="#ffffff"/>
          <path data-region="janela" d="M258 178c7-12 18-18 31-18h17c14 0 26 8 32 22l11 24h-91Z" fill="#ffffff"/>
          <path d="M254 236h22" stroke-width="4" opacity=".45" pointer-events="none"/>
          <circle data-region="farol" cx="354" cy="264" r="13" fill="#ffffff"/>
          <circle data-region="roda-tras" cx="112" cy="300" r="46" fill="#ffffff"/>
          <circle data-region="aro-tras" cx="112" cy="300" r="20" fill="#ffffff"/>
          <circle cx="112" cy="300" r="6" fill="#33304d" stroke="none" pointer-events="none"/>
          <circle data-region="roda-frente" cx="312" cy="300" r="46" fill="#ffffff"/>
          <circle data-region="aro-frente" cx="312" cy="300" r="20" fill="#ffffff"/>
          <circle cx="312" cy="300" r="6" fill="#33304d" stroke="none" pointer-events="none"/>
        </g>
      </svg>
    `,
  },
  {
    id: 'escavadeira',
    name: 'Escavadeira',
    emoji: '🚧',
    category: 'veiculos',
    accent: '#ffd66b',
    description: 'Uma escavadeira que cava buracos gigantes.',
    svg: `
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400">
        <rect data-region="fundo" x="0" y="0" width="400" height="400" fill="#ffffff" stroke="none"/>
        <g pointer-events="none" opacity=".75">
          <circle cx="164" cy="46" r="5" fill="#ffe7a3"/>
          <circle cx="372" cy="48" r="4" fill="#ffd1dc"/>
          <circle cx="188" cy="84" r="3" fill="#c7f0e3"/>
          <circle cx="28" cy="274" r="4" fill="#d8ccff"/>
        </g>
        <g fill="none" stroke="#33304d" stroke-width="5" stroke-linecap="round" stroke-linejoin="round">
          <circle data-region="sol" cx="58" cy="64" r="30" fill="#ffffff"/>
          <g pointer-events="none" stroke-width="4">
            <path d="M58 20v-8M58 116v-8M14 64h-8M110 64h-8M27 33l-6-6M93 101l-6-6M89 33l6-6M23 101l6-6"/>
          </g>
          <g pointer-events="none">
            <rect x="0" y="322" width="400" height="78" fill="#fff5df" stroke="none"/>
            <path d="M0 322h400" stroke-width="5"/>
            <path d="M36 362h30M104 362h30M172 362h30M240 362h30M308 362h30" stroke-width="4" opacity=".35"/>
          </g>
          <rect data-region="esteira" x="46" y="276" width="190" height="58" rx="29" fill="#ffffff"/>
          <g pointer-events="none" stroke-width="4" opacity=".5">
            <circle cx="82" cy="305" r="15"/>
            <circle cx="120" cy="305" r="15"/>
            <circle cx="158" cy="305" r="15"/>
            <circle cx="196" cy="305" r="15"/>
          </g>
          <g transform="rotate(40 212 214)">
            <rect data-region="braco" x="190" y="112" width="44" height="124" rx="22" fill="#ffffff"/>
          </g>
          <g transform="rotate(60 310 190)">
            <rect data-region="haste" x="246" y="177" width="128" height="26" rx="13" fill="#ffffff"/>
          </g>
          <rect data-region="corpo" x="54" y="196" width="170" height="86" rx="24" fill="#ffffff"/>
          <rect data-region="cabine" x="72" y="122" width="108" height="80" rx="18" fill="#ffffff"/>
          <rect data-region="janela" x="90" y="138" width="72" height="44" rx="10" fill="#ffffff"/>
          <path data-region="concha" d="M326 232c18-6 36 0 46 14l18 26c6 9 0 22-11 22h-64c-11 0-18-10-14-20l12-30c2-6 7-10 13-12Z" fill="#ffffff"/>
          <g pointer-events="none" stroke-width="5">
            <path d="M314 294v14M336 294v14M358 294v14"/>
          </g>
        </g>
      </svg>
    `,
  },
  {
    id: 'onibus',
    name: 'Ônibus',
    emoji: '🚌',
    category: 'veiculos',
    accent: '#ff9fb2',
    description: 'Um ônibus levando todo mundo para passear.',
    svg: `
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400">
        <rect data-region="fundo" x="0" y="0" width="400" height="400" fill="#ffffff" stroke="none"/>
        <g pointer-events="none" opacity=".75">
          <path d="M222 66c4-15 21-19 28-8 10-11 27-5 27 9 0 11-8 17-21 17h-23c-9 0-15-8-11-18Z" fill="#eef6ff" stroke="#33304d" stroke-width="4" stroke-linecap="round"/>
          <circle cx="150" cy="42" r="5" fill="#ffe7a3"/>
          <circle cx="372" cy="48" r="4" fill="#ffd1dc"/>
        </g>
        <g fill="none" stroke="#33304d" stroke-width="5" stroke-linecap="round" stroke-linejoin="round">
          <circle data-region="sol" cx="58" cy="64" r="30" fill="#ffffff"/>
          <g pointer-events="none" stroke-width="4">
            <path d="M58 20v-8M58 116v-8M14 64h-8M110 64h-8M27 33l-6-6M93 101l-6-6M89 33l6-6M23 101l6-6"/>
          </g>
          <g pointer-events="none">
            <rect x="0" y="326" width="400" height="74" fill="#fff5df" stroke="none"/>
            <path d="M0 326h400" stroke-width="5"/>
            <path d="M40 368h34M116 368h34M192 368h34M268 368h34M344 368h34" stroke-width="4" opacity=".35"/>
          </g>
          <rect data-region="carroceria" x="38" y="128" width="324" height="166" rx="34" fill="#ffffff"/>
          <rect data-region="janela-1" x="62" y="150" width="64" height="56" rx="12" fill="#ffffff"/>
          <rect data-region="janela-2" x="136" y="150" width="64" height="56" rx="12" fill="#ffffff"/>
          <rect data-region="janela-3" x="210" y="150" width="64" height="56" rx="12" fill="#ffffff"/>
          <rect data-region="janela-4" x="284" y="150" width="64" height="56" rx="12" fill="#ffffff"/>
          <rect data-region="faixa" x="52" y="228" width="296" height="22" rx="11" fill="#ffffff"/>
          <circle data-region="farol" cx="342" cy="268" r="12" fill="#ffffff"/>
          <path d="M62 268h44" stroke-width="4" opacity=".4" pointer-events="none"/>
          <circle data-region="roda-esq" cx="116" cy="304" r="44" fill="#ffffff"/>
          <circle data-region="aro-esq" cx="116" cy="304" r="19" fill="#ffffff"/>
          <circle cx="116" cy="304" r="6" fill="#33304d" stroke="none" pointer-events="none"/>
          <circle data-region="roda-dir" cx="282" cy="304" r="44" fill="#ffffff"/>
          <circle data-region="aro-dir" cx="282" cy="304" r="19" fill="#ffffff"/>
          <circle cx="282" cy="304" r="6" fill="#33304d" stroke="none" pointer-events="none"/>
        </g>
      </svg>
    `,
  },
  {
    id: 'trem',
    name: 'Trem',
    emoji: '🚂',
    category: 'veiculos',
    accent: '#c9b6ff',
    description: 'Um trenzinho a vapor soltando fumaça.',
    svg: `
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400">
        <rect data-region="fundo" x="0" y="0" width="400" height="400" fill="#ffffff" stroke="none"/>
        <g pointer-events="none" opacity=".75">
          <circle cx="196" cy="42" r="5" fill="#ffe7a3"/>
          <circle cx="374" cy="160" r="4" fill="#ffd1dc"/>
          <circle cx="148" cy="58" r="3" fill="#c7f0e3"/>
        </g>
        <g fill="none" stroke="#33304d" stroke-width="5" stroke-linecap="round" stroke-linejoin="round">
          <circle data-region="sol" cx="58" cy="64" r="30" fill="#ffffff"/>
          <g pointer-events="none" stroke-width="4">
            <path d="M58 20v-8M58 116v-8M14 64h-8M110 64h-8M27 33l-6-6M93 101l-6-6M89 33l6-6M23 101l6-6"/>
          </g>
          <g pointer-events="none">
            <rect x="0" y="330" width="400" height="70" fill="#fff5df" stroke="none"/>
            <path d="M0 330h400" stroke-width="5"/>
            <path d="M34 346h380" stroke-width="5" opacity=".55"/>
            <path d="M40 338v20M100 338v20M160 338v20M220 338v20M280 338v20M340 338v20" stroke-width="5" opacity=".35"/>
          </g>
          <g data-region="chamine" fill="#ffffff">
            <rect x="286" y="138" width="32" height="58" rx="6"/>
            <rect x="272" y="122" width="60" height="22" rx="11"/>
          </g>
          <rect data-region="cabine" x="36" y="144" width="104" height="128" rx="16" fill="#ffffff"/>
          <rect data-region="janela" x="56" y="164" width="64" height="50" rx="11" fill="#ffffff"/>
          <rect data-region="caldeira" x="130" y="186" width="208" height="82" rx="26" fill="#ffffff"/>
          <g data-region="fumaca" fill="#ffffff">
            <circle cx="300" cy="100" r="14"/>
            <circle cx="326" cy="80" r="18"/>
            <circle cx="352" cy="98" r="12"/>
          </g>
          <circle data-region="frente" cx="334" cy="227" r="38" fill="#ffffff"/>
          <g pointer-events="none" stroke-width="3.5" opacity=".4">
            <circle cx="334" cy="227" r="25"/>
          </g>
          <circle cx="334" cy="227" r="10" fill="#ffe08a" stroke-width="4" pointer-events="none"/>
          <circle data-region="roda-1" cx="118" cy="304" r="42" fill="#ffffff"/>
          <circle data-region="aro-1" cx="118" cy="304" r="18" fill="#ffffff"/>
          <circle cx="118" cy="304" r="5" fill="#33304d" stroke="none" pointer-events="none"/>
          <circle data-region="roda-2" cx="204" cy="304" r="42" fill="#ffffff"/>
          <circle data-region="aro-2" cx="204" cy="304" r="18" fill="#ffffff"/>
          <circle cx="204" cy="304" r="5" fill="#33304d" stroke="none" pointer-events="none"/>
          <circle data-region="roda-3" cx="290" cy="304" r="42" fill="#ffffff"/>
          <circle data-region="aro-3" cx="290" cy="304" r="18" fill="#ffffff"/>
          <circle cx="290" cy="304" r="5" fill="#33304d" stroke="none" pointer-events="none"/>
        </g>
      </svg>
    `,
  },
  {
    id: 'aviao',
    name: 'Avião',
    emoji: '✈️',
    category: 'veiculos',
    accent: '#8fd8ff',
    description: 'Um aviãozinho voando entre as nuvens.',
    svg: `
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400">
        <rect data-region="fundo" x="0" y="0" width="400" height="400" fill="#ffffff" stroke="none"/>
        <g pointer-events="none" opacity=".75">
          <path d="M286 84c4-15 21-19 28-8 10-11 27-5 27 9 0 11-8 17-21 17h-23c-9 0-15-8-11-18Z" fill="#eef6ff" stroke="#33304d" stroke-width="4" stroke-linecap="round"/>
          <circle cx="104" cy="52" r="5" fill="#ffe7a3"/>
          <circle cx="372" cy="128" r="4" fill="#ffd1dc"/>
          <path d="M150 340c4-15 21-19 28-8 10-11 27-5 27 9 0 11-8 17-21 17h-23c-9 0-15-8-11-18Z" fill="#eef6ff" stroke="#33304d" stroke-width="4" stroke-linecap="round"/>
          <circle cx="334" cy="340" r="5" fill="#ffe7a3"/>
          <circle cx="72" cy="318" r="4" fill="#c7f0e3"/>
        </g>
        <g fill="none" stroke="#33304d" stroke-width="5" stroke-linecap="round" stroke-linejoin="round">
          <circle data-region="sol" cx="186" cy="62" r="28" fill="#ffffff"/>
          <g pointer-events="none" stroke-width="4">
            <path d="M186 22v-8M186 102v-8M146 62h-8M226 62h-8M158 34l-6-6M214 90l-6-6M214 34l6-6M158 90l6-6"/>
          </g>
          <path data-region="cauda" d="M104 180 46 100c-4-6 2-16 10-12 36 16 68 46 92 92Z" fill="#ffffff"/>
          <path data-region="asa" d="M176 252c46 8 90 28 124 58-50 10-110-2-152-38Z" fill="#ffffff"/>
          <rect data-region="fuselagem" x="66" y="162" width="294" height="108" rx="54" fill="#ffffff"/>
          <circle data-region="janela-1" cx="152" cy="210" r="20" fill="#ffffff"/>
          <circle data-region="janela-2" cx="206" cy="210" r="20" fill="#ffffff"/>
          <circle data-region="janela-3" cx="260" cy="210" r="20" fill="#ffffff"/>
          <rect data-region="faixa" x="98" y="242" width="224" height="16" rx="8" fill="#ffffff"/>
          <ellipse data-region="helice" cx="372" cy="216" rx="14" ry="60" fill="#ffffff"/>
          <circle data-region="nariz" cx="364" cy="216" r="17" fill="#ffffff"/>
          <circle cx="364" cy="216" r="6" fill="#33304d" stroke="none" pointer-events="none"/>
        </g>
      </svg>
    `,
  },
  {
    id: 'joaninha',
    name: 'Joaninha',
    emoji: '🐞',
    category: 'classicos',
    accent: '#ffb3c1',
    description: 'Uma joaninha simpática descansando na folha.',
    svg: `
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400">
        <rect data-region="fundo" x="0" y="0" width="400" height="400" fill="#ffffff" stroke="none"/>
        <g pointer-events="none" opacity=".75">
          <circle cx="66" cy="322" r="5" fill="#ffe7a3"/>
          <circle cx="100" cy="70" r="4" fill="#ffd1dc"/>
          <circle cx="338" cy="208" r="4" fill="#c7f0e3"/>
          <path d="M36 380c6-22 18-32 34-36" fill="none" stroke="#a8e6cf" stroke-width="9" stroke-linecap="round"/>
          <path d="M364 380c-6-22-18-32-34-36" fill="none" stroke="#a8e6cf" stroke-width="9" stroke-linecap="round"/>
        </g>
        <g fill="none" stroke="#33304d" stroke-width="5" stroke-linecap="round" stroke-linejoin="round">
          <circle data-region="sol" cx="334" cy="66" r="30" fill="#ffffff"/>
          <g pointer-events="none" stroke-width="4">
            <path d="M334 24v-8M334 108v8M292 66h-8M376 66h8M304 36l-6-6M364 96l6 6M364 36l6-6M304 96l-6 6"/>
          </g>
          <path data-region="folha" d="M32 356C110 312 290 312 368 356c-78 38-258 38-336 0Z" fill="#ffffff"/>
          <g pointer-events="none" stroke-width="3.5" opacity=".45">
            <path d="M64 356h272M120 342l26 18M180 336l12 24M236 336l-8 24M292 342l-22 18"/>
          </g>
          <g pointer-events="none">
            <path d="M172 84c-12-24-30-34-46-28"/>
            <path d="M228 84c12-24 30-34 46-28"/>
            <circle cx="124" cy="55" r="8" fill="#33304d" stroke="none"/>
            <circle cx="276" cy="55" r="8" fill="#33304d" stroke="none"/>
          </g>
          <path data-region="asa-esq" d="M200 132C126 132 82 178 82 234c0 68 52 110 118 110Z" fill="#ffffff"/>
          <path data-region="asa-dir" d="M200 132c74 0 118 46 118 102 0 68-52 110-118 110Z" fill="#ffffff"/>
          <circle data-region="pinta-1" cx="150" cy="198" r="24" fill="#ffffff"/>
          <circle data-region="pinta-2" cx="122" cy="272" r="18" fill="#ffffff"/>
          <circle data-region="pinta-3" cx="250" cy="198" r="24" fill="#ffffff"/>
          <circle data-region="pinta-4" cx="278" cy="272" r="18" fill="#ffffff"/>
          <ellipse data-region="cabeca" cx="200" cy="126" rx="60" ry="50" fill="#ffffff"/>
          <g pointer-events="none">
            <circle cx="178" cy="120" r="15" fill="#ffffff"/>
            <circle cx="222" cy="120" r="15" fill="#ffffff"/>
            <circle cx="181" cy="122" r="6.5" fill="#33304d" stroke="none"/>
            <circle cx="225" cy="122" r="6.5" fill="#33304d" stroke="none"/>
            <circle cx="179" cy="119" r="2.2" fill="#ffffff" stroke="none"/>
            <circle cx="223" cy="119" r="2.2" fill="#ffffff" stroke="none"/>
            <path d="M186 144c9 9 19 9 28 0"/>
            <circle cx="156" cy="140" r="9" fill="#ffb3c1" stroke="none" opacity=".75"/>
            <circle cx="244" cy="140" r="9" fill="#ffb3c1" stroke="none" opacity=".75"/>
          </g>
        </g>
      </svg>
    `,
  },
  {
    id: 'barco',
    name: 'Barco',
    emoji: '⛵',
    category: 'veiculos',
    accent: '#7fc8f8',
    description: 'Um barquinho navegando no mar azul.',
    svg: `
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400">
        <rect data-region="fundo" x="0" y="0" width="400" height="400" fill="#ffffff" stroke="none"/>
        <g pointer-events="none" opacity=".75">
          <path d="M270 82c5-16 22-20 30-9 10-11 28-5 28 9 0 11-8 18-22 18h-24c-9 0-16-8-12-18Z" fill="#eef6ff" stroke="#33304d" stroke-width="4" stroke-linecap="round"/>
          <path d="M70 150c4-13 18-16 25-7 8-9 23-4 23 7 0 9-7 15-18 15h-20c-7 0-13-7-10-15Z" fill="#eef6ff" stroke="#33304d" stroke-width="4" stroke-linecap="round"/>
          <path d="M96 56c9 6 16 6 24 0M300 44c7 5 13 5 19 0" fill="none" stroke="#7c7692" stroke-width="4" stroke-linecap="round"/>
          <circle cx="352" cy="180" r="5" fill="#ffe7a3"/>
          <circle cx="132" cy="54" r="4" fill="#ffd1dc"/>
        </g>
        <g fill="none" stroke="#33304d" stroke-width="5" stroke-linecap="round" stroke-linejoin="round">
          <circle data-region="sol" cx="76" cy="78" r="34" fill="#ffffff"/>
          <g pointer-events="none" stroke-width="4">
            <path d="M76 30v-8M76 126v8M28 78h-8M124 78h8M42 44l-6-6M110 112l6 6M110 44l6-6M42 112l-6 6"/>
          </g>
          <path data-region="mar" d="M0 304q50-24 100 0t100 0 100 0 100 0v96H0Z" fill="#ffffff"/>
          <path data-region="vela-grande" d="M188 94v180H92c16-78 50-146 96-180Z" fill="#ffffff"/>
          <path data-region="vela-pequena" d="M214 132v142h78c-14-66-42-116-78-142Z" fill="#ffffff"/>
          <path data-region="bandeira" d="M210 84l56 15-56 16Z" fill="#ffffff"/>
          <g pointer-events="none">
            <path d="M201 80v218" stroke-width="8"/>
            <circle cx="201" cy="76" r="7" fill="#33304d" stroke="none"/>
          </g>
          <path data-region="casco" d="M76 284h248l-28 60q-6 12-20 12H126q-14 0-20-12Z" fill="#ffffff"/>
          <circle data-region="janela" cx="200" cy="318" r="18" fill="#ffffff"/>
          <g pointer-events="none" stroke-width="4" opacity=".5">
            <path d="M24 344q20-12 40 0M48 372q20-12 40 0M316 348q20-12 40 0M292 374q20-12 40 0"/>
          </g>
        </g>
      </svg>
    `,
  },
  {
    id: 'heroi',
    name: 'Super-herói',
    emoji: '🦸‍♂️',
    category: 'herois',
    accent: '#ff8a8a',
    description: 'Um super-herói de capa pronto para ajudar.',
    svg: `
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400">
        <rect data-region="fundo" x="0" y="0" width="400" height="400" fill="#ffffff" stroke="none"/>
        <g pointer-events="none" opacity=".7">
          <circle cx="54" cy="62" r="5" fill="#ffe7a3"/>
          <circle cx="346" cy="54" r="4" fill="#ffd1dc"/>
          <circle cx="358" cy="196" r="4" fill="#c7f0e3"/>
          <circle cx="40" cy="214" r="4" fill="#d8ccff"/>
          <path d="M60 384h280" fill="none" stroke="#a8e6cf" stroke-width="8" stroke-linecap="round"/>
        </g>
        <g fill="none" stroke="#33304d" stroke-width="5" stroke-linecap="round" stroke-linejoin="round">
          <path data-region="capa" d="M170 150 96 352q104 20 208 0L230 150Z" fill="#ffffff"/>
          <path data-region="calca" d="M156 262h88v76h-36v-56h-16v56h-36Z" fill="#ffffff"/>
          <rect data-region="bota-esq" x="148" y="326" width="50" height="38" rx="14" fill="#ffffff"/>
          <rect data-region="bota-dir" x="202" y="326" width="50" height="38" rx="14" fill="#ffffff"/>
          <path data-region="braco-esq" d="M154 170c-30 8-44 36-40 70l26 2c-2-24 6-40 18-48Z" fill="#ffffff"/>
          <path data-region="braco-dir" d="M246 170c30 8 44 36 40 70l-26 2c2-24-6-40-18-48Z" fill="#ffffff"/>
          <circle data-region="luva-esq" cx="126" cy="246" r="19" fill="#ffffff"/>
          <circle data-region="luva-dir" cx="274" cy="246" r="19" fill="#ffffff"/>
          <path data-region="corpo" d="M152 172q0-14 14-14h68q14 0 14 14v80h-96Z" fill="#ffffff"/>
          <rect data-region="cinto" x="148" y="244" width="104" height="24" rx="8" fill="#ffffff"/>
          <path data-region="emblema" d="M200 176l7.9 19.1 20.6 1.6-15.7 13.5 4.8 20.1L200 219.5l-17.6 10.8 4.8-20.1-15.7-13.5 20.6-1.6Z" fill="#ffffff"/>
          <circle data-region="rosto" cx="200" cy="108" r="48" fill="#ffffff"/>
          <path data-region="cabelo" d="M152 104c0-34 20-52 48-52s48 18 48 52c-12-14-28-20-48-20s-36 6-48 20Z" fill="#ffffff"/>
          <path data-region="mascara" d="M156 102c29-11 59-11 88 0v20c-29 11-59 11-88 0Z" fill="#ffffff"/>
          <g pointer-events="none">
            <ellipse cx="180" cy="111" rx="9" ry="8" fill="#ffffff" stroke-width="3.5"/>
            <ellipse cx="220" cy="111" rx="9" ry="8" fill="#ffffff" stroke-width="3.5"/>
            <circle cx="181" cy="112" r="4" fill="#33304d" stroke="none"/>
            <circle cx="221" cy="112" r="4" fill="#33304d" stroke="none"/>
            <path d="M184 136c10 9 22 9 32 0"/>
            <circle cx="166" cy="134" r="7" fill="#ffb3c1" stroke="none" opacity=".75"/>
            <circle cx="234" cy="134" r="7" fill="#ffb3c1" stroke="none" opacity=".75"/>
            <path d="M118 330l18-54M282 330l-18-54" stroke-width="3.5" opacity=".4"/>
          </g>
        </g>
      </svg>
    `,
  },
  {
    id: 'heroina',
    name: 'Super-heroína',
    emoji: '🦸‍♀️',
    category: 'herois',
    accent: '#ff9fd2',
    description: 'Uma super-heroína de tiara erguendo o punho.',
    svg: `
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400">
        <rect data-region="fundo" x="0" y="0" width="400" height="400" fill="#ffffff" stroke="none"/>
        <g pointer-events="none" opacity=".7">
          <circle cx="62" cy="200" r="5" fill="#ffe7a3"/>
          <circle cx="340" cy="70" r="4" fill="#ffd1dc"/>
          <circle cx="352" cy="300" r="4" fill="#c7f0e3"/>
          <circle cx="66" cy="330" r="4" fill="#d8ccff"/>
          <path d="M60 384h280" fill="none" stroke="#a8e6cf" stroke-width="8" stroke-linecap="round"/>
        </g>
        <g fill="none" stroke="#33304d" stroke-width="5" stroke-linecap="round" stroke-linejoin="round">
          <path data-region="capa" d="M172 150 104 350q96 18 192 0L228 150Z" fill="#ffffff"/>
          <path data-region="cabelo" d="M146 112c0-40 24-64 54-64s54 24 54 64v58c0 10-10 14-18 8l-10-8h-52l-10 8c-8 6-18 2-18-8Z" fill="#ffffff"/>
          <rect data-region="bota-esq" x="152" y="290" width="46" height="70" rx="14" fill="#ffffff"/>
          <rect data-region="bota-dir" x="202" y="290" width="46" height="70" rx="14" fill="#ffffff"/>
          <path data-region="saia" d="M160 240h80l22 54H138Z" fill="#ffffff"/>
          <path data-region="braco-esq" d="M158 172c-24-12-36-40-34-74l26 2c0 24 6 40 16 50Z" fill="#ffffff"/>
          <path data-region="braco-dir" d="M242 172c30 8 42 34 38 68l-26 2c2-22-4-38-14-46Z" fill="#ffffff"/>
          <circle data-region="luva-esq" cx="137" cy="90" r="19" fill="#ffffff"/>
          <circle data-region="luva-dir" cx="268" cy="246" r="19" fill="#ffffff"/>
          <path data-region="corpo" d="M156 172q0-14 14-14h60q14 0 14 14v72h-88Z" fill="#ffffff"/>
          <rect data-region="cinto" x="152" y="232" width="96" height="20" rx="8" fill="#ffffff"/>
          <path data-region="emblema" d="M200 222c-26-16-34-28-34-38 0-10 8-16 16-16 8 0 14 5 18 12 4-7 10-12 18-12 8 0 16 6 16 16 0 10-8 22-34 38Z" fill="#ffffff"/>
          <circle data-region="rosto" cx="200" cy="110" r="44" fill="#ffffff"/>
          <path data-region="tiara" d="M162 82l12-20 14 12 12-22 12 22 14-12 12 20c-24-8-52-8-76 0Z" fill="#ffffff"/>
          <path data-region="mascara" d="M160 102c27-10 53-10 80 0v20c-27 10-53 10-80 0Z" fill="#ffffff"/>
          <g pointer-events="none">
            <ellipse cx="182" cy="111" rx="9" ry="8" fill="#ffffff" stroke-width="3.5"/>
            <ellipse cx="218" cy="111" rx="9" ry="8" fill="#ffffff" stroke-width="3.5"/>
            <circle cx="183" cy="112" r="4" fill="#33304d" stroke="none"/>
            <circle cx="219" cy="112" r="4" fill="#33304d" stroke="none"/>
            <path d="M186 134c9 8 19 8 28 0"/>
            <circle cx="168" cy="132" r="6" fill="#ffb3c1" stroke="none" opacity=".75"/>
            <circle cx="232" cy="132" r="6" fill="#ffb3c1" stroke="none" opacity=".75"/>
            <path d="M124 330l16-48M276 330l-16-48" stroke-width="3.5" opacity=".4"/>
          </g>
        </g>
      </svg>
    `,
  },
  {
    id: 'super-cao',
    name: 'Super-cãozinho',
    emoji: '🐶',
    category: 'herois',
    accent: '#ffc46b',
    description: 'Um cachorrinho herói de máscara e capa.',
    svg: `
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400">
        <rect data-region="fundo" x="0" y="0" width="400" height="400" fill="#ffffff" stroke="none"/>
        <g pointer-events="none" opacity=".7">
          <circle cx="56" cy="60" r="5" fill="#ffe7a3"/>
          <circle cx="344" cy="62" r="4" fill="#ffd1dc"/>
          <circle cx="40" cy="250" r="4" fill="#c7f0e3"/>
          <circle cx="364" cy="160" r="4" fill="#d8ccff"/>
        </g>
        <g fill="none" stroke="#33304d" stroke-width="5" stroke-linecap="round" stroke-linejoin="round">
          <path data-region="capa" d="M150 196 86 352q114 26 228 0L250 196Z" fill="#ffffff"/>
          <path data-region="rabo" d="M268 300c40-4 58-30 52-60-14 8-24 26-52 36Z" fill="#ffffff"/>
          <ellipse data-region="corpo" cx="200" cy="292" rx="76" ry="66" fill="#ffffff"/>
          <ellipse data-region="barriga" cx="200" cy="308" rx="40" ry="42" fill="#ffffff"/>
          <ellipse data-region="pata-esq" cx="160" cy="354" rx="30" ry="17" fill="#ffffff"/>
          <ellipse data-region="pata-dir" cx="240" cy="354" rx="30" ry="17" fill="#ffffff"/>
          <ellipse data-region="cabeca" cx="200" cy="148" rx="68" ry="60" fill="#ffffff"/>
          <path data-region="mascara" d="M146 126c36-14 72-14 108 0v26c-36 13-72 13-108 0Z" fill="#ffffff"/>
          <ellipse data-region="focinho" cx="200" cy="180" rx="32" ry="24" fill="#ffffff"/>
          <path data-region="orelha-esq" d="M146 106c-36-6-52 30-44 76 22 4 40-14 46-44Z" fill="#ffffff"/>
          <path data-region="orelha-dir" d="M254 106c36-6 52 30 44 76-22 4-40-14-46-44Z" fill="#ffffff"/>
          <path data-region="coleira" d="M150 212q50 18 100 0v18q-50 18-100 0Z" fill="#ffffff"/>
          <circle data-region="medalha" cx="200" cy="246" r="15" fill="#ffffff"/>
          <g pointer-events="none">
            <ellipse cx="176" cy="138" rx="9" ry="8" fill="#ffffff" stroke-width="3.5"/>
            <ellipse cx="224" cy="138" rx="9" ry="8" fill="#ffffff" stroke-width="3.5"/>
            <circle cx="177" cy="139" r="4" fill="#33304d" stroke="none"/>
            <circle cx="225" cy="139" r="4" fill="#33304d" stroke="none"/>
            <ellipse cx="200" cy="172" rx="10" ry="7" fill="#33304d" stroke="none"/>
            <path d="M200 179v8M188 190c6 6 18 6 24 0"/>
            <path d="M195 192c0 10 10 10 10 0" fill="#ff8fcf" stroke-width="3"/>
            <path d="M150 354v-8M170 354v-8M230 354v-8M250 354v-8" stroke-width="3.5" opacity=".45"/>
          </g>
        </g>
      </svg>
    `,
  },
  {
    id: 'super-ursinho',
    name: 'Super-ursinho',
    emoji: '🧸',
    category: 'herois',
    accent: '#d9b28c',
    description: 'Um ursinho fofo com o raio do poder na barriga.',
    svg: `
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400">
        <rect data-region="fundo" x="0" y="0" width="400" height="400" fill="#ffffff" stroke="none"/>
        <g pointer-events="none" opacity=".7">
          <circle cx="56" cy="160" r="5" fill="#ffe7a3"/>
          <circle cx="344" cy="150" r="4" fill="#ffd1dc"/>
          <circle cx="44" cy="300" r="4" fill="#c7f0e3"/>
          <circle cx="358" cy="306" r="4" fill="#d8ccff"/>
        </g>
        <g fill="none" stroke="#33304d" stroke-width="5" stroke-linecap="round" stroke-linejoin="round">
          <path data-region="capa" d="M144 172 84 350q116 26 232 0L256 172Z" fill="#ffffff"/>
          <ellipse data-region="corpo" cx="200" cy="272" rx="82" ry="86" fill="#ffffff"/>
          <ellipse data-region="barriga" cx="200" cy="286" rx="48" ry="52" fill="#ffffff"/>
          <path data-region="raio" d="M210 250l-30 42h20l-10 36 34-46h-20l10-32Z" fill="#ffffff"/>
          <path data-region="braco-esq" d="M128 230c-30 10-40 42-26 62 14 8 30 0 36-16Z" fill="#ffffff"/>
          <path data-region="braco-dir" d="M272 230c30 10 40 42 26 62-14 8-30 0-36-16Z" fill="#ffffff"/>
          <ellipse data-region="pe-esq" cx="158" cy="350" rx="34" ry="20" fill="#ffffff"/>
          <ellipse data-region="pe-dir" cx="242" cy="350" rx="34" ry="20" fill="#ffffff"/>
          <circle data-region="orelha-esq" cx="146" cy="74" r="26" fill="#ffffff"/>
          <circle data-region="orelha-dir" cx="254" cy="74" r="26" fill="#ffffff"/>
          <circle data-region="cabeca" cx="200" cy="126" r="64" fill="#ffffff"/>
          <path data-region="mascara" d="M148 110c35-13 69-13 104 0v24c-35 13-69 13-104 0Z" fill="#ffffff"/>
          <ellipse data-region="focinho" cx="200" cy="158" rx="30" ry="22" fill="#ffffff"/>
          <g pointer-events="none">
            <ellipse cx="176" cy="120" rx="9" ry="8" fill="#ffffff" stroke-width="3.5"/>
            <ellipse cx="224" cy="120" rx="9" ry="8" fill="#ffffff" stroke-width="3.5"/>
            <circle cx="177" cy="121" r="4" fill="#33304d" stroke="none"/>
            <circle cx="225" cy="121" r="4" fill="#33304d" stroke="none"/>
            <ellipse cx="200" cy="150" rx="10" ry="7" fill="#33304d" stroke="none"/>
            <path d="M200 157v8M190 168c5 5 15 5 20 0"/>
            <circle cx="158" cy="160" r="7" fill="#ffb3c1" stroke="none" opacity=".75"/>
            <circle cx="242" cy="160" r="7" fill="#ffb3c1" stroke="none" opacity=".75"/>
          </g>
        </g>
      </svg>
    `,
  },
  {
    id: 'robo-heroi',
    name: 'Robô herói',
    emoji: '🤖',
    category: 'herois',
    accent: '#9fd8ff',
    description: 'Um robô herói com estrela no peito.',
    svg: `
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400">
        <rect data-region="fundo" x="0" y="0" width="400" height="400" fill="#ffffff" stroke="none"/>
        <g pointer-events="none" opacity=".7">
          <circle cx="56" cy="64" r="5" fill="#ffe7a3"/>
          <circle cx="344" cy="60" r="4" fill="#ffd1dc"/>
          <circle cx="40" cy="330" r="4" fill="#c7f0e3"/>
          <circle cx="360" cy="330" r="4" fill="#d8ccff"/>
          <path d="M60 384h280" fill="none" stroke="#a8e6cf" stroke-width="8" stroke-linecap="round"/>
        </g>
        <g fill="none" stroke="#33304d" stroke-width="5" stroke-linecap="round" stroke-linejoin="round">
          <path data-region="capa" d="M140 170 92 350q108 18 216 0L260 170Z" fill="#ffffff"/>
          <path data-region="pernas" d="M150 284h38v50h-38ZM212 284h38v50h-38Z" fill="#ffffff"/>
          <rect data-region="pe-esq" x="134" y="326" width="62" height="34" rx="14" fill="#ffffff"/>
          <rect data-region="pe-dir" x="204" y="326" width="62" height="34" rx="14" fill="#ffffff"/>
          <path data-region="braco-esq" d="M126 184c-30 4-44 30-44 64h28c0-20 6-32 16-36Z" fill="#ffffff"/>
          <path data-region="braco-dir" d="M274 184c30 4 44 30 44 64h-28c0-20-6-32-16-36Z" fill="#ffffff"/>
          <circle data-region="mao-esq" cx="96" cy="262" r="21" fill="#ffffff"/>
          <circle data-region="mao-dir" cx="304" cy="262" r="21" fill="#ffffff"/>
          <rect x="182" y="148" width="36" height="20" rx="4" fill="#ffffff" pointer-events="none"/>
          <rect data-region="corpo" x="124" y="164" width="152" height="124" rx="24" fill="#ffffff"/>
          <circle data-region="painel" cx="200" cy="224" r="36" fill="#ffffff"/>
          <path data-region="estrela" d="M200 202l5.8 14 15.1 1.2-11.5 9.9 3.5 14.7L200 233.9l-12.9 7.9 3.5-14.7-11.5-9.9 15.1-1.2Z" fill="#ffffff"/>
          <path d="M200 60V50" pointer-events="none"/>
          <circle data-region="antena-luz" cx="200" cy="38" r="15" fill="#ffffff"/>
          <rect data-region="orelha-esq" x="114" y="90" width="28" height="38" rx="9" fill="#ffffff"/>
          <rect data-region="orelha-dir" x="258" y="90" width="28" height="38" rx="9" fill="#ffffff"/>
          <rect data-region="cabeca" x="140" y="60" width="120" height="94" rx="24" fill="#ffffff"/>
          <rect data-region="visor" x="156" y="88" width="88" height="36" rx="18" fill="#ffffff"/>
          <g pointer-events="none">
            <circle cx="182" cy="106" r="8" fill="#33304d" stroke="none"/>
            <circle cx="218" cy="106" r="8" fill="#33304d" stroke="none"/>
            <circle cx="179" cy="103" r="2.6" fill="#ffffff" stroke="none"/>
            <circle cx="215" cy="103" r="2.6" fill="#ffffff" stroke="none"/>
            <path d="M184 136c10 7 22 7 32 0"/>
            <g fill="#33304d" stroke="none" opacity=".45">
              <circle cx="142" cy="182" r="4"/>
              <circle cx="258" cy="182" r="4"/>
              <circle cx="142" cy="270" r="4"/>
              <circle cx="258" cy="270" r="4"/>
            </g>
          </g>
        </g>
      </svg>
    `,
  },
  {
    id: 'super-estrela',
    name: 'Super-estrela',
    emoji: '⭐',
    category: 'herois',
    accent: '#ffe066',
    description: 'Uma estrela heroína voando entre as nuvens.',
    svg: `
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400">
        <rect data-region="fundo" x="0" y="0" width="400" height="400" fill="#ffffff" stroke="none"/>
        <g pointer-events="none" opacity=".7">
          <circle cx="40" cy="250" r="5" fill="#ffe7a3"/>
          <circle cx="360" cy="250" r="4" fill="#ffd1dc"/>
          <circle cx="60" cy="350" r="4" fill="#c7f0e3"/>
          <circle cx="340" cy="356" r="4" fill="#d8ccff"/>
        </g>
        <g fill="none" stroke="#33304d" stroke-width="5" stroke-linecap="round" stroke-linejoin="round">
          <path data-region="nuvem-1" d="M24 96a18 18 0 0 1 6-34a24 24 0 0 1 44-8a22 22 0 0 1 34 24a16 16 0 0 1-8 18Z" fill="#ffffff"/>
          <path data-region="nuvem-2" d="M294 96a18 18 0 0 1 6-34a24 24 0 0 1 44-8a22 22 0 0 1 34 24a16 16 0 0 1-8 18Z" fill="#ffffff"/>
          <path data-region="capa" d="M150 250 112 376q88 16 176 0L250 250Z" fill="#ffffff"/>
          <path data-region="estrela" d="M200 56 241.2 139.4 333.1 152.7 266.6 217.6 282.3 309.3 200 266 117.7 309.3 133.4 217.6 66.9 152.7 158.8 139.4Z" fill="#ffffff"/>
          <path data-region="mascara" d="M146 176c36-13 72-13 108 0v26c-36 13-72 13-108 0Z" fill="#ffffff"/>
          <circle data-region="luva-esq" cx="72" cy="156" r="20" fill="#ffffff"/>
          <circle data-region="luva-dir" cx="328" cy="156" r="20" fill="#ffffff"/>
          <circle data-region="bota-esq" cx="122" cy="302" r="22" fill="#ffffff"/>
          <circle data-region="bota-dir" cx="278" cy="302" r="22" fill="#ffffff"/>
          <g pointer-events="none">
            <ellipse cx="176" cy="188" rx="9" ry="8" fill="#ffffff" stroke-width="3.5"/>
            <ellipse cx="224" cy="188" rx="9" ry="8" fill="#ffffff" stroke-width="3.5"/>
            <circle cx="177" cy="189" r="4" fill="#33304d" stroke="none"/>
            <circle cx="225" cy="189" r="4" fill="#33304d" stroke="none"/>
            <path d="M180 228c12 12 28 12 40 0"/>
            <circle cx="156" cy="224" r="8" fill="#ffb3c1" stroke="none" opacity=".75"/>
            <circle cx="244" cy="224" r="8" fill="#ffb3c1" stroke="none" opacity=".75"/>
            <path d="M30 200h26M22 226h22M344 200h26M356 226h22" stroke-width="4" opacity=".45"/>
          </g>
        </g>
      </svg>
    `,
  },
  {
    id: 'escudo',
    name: 'Escudo',
    emoji: '🛡️',
    category: 'herois',
    accent: '#8fb8ff',
    description: 'Um escudo de herói com asas e estrela.',
    svg: `
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400">
        <rect data-region="fundo" x="0" y="0" width="400" height="400" fill="#ffffff" stroke="none"/>
        <g pointer-events="none" opacity=".7">
          <circle cx="50" cy="60" r="5" fill="#ffe7a3"/>
          <circle cx="350" cy="60" r="4" fill="#ffd1dc"/>
          <circle cx="52" cy="340" r="4" fill="#c7f0e3"/>
          <circle cx="348" cy="340" r="4" fill="#d8ccff"/>
        </g>
        <g fill="none" stroke="#33304d" stroke-width="5" stroke-linecap="round" stroke-linejoin="round">
          <path data-region="asa-esq" d="M120 150c-40-10-80 0-100 30 24 0 40 6 50 16-20 4-34 16-40 32 22-6 44-4 62 4-12 10-18 24-16 40 16-14 36-20 54-20Z" fill="#ffffff"/>
          <path data-region="asa-dir" d="M280 150c40-10 80 0 100 30-24 0-40 6-50 16 20 4 34 16 40 32-22-6-44-4-62 4 12 10 18 24 16 40-16-14-36-20-54-20Z" fill="#ffffff"/>
          <path data-region="escudo" d="M200 60c40 22 80 28 116 26 4 120-36 210-116 260C120 296 80 206 84 86c36 2 76-4 116-26Z" fill="#ffffff"/>
          <path data-region="miolo" d="M200 88c32 16 62 22 90 22-2 96-34 168-90 208-56-40-88-112-90-208 28 0 58-6 90-22Z" fill="#ffffff"/>
          <circle data-region="circulo" cx="200" cy="192" r="54" fill="#ffffff"/>
          <path data-region="estrela" d="M200 152l10.6 25.4 27.4 2.2-20.9 18 6.4 26.8L200 210l-23.5 14.4 6.4-26.8-20.9-18 27.4-2.2Z" fill="#ffffff"/>
          <path data-region="faixa" d="M104 300h192l-16 24 16 24H104l16-24Z" fill="#ffffff"/>
          <g pointer-events="none" stroke-width="4">
            <path d="M200 26v-10M160 36l-6-8M240 36l6-8"/>
            <path d="M128 324h144" opacity=".4"/>
          </g>
        </g>
      </svg>
    `,
  },
  {
    id: 'mascara',
    name: 'Máscara',
    emoji: '🎭',
    category: 'herois',
    accent: '#b79cff',
    description: 'A máscara secreta do herói, com estrelas e nuvem.',
    svg: `
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400">
        <rect data-region="fundo" x="0" y="0" width="400" height="400" fill="#ffffff" stroke="none"/>
        <g pointer-events="none" opacity=".7">
          <circle cx="200" cy="60" r="5" fill="#ffe7a3"/>
          <circle cx="40" cy="320" r="4" fill="#ffd1dc"/>
          <circle cx="360" cy="320" r="4" fill="#c7f0e3"/>
          <circle cx="200" cy="110" r="4" fill="#d8ccff"/>
        </g>
        <g fill="none" stroke="#33304d" stroke-width="5" stroke-linecap="round" stroke-linejoin="round">
          <path data-region="estrela-1" d="M90 50l9 21.6 23.3 1.9-17.7 15.2 5.4 22.8L90 99.3l-20 12.2 5.4-22.8-17.7-15.2L81 71.6Z" fill="#ffffff"/>
          <path data-region="estrela-2" d="M310 50l9 21.6 23.3 1.9-17.7 15.2 5.4 22.8L310 99.3l-20 12.2 5.4-22.8-17.7-15.2L301 71.6Z" fill="#ffffff"/>
          <path data-region="nuvem" d="M100 370a30 30 0 0 1 4-58a40 40 0 0 1 72-18a44 44 0 0 1 78 10a32 32 0 0 1 46 40a26 26 0 0 1-10 26Z" fill="#ffffff"/>
          <path data-region="fita-esq" d="M66 186C40 170 16 176 8 196c20 0 32 8 42 20-16 10-22 28-18 46 18-16 32-32 40-48Z" fill="#ffffff"/>
          <path data-region="fita-dir" d="M334 186c26-16 50-10 58 10-20 0-32 8-42 20 16 10 22 28 18 46-18-16-32-32-40-48Z" fill="#ffffff"/>
          <path data-region="mascara" d="M60 190c20-60 90-74 140-40 50-34 120-20 140 40 10 34-6 70-40 80-36 10-70-4-100-30-30 26-64 40-100 30-34-10-50-46-40-80Z" fill="#ffffff"/>
          <ellipse data-region="olho-esq" cx="138" cy="204" rx="36" ry="26" fill="#ffffff"/>
          <ellipse data-region="olho-dir" cx="262" cy="204" rx="36" ry="26" fill="#ffffff"/>
          <circle data-region="joia" cx="200" cy="176" r="14" fill="#ffffff"/>
          <g pointer-events="none">
            <circle cx="142" cy="206" r="9" fill="#33304d" stroke="none"/>
            <circle cx="258" cy="206" r="9" fill="#33304d" stroke="none"/>
            <circle cx="138" cy="202" r="3" fill="#ffffff" stroke="none"/>
            <circle cx="254" cy="202" r="3" fill="#ffffff" stroke="none"/>
          </g>
        </g>
      </svg>
    `,
  },
  {
    id: 'tiranossauro',
    name: 'Tiranossauro',
    emoji: '🦖',
    category: 'dinossauros',
    accent: '#8fd694',
    description: 'Um tiranossauro de boca aberta e cauda levantada.',
    svg: `
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400">
        <rect data-region="fundo" x="0" y="0" width="400" height="400" fill="#ffffff" stroke="none"/>
        <g pointer-events="none" opacity=".7">
          <circle cx="128" cy="44" r="5" fill="#ffe7a3"/>
          <circle cx="28" cy="124" r="4" fill="#c7f0e3"/>
          <circle cx="376" cy="236" r="4" fill="#d8ccff"/>
          <path d="M26 390h44M332 390h36" fill="none" stroke="#a8e6cf" stroke-width="7" stroke-linecap="round"/>
        </g>
        <g fill="none" stroke="#33304d" stroke-width="5" stroke-linecap="round" stroke-linejoin="round">
          <circle data-region="sol" cx="64" cy="64" r="30" fill="#ffffff"/>
          <path data-region="chao" d="M0 342q100-18 200-4t200-8v70H0Z" fill="#ffffff"/>
          <path data-region="cauda" d="M124 202C88 200 52 182 22 144C26 194 58 244 138 276Z" fill="#ffffff"/>
          <path data-region="perna-esq" d="M132 244C126 270 124 302 132 332L190 334C194 304 192 274 184 242Z" fill="#ffffff"/>
          <path data-region="pe-esq" d="M122 332C136 322 176 322 196 334C206 340 204 352 192 356L120 356C106 350 108 338 122 332Z" fill="#ffffff"/>
          <path data-region="perna-dir" d="M220 242C212 274 210 304 214 334L272 332C280 302 278 270 270 244Z" fill="#ffffff"/>
          <path data-region="pe-dir" d="M216 334C232 324 272 324 292 336C302 342 300 352 288 356L214 356C200 352 202 340 216 334Z" fill="#ffffff"/>
          <path data-region="corpo" d="M112 236C112 190 162 166 206 166C252 166 288 194 288 236C288 268 256 284 202 284C150 284 112 266 112 236Z" fill="#ffffff"/>
          <ellipse data-region="barriga" cx="200" cy="250" rx="64" ry="30" fill="#ffffff"/>
          <path data-region="pescoco" d="M228 206C232 158 256 116 292 94L330 118C306 136 288 168 280 212Z" fill="#ffffff"/>
          <path data-region="cabeca" d="M252 108C248 64 288 36 338 38C376 40 398 64 396 92C394 108 386 120 368 124C338 130 306 130 282 124C264 120 254 114 252 108Z" fill="#ffffff"/>
          <path data-region="mandibula" d="M282 138C320 138 360 148 390 158C392 184 366 204 334 204C306 204 286 188 278 164Z" fill="#ffffff"/>
          <path data-region="braco" d="M244 206C258 200 276 204 288 216C292 224 284 232 276 228L262 220L252 232C244 230 240 218 244 206Z" fill="#ffffff"/>
          <path data-region="pedra" d="M312 352C320 322 344 308 372 320C384 324 394 336 398 352Z" fill="#ffffff"/>
          <g pointer-events="none">
            <circle cx="352" cy="80" r="9" fill="#33304d" stroke="none"/>
            <circle cx="348.5" cy="76.5" r="3" fill="#ffffff" stroke="none"/>
            <path d="M336 62c10-5 20-4 28 1" stroke-width="3.5"/>
            <ellipse cx="384" cy="98" rx="4" ry="3" fill="#33304d" stroke="none"/>
            <circle cx="316" cy="100" r="9" fill="#ffb3c1" stroke="none" opacity=".75"/>
            <path d="M300 127.5L308 139L316 128.5M330 128.5L338 140L346 128.3M360 125.5L368 137L376 121" fill="#ffffff" stroke-width="3.5"/>
            <path d="M310 140L319 132L328 141.6M336 143.5L345 135L354 147.8" fill="#ffffff" stroke-width="3.5"/>
            <path d="M140 344v8M154 346v8M168 346v8M238 346v8M252 346v8M266 344v8" stroke-width="3.5" opacity=".5"/>
            <path d="M268 218l10 4M268 226l8 4" stroke-width="3.5" opacity=".6"/>
            <path d="M150 186c10 8 10 22 0 30M172 178c12 12 12 32 0 44M194 176c12 14 12 38 0 52" stroke-width="3.5" opacity=".3"/>
            <path d="M264 150c4 12 4 24 0 36" stroke-width="3.5" opacity=".35"/>
          </g>
        </g>
      </svg>
    `,
  },
  {
    id: 'triceratops',
    name: 'Tricrátops',
    emoji: '🦏',
    category: 'dinossauros',
    accent: '#f6b26b',
    description: 'Um tricerátops de gola aberta e três chifres.',
    svg: `
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400">
        <rect data-region="fundo" x="0" y="0" width="400" height="400" fill="#ffffff" stroke="none"/>
        <g pointer-events="none" opacity=".7">
          <circle cx="168" cy="60" r="5" fill="#ffe7a3"/>
          <circle cx="372" cy="90" r="4" fill="#ffd1dc"/>
          <circle cx="42" cy="150" r="4" fill="#c7f0e3"/>
          <circle cx="362" cy="276" r="4" fill="#d8ccff"/>
          <path d="M26 388h40M334 388h42" fill="none" stroke="#a8e6cf" stroke-width="7" stroke-linecap="round"/>
        </g>
        <g fill="none" stroke="#33304d" stroke-width="5" stroke-linecap="round" stroke-linejoin="round">
          <circle data-region="sol" cx="58" cy="64" r="30" fill="#ffffff"/>
          <path data-region="nuvem" d="M140 86a18 18 0 0 1 14-28 24 24 0 0 1 42 6 16 16 0 0 1 10 30h-56a12 12 0 0 1-10-8Z" fill="#ffffff"/>
          <path data-region="chao" d="M0 342q100-20 200-4t200-8v70H0Z" fill="#ffffff"/>
          <path data-region="arbusto" d="M20 342c-6-22 6-40 24-44 2-20 24-30 40-20 14-8 34 0 36 20 14 4 22 20 16 44Z" fill="#ffffff"/>
          <path data-region="gola" d="M216 158C210 106 246 68 294 68s74 38 64 92c-8 44-40 74-74 74s-64-34-68-76Z" fill="#ffffff"/>
          <path data-region="cauda" d="M108 242C76 240 44 218 24 186c8 36 34 66 78 86Z" fill="#ffffff"/>
          <path data-region="perna-esq" d="M126 280c-8 22-6 42 2 60h48c-8-22-8-44-2-62Z" fill="#ffffff"/>
          <path data-region="perna-dir" d="M214 282c-8 22-6 42 2 58h48c-8-22-8-42-2-60Z" fill="#ffffff"/>
          <path data-region="corpo" d="M96 250c0-44 40-74 94-74 48 0 86 26 92 66 4 34-28 58-90 58-60 0-96-18-96-50Z" fill="#ffffff"/>
          <ellipse data-region="barriga" cx="184" cy="278" rx="58" ry="30" fill="#ffffff"/>
          <path data-region="cabeca" d="M256 146c0-26 22-46 50-48 22-2 40 8 50 24l26 30c8 10 2 26-12 28l-58 6c-32 0-56-12-56-40Z" fill="#ffffff"/>
          <path data-region="chifre-1" d="M280 108c-4-30 8-56 30-74l16 16c-16 16-24 36-22 60Z" fill="#ffffff"/>
          <path data-region="chifre-2" d="M258 120c-12-24-10-50 4-72l18 10c-10 18-10 38 0 58Z" fill="#ffffff"/>
          <path data-region="chifre-nariz" d="M348 128c2-22 14-38 32-48l6 18c-12 8-20 20-22 34Z" fill="#ffffff"/>
          <g pointer-events="none">
            <circle cx="326" cy="140" r="7" fill="#33304d" stroke="none"/>
            <circle cx="323" cy="137" r="2.5" fill="#ffffff" stroke="none"/>
            <circle cx="370" cy="166" r="3.5" fill="#33304d" stroke="none"/>
            <path d="M312 166c10 7 20 7 28 0" stroke-width="3.5"/>
            <circle cx="300" cy="160" r="9" fill="#ffb3c1" stroke="none" opacity=".75"/>
            <g fill="#ffe7a3" stroke="none" opacity=".85">
              <circle cx="250" cy="112" r="5"/>
              <circle cx="228" cy="146" r="5"/>
              <circle cx="240" cy="192" r="5"/>
              <circle cx="286" cy="82" r="5"/>
              <circle cx="334" cy="84" r="5"/>
              <circle cx="360" cy="128" r="5"/>
              <circle cx="346" cy="200" r="5"/>
              <circle cx="296" cy="222" r="5"/>
              <circle cx="252" cy="212" r="5"/>
            </g>
            <path d="M138 336v8M152 336v8M166 336v8M226 338v8M240 338v8M254 338v8" stroke-width="3.5" opacity=".5"/>
            <path d="M312 300c14 8 26 18 36 30M90 352c14-4 28-4 42 0" stroke-width="3.5" opacity=".4"/>
          </g>
        </g>
      </svg>
    `,
  },
  {
    id: 'estegossauro',
    name: 'Estegossauro',
    emoji: '🦎',
    category: 'dinossauros',
    accent: '#7fd1c1',
    description: 'Um estegossauro com quatro placas pontudas nas costas.',
    svg: `
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400">
        <rect data-region="fundo" x="0" y="0" width="400" height="400" fill="#ffffff" stroke="none"/>
        <g pointer-events="none" opacity=".7">
          <circle cx="132" cy="44" r="5" fill="#ffe7a3"/>
          <circle cx="374" cy="120" r="4" fill="#ffd1dc"/>
          <circle cx="42" cy="130" r="4" fill="#c7f0e3"/>
          <circle cx="30" cy="300" r="4" fill="#d8ccff"/>
          <path d="M280 388h46" fill="none" stroke="#a8e6cf" stroke-width="7" stroke-linecap="round"/>
        </g>
        <g fill="none" stroke="#33304d" stroke-width="5" stroke-linecap="round" stroke-linejoin="round">
          <circle data-region="sol" cx="60" cy="64" r="30" fill="#ffffff"/>
          <path data-region="nuvem" d="M310 76a18 18 0 0 1 14-28 22 22 0 0 1 40 6 15 15 0 0 1 8 28h-52a12 12 0 0 1-10-6Z" fill="#ffffff"/>
          <path data-region="chao" d="M0 344q100-20 200-4t200-8v68H0Z" fill="#ffffff"/>
          <path data-region="arbusto" d="M292 344c-2-22 8-40 26-44 4-20 26-30 42-18 14-8 30 4 30 24 8 6 12 24 4 38Z" fill="#ffffff"/>
          <path data-region="placa-1" d="M124 192c-10-38-6-70 14-98 20 24 30 56 26 98Z" fill="#ffffff"/>
          <path data-region="placa-2" d="M170 180c-8-46 0-84 24-116 22 32 30 70 20 116Z" fill="#ffffff"/>
          <path data-region="placa-3" d="M220 176c-4-48 6-86 32-116 20 34 24 74 12 116Z" fill="#ffffff"/>
          <path data-region="placa-4" d="M264 188c0-42 14-76 42-100 12 34 8 72-10 100Z" fill="#ffffff"/>
          <path data-region="cauda" d="M104 250C72 246 44 224 24 196c4 40 30 74 76 94Z" fill="#ffffff"/>
          <path data-region="perna-esq" d="M128 290c-8 22-6 42 2 56h46c-8-18-8-38-2-56Z" fill="#ffffff"/>
          <path data-region="perna-dir" d="M230 290c-8 22-6 42 2 56h46c-8-18-8-38-2-56Z" fill="#ffffff"/>
          <path data-region="corpo" d="M96 244c0-44 42-74 104-74s104 30 104 74c0 38-36 58-104 58s-104-20-104-58Z" fill="#ffffff"/>
          <ellipse data-region="barriga" cx="200" cy="274" rx="72" ry="28" fill="#ffffff"/>
          <path data-region="cabeca" d="M296 222c26-12 58-8 76 12 14 16 10 40-10 48-24 10-54 4-70-16Z" fill="#ffffff"/>
          <g pointer-events="none">
            <circle cx="346" cy="240" r="7" fill="#33304d" stroke="none"/>
            <circle cx="343" cy="237" r="2.5" fill="#ffffff" stroke="none"/>
            <path d="M336 260c10 6 20 4 26-4" stroke-width="3.5"/>
            <circle cx="320" cy="256" r="8" fill="#ffb3c1" stroke="none" opacity=".75"/>
            <path d="M30 204l-18-10 14 22M42 222l-18-6 16 18M60 240l-18 0 18 12" stroke-width="4" opacity=".8"/>
            <path d="M140 336v8M154 336v8M168 336v8M242 338v8M256 338v8M270 338v8" stroke-width="3.5" opacity=".5"/>
            <g fill="#ffe7a3" stroke="none" opacity=".85">
              <circle cx="146" cy="226" r="5"/>
              <circle cx="184" cy="212" r="5"/>
              <circle cx="222" cy="220" r="5"/>
              <circle cx="258" cy="238" r="5"/>
              <circle cx="168" cy="256" r="4"/>
              <circle cx="240" cy="262" r="4"/>
            </g>
            <path d="M120 144l6 10M164 108l6 12M242 106l4 12M302 128l2 10" stroke-width="3.5" opacity=".45"/>
          </g>
        </g>
      </svg>
    `,
  },
  {
    id: 'braquiossauro',
    name: 'Braquiossauro',
    emoji: '🦕',
    category: 'dinossauros',
    accent: '#b7d67a',
    description: 'Um braquiossauro de pescoço comprido comendo folhinhas.',
    svg: `
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400">
        <rect data-region="fundo" x="0" y="0" width="400" height="400" fill="#ffffff" stroke="none"/>
        <g pointer-events="none" opacity=".7">
          <circle cx="160" cy="50" r="4" fill="#ffe7a3"/>
          <circle cx="294" cy="84" r="4" fill="#ffd1dc"/>
          <circle cx="356" cy="170" r="4" fill="#c7f0e3"/>
          <circle cx="104" cy="140" r="4" fill="#d8ccff"/>
          <path d="M60 388h50M300 388h44" fill="none" stroke="#a8e6cf" stroke-width="7" stroke-linecap="round"/>
        </g>
        <g fill="none" stroke="#33304d" stroke-width="5" stroke-linecap="round" stroke-linejoin="round">
          <circle data-region="sol" cx="216" cy="58" r="26" fill="#ffffff"/>
          <path data-region="nuvem" d="M44 82a16 16 0 0 1 12-24 20 20 0 0 1 36 6 14 14 0 0 1 6 26h-46a10 10 0 0 1-8-8Z" fill="#ffffff"/>
          <path data-region="montanha" d="M12 318 88 196l52 70 42-44 60 96Z" fill="#ffffff"/>
          <path data-region="chao" d="M0 320q100-16 200-2t200-4v86H0Z" fill="#ffffff"/>
          <path data-region="arvore" d="M330 322c0-14 2-28 6-40-16 6-32 0-42-14 12-10 28-12 42-8-6-14-2-32 12-44 14 12 20 30 14 46 10-4 22-2 30 8-10 14-24 18-40 12 4 12 6 26 8 40Z" fill="#ffffff"/>
          <path data-region="perna-1" d="M124 286h38l-4 62c0 6-6 8-13 8s-15-2-15-8Z" fill="#ffffff"/>
          <path data-region="perna-2" d="M170 290h38l-4 60c0 6-6 8-13 8s-15-2-15-8Z" fill="#ffffff"/>
          <path data-region="perna-3" d="M216 290h38l-4 60c0 6-6 8-13 8s-15-2-15-8Z" fill="#ffffff"/>
          <path data-region="perna-4" d="M262 286h38l-4 62c0 6-6 8-13 8s-15-2-15-8Z" fill="#ffffff"/>
          <path data-region="cauda" d="M110 246C76 240 44 218 20 190c6 40 34 72 84 92Z" fill="#ffffff"/>
          <path data-region="corpo" d="M104 250c0-42 42-70 98-70s98 28 98 70c0 38-38 58-98 58s-98-20-98-58Z" fill="#ffffff"/>
          <ellipse data-region="barriga" cx="198" cy="280" rx="62" ry="28" fill="#ffffff"/>
          <path data-region="pescoco" d="M230 206c0-46 18-88 52-118l38 26c-28 26-42 58-40 92Z" fill="#ffffff"/>
          <path data-region="cabeca" d="M298 92c0-26 22-44 50-44 24 0 42 14 46 34 2 20-12 36-32 42l-48 6Z" fill="#ffffff"/>
          <g pointer-events="none">
            <circle cx="346" cy="86" r="7" fill="#33304d" stroke="none"/>
            <circle cx="343" cy="83" r="2.5" fill="#ffffff" stroke="none"/>
            <path d="M350 106c10 6 20 4 26-4" stroke-width="3.5"/>
            <circle cx="320" cy="100" r="8" fill="#ffb3c1" stroke="none" opacity=".75"/>
            <path d="M378 110c8-8 16-10 24-6M374 114c6-12 10-22 10-34" stroke-width="3.5" opacity=".8"/>
            <g fill="#8fd694" stroke="none" opacity=".8">
              <circle cx="264" cy="146" r="5"/>
              <circle cx="248" cy="172" r="5"/>
              <circle cx="262" cy="184" r="4"/>
              <circle cx="282" cy="166" r="4"/>
            </g>
            <path d="M138 346v8M154 346v8M170 348v8M182 348v8M198 348v8M214 350v8M228 350v8M244 350v8M272 346v8M288 346v8M304 346v8" stroke-width="3.5" opacity=".5"/>
            <path d="M350 306l6 10M338 314l12 4M352 292c8-4 16-2 22 4" stroke-width="3.5" opacity=".5"/>
          </g>
        </g>
      </svg>
    `,
  },
  {
    id: 'pterodactilo',
    name: 'Pterodáctilo',
    emoji: '🦅',
    category: 'dinossauros',
    accent: '#a9c7ff',
    description: 'Um pterodáctilo de asas abertas voando sobre as montanhas.',
    svg: `
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400">
        <rect data-region="fundo" x="0" y="0" width="400" height="400" fill="#ffffff" stroke="none"/>
        <g pointer-events="none" opacity=".7">
          <circle cx="116" cy="112" r="5" fill="#ffe7a3"/>
          <circle cx="330" cy="104" r="4" fill="#ffd1dc"/>
          <circle cx="48" cy="216" r="4" fill="#c7f0e3"/>
          <circle cx="370" cy="232" r="4" fill="#d8ccff"/>
          <circle cx="112" cy="378" r="4" fill="#ffe7a3"/>
        </g>
        <g fill="none" stroke="#33304d" stroke-width="5" stroke-linecap="round" stroke-linejoin="round">
          <circle data-region="sol" cx="62" cy="64" r="30" fill="#ffffff"/>
          <path data-region="nuvem-1" d="M286 78a18 18 0 0 1 14-28 22 22 0 0 1 40 6 15 15 0 0 1 8 28h-52a12 12 0 0 1-10-6Z" fill="#ffffff"/>
          <path data-region="nuvem-2" d="M126 62a16 16 0 0 1 12-24 20 20 0 0 1 36 6 14 14 0 0 1 6 26h-46a10 10 0 0 1-8-8Z" fill="#ffffff"/>
          <path data-region="montanha" d="M0 400V356l64-72 70 58 72-86 96 84 52-42 46 38v64Z" fill="#ffffff"/>
          <path data-region="asa-esq" d="M188 224C142 172 88 136 22 122c14 46 50 88 108 110 24 10 44 12 58 14Z" fill="#ffffff"/>
          <path data-region="asa-dir" d="M212 224c46-52 100-88 166-102-14 46-50 88-108 110-24 10-44 12-58 14Z" fill="#ffffff"/>
          <path data-region="cauda" d="M176 276c-26 10-46 28-58 54 28-8 54-22 74-42Z" fill="#ffffff"/>
          <path data-region="crista" d="M238 160c-14-28-8-56 14-76 10 26 26 46 44 60Z" fill="#ffffff"/>
          <path data-region="corpo" d="M168 240c0-30 16-52 34-62 18 10 34 32 34 62 0 28-12 48-34 58-22-10-34-30-34-58Z" fill="#ffffff"/>
          <path data-region="barriga" d="M184 244c0-18 8-32 18-40 10 8 18 22 18 40 0 18-8 32-18 40-10-8-18-22-18-40Z" fill="#ffffff"/>
          <path data-region="cabeca" d="M220 190c-2-26 16-46 42-48 26-2 46 16 48 40 2 24-16 42-42 46-26 4-46-12-48-38Z" fill="#ffffff"/>
          <path data-region="bico" d="M298 176c30-8 62-8 92 4-28 20-60 26-94 14Z" fill="#ffffff"/>
          <path data-region="perna-esq" d="M174 276c-18 18-18 42-6 56 12 4 24-2 28-14l2-36Z" fill="#ffffff"/>
          <path data-region="perna-dir" d="M226 276c18 18 18 42 6 56-12 4-24-2-28-14l-2-36Z" fill="#ffffff"/>
          <g pointer-events="none">
            <circle cx="270" cy="180" r="7" fill="#33304d" stroke="none"/>
            <circle cx="267" cy="177" r="2.5" fill="#ffffff" stroke="none"/>
            <path d="M300 192c10 4 20 4 30 0" stroke-width="3.5"/>
            <circle cx="292" cy="196" r="8" fill="#ffb3c1" stroke="none" opacity=".75"/>
            <path d="M58 142c24 8 44 20 62 36M82 150l-6 24M116 164l-8 26M148 188l-10 24M356 138c-12 8-24 16-34 26M366 130l-10 22M342 144l-8 22" stroke-width="3" opacity=".4"/>
            <path d="M256 104l-10 18M270 118l-12 14" stroke-width="3.5" opacity=".45"/>
            <path d="M170 322l8 10M184 326l4 10M216 322l-8 10M202 326l-4 10" stroke-width="3.5" opacity=".5"/>
          </g>
        </g>
      </svg>
    `,
  },
  {
    id: 'vulcao',
    name: 'Vulcão',
    emoji: '🌋',
    category: 'dinossauros',
    accent: '#ff9a76',
    description: 'Um vulcão em erupção com lava descendo e fumaça subindo.',
    svg: `
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400">
        <rect data-region="fundo" x="0" y="0" width="400" height="400" fill="#ffffff" stroke="none"/>
        <g pointer-events="none" opacity=".7">
          <circle cx="118" cy="204" r="5" fill="#ffe7a3"/>
          <circle cx="336" cy="214" r="4" fill="#ffd1dc"/>
          <circle cx="26" cy="176" r="4" fill="#c7f0e3"/>
          <circle cx="378" cy="292" r="4" fill="#d8ccff"/>
          <path d="M12 388h36M228 390h34" fill="none" stroke="#a8e6cf" stroke-width="7" stroke-linecap="round"/>
        </g>
        <g fill="none" stroke="#33304d" stroke-width="5" stroke-linecap="round" stroke-linejoin="round">
          <circle data-region="sol" cx="52" cy="56" r="26" fill="#ffffff"/>
          <path data-region="nuvem-1" d="M326 108a14 14 0 0 1 10-22 18 18 0 0 1 32 6 12 12 0 0 1 4 24h-40a8 8 0 0 1-6-8Z" fill="#ffffff"/>
          <path data-region="montanha-esq" d="M0 356 66 236l74 90v30Z" fill="#ffffff"/>
          <path data-region="montanha-dir" d="M262 356l62-108 76 80v28Z" fill="#ffffff"/>
          <path data-region="chao" d="M0 356q100-12 200-2t200-4v50H0Z" fill="#ffffff"/>
          <path data-region="fumaca-2" d="M48 150c-8-18 6-34 26-34 8-16 32-24 50-12 18-8 40 4 40 24 12 4 16 22 6 34-14 8-38 6-58 4-24 2-52 0-64-16Z" fill="#ffffff"/>
          <path data-region="fumaca-1" d="M152 96c-8-22 8-42 34-42 10-20 40-30 64-16 24-12 52 4 54 30 16 6 22 28 10 42-16 12-48 8-76 4-30 4-66 2-86-18Z" fill="#ffffff"/>
          <path data-region="vulcao" d="M84 358C126 300 142 234 150 164H250C258 234 274 300 316 358Z" fill="#ffffff"/>
          <ellipse data-region="cratera" cx="200" cy="164" rx="54" ry="20" fill="#ffffff"/>
          <path data-region="lava-topo" d="M160 164c10-12 24-18 40-18s30 6 40 18c-10 10-24 16-40 16s-30-6-40-16Z" fill="#ffffff"/>
          <path data-region="lava-rio" d="M186 174C178 206 212 232 198 262C186 288 162 302 170 328C176 344 202 352 236 350L254 352C226 338 206 326 202 306C198 288 218 268 228 244C236 224 226 194 220 174Z" fill="#ffffff"/>
          <path data-region="lava-gota" d="M154 174C142 192 154 212 142 232C134 246 120 252 126 266C132 278 150 276 156 262C164 242 162 222 170 202C174 190 174 180 172 174Z" fill="#ffffff"/>
          <path data-region="pedra-esq" d="M20 358c4-28 28-44 54-34 16 6 26 18 30 34Z" fill="#ffffff"/>
          <path data-region="pedra-dir" d="M296 358c4-26 26-40 50-32 16 6 28 18 32 32Z" fill="#ffffff"/>
          <g pointer-events="none">
            <circle cx="180" cy="56" r="8" fill="#e9e4f5" stroke="none" opacity=".9"/>
            <circle cx="286" cy="46" r="6" fill="#e9e4f5" stroke="none" opacity=".9"/>
            <circle cx="126" cy="84" r="7" fill="#e9e4f5" stroke="none" opacity=".9"/>
            <circle cx="232" cy="138" r="4" fill="#ffb36b" stroke="none" opacity=".85"/>
            <circle cx="172" cy="136" r="3.5" fill="#ffb36b" stroke="none" opacity=".85"/>
            <path d="M166 210c8 10 14 20 12 32M232 240c-8 10-12 22-8 34M186 300c-8 8-12 18-8 28" stroke-width="3.5" opacity=".4"/>
            <path d="M104 338c8-8 18-8 26 0M286 340c8-8 18-8 26 0" stroke-width="3.5" opacity=".4"/>
          </g>
        </g>
      </svg>
    `,
  },
  {
    id: 'ovo-de-dino',
    name: 'Ovo de dino',
    emoji: '🥚',
    category: 'dinossauros',
    accent: '#ffd88a',
    description: 'Um ovo de dinossauro rachado com o bebê espiando do ninho.',
    svg: `
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400">
        <rect data-region="fundo" x="0" y="0" width="400" height="400" fill="#ffffff" stroke="none"/>
        <g pointer-events="none" opacity=".7">
          <circle cx="252" cy="44" r="5" fill="#ffe7a3"/>
          <circle cx="364" cy="128" r="4" fill="#ffd1dc"/>
          <circle cx="198" cy="64" r="4" fill="#c7f0e3"/>
          <circle cx="366" cy="264" r="4" fill="#d8ccff"/>
          <path d="M170 390h44" fill="none" stroke="#a8e6cf" stroke-width="7" stroke-linecap="round"/>
        </g>
        <g fill="none" stroke="#33304d" stroke-width="5" stroke-linecap="round" stroke-linejoin="round">
          <circle data-region="sol" cx="64" cy="64" r="30" fill="#ffffff"/>
          <path data-region="nuvem" d="M120 78a16 16 0 0 1 12-24 20 20 0 0 1 36 6 14 14 0 0 1 6 26h-46a10 10 0 0 1-8-8Z" fill="#ffffff"/>
          <path data-region="chao" d="M0 338q100-16 200-2t200-8v72H0Z" fill="#ffffff"/>
          <path data-region="folha-esq" d="M28 344c-10-56 6-104 46-134 28 36 32 84 8 134Z" fill="#ffffff"/>
          <path data-region="folha-dir" d="M372 344c10-56-6-104-46-134-28 36-32 84-8 134Z" fill="#ffffff"/>
          <path data-region="ninho" d="M74 330c0-24 22-38 48-40h156c26 2 48 16 48 40 0 26-50 44-126 44s-126-18-126-44Z" fill="#ffffff"/>
          <path data-region="palha-esq" d="M56 338c-8-30 0-56 22-74 12 22 14 48 6 74Z" fill="#ffffff"/>
          <path data-region="palha-dir" d="M344 338c8-30 0-56-22-74-12 22-14 48-6 74Z" fill="#ffffff"/>
          <path data-region="bebe-cauda" d="M232 258c28-8 48-26 58-52 10 30-6 60-42 76Z" fill="#ffffff"/>
          <path data-region="bebe-corpo" d="M160 274c0-38 16-64 40-64s40 26 40 64v4h-80Z" fill="#ffffff"/>
          <path data-region="bebe-cabeca" d="M166 172c0-24 14-40 34-40s34 16 34 40c0 22-14 38-34 38s-34-16-34-38Z" fill="#ffffff"/>
          <path data-region="casca-ovo" d="M136 262c-6 30 4 58 26 74 26 16 58 16 84 0 22-16 30-44 24-74l-18 16-16-22-20 20-22-20-18 22-16-18-12 20Z" fill="#ffffff"/>
          <path data-region="tampa-ovo" d="M212 140c8-34 38-56 76-56 34 0 62 18 72 44l-20 6-8-12-16 18-14-14-18 16-16-12-16 14-12-12-10 14Z" fill="#ffffff"/>
          <path data-region="lasca-ovo" d="M296 204l42-28 6 40-26 16Z" fill="#ffffff"/>
          <g pointer-events="none">
            <circle cx="184" cy="172" r="6.5" fill="#33304d" stroke="none"/>
            <circle cx="216" cy="172" r="6.5" fill="#33304d" stroke="none"/>
            <circle cx="181" cy="169" r="2.3" fill="#ffffff" stroke="none"/>
            <circle cx="213" cy="169" r="2.3" fill="#ffffff" stroke="none"/>
            <path d="M188 190c8 8 16 8 24 0" stroke-width="3.5"/>
            <circle cx="172" cy="188" r="7" fill="#ffb3c1" stroke="none" opacity=".75"/>
            <circle cx="228" cy="188" r="7" fill="#ffb3c1" stroke="none" opacity=".75"/>
            <path d="M170 146l10-12M200 138l8-14M228 148l10-10" stroke-width="3.5" opacity=".5"/>
            <g fill="#ffe7a3" stroke="none" opacity=".85">
              <circle cx="176" cy="302" r="7"/>
              <circle cx="226" cy="320" r="8"/>
              <circle cx="254" cy="290" r="6"/>
            </g>
            <path d="M252 110c14 4 28 14 38 28M276 88c8 12 12 26 12 40" stroke-width="3.5" opacity=".4"/>
            <path d="M92 346c18 12 42 20 70 22M308 346c-18 12-42 20-70 22M120 366c24 8 52 12 80 12M280 366c-24 8-52 12-80 12" stroke-width="3" opacity=".45"/>
            <path d="M34 310c14-34 30-62 52-84M46 302l-12-16M58 282l-12-14M366 310c-14-34-30-62-52-84M354 302l12-16M342 282l12-14" stroke-width="3" opacity=".4"/>
          </g>
        </g>
      </svg>
    `,
  },
  {
    id: 'pegadas',
    name: 'Pegadas',
    emoji: '🐾',
    category: 'dinossauros',
    accent: '#d9b28c',
    description: 'Pegadas de dinossauro formando uma trilha até o vulcão.',
    svg: `
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400">
        <rect data-region="fundo" x="0" y="0" width="400" height="400" fill="#ffffff" stroke="none"/>
        <g pointer-events="none" opacity=".7">
          <circle cx="210" cy="58" r="5" fill="#ffe7a3"/>
          <circle cx="380" cy="110" r="4" fill="#ffd1dc"/>
          <circle cx="150" cy="130" r="4" fill="#c7f0e3"/>
          <circle cx="44" cy="272" r="4" fill="#d8ccff"/>
          <path d="M118 394h34M160 394h20" fill="none" stroke="#a8e6cf" stroke-width="6" stroke-linecap="round"/>
        </g>
        <g fill="none" stroke="#33304d" stroke-width="5" stroke-linecap="round" stroke-linejoin="round">
          <circle data-region="sol" cx="64" cy="62" r="30" fill="#ffffff"/>
          <path data-region="nuvem" d="M296 78a18 18 0 0 1 14-28 22 22 0 0 1 40 6 15 15 0 0 1 8 28h-52a12 12 0 0 1-10-6Z" fill="#ffffff"/>
          <path data-region="montanha-esq" d="M0 224l66-92 58 92Z" fill="#ffffff"/>
          <path data-region="montanha-dir" d="M284 224l58-84 58 84Z" fill="#ffffff"/>
          <path data-region="chao" d="M0 222q100-26 200-8t200-8v194H0Z" fill="#ffffff"/>
          <path data-region="vulcao" d="M124 218l52-104h48l52 104Z" fill="#ffffff"/>
          <g data-region="pata-1" transform="translate(64 338) rotate(-24) scale(0.8)" fill="#ffffff">
            <path d="M-28 2c0-16 12-26 28-26s28 10 28 26c0 12-12 20-28 20s-28-8-28-20Z"/>
            <path d="M-26 0c-12-18-14-36-6-48 10 6 18 22 20 40Z"/>
            <path d="M-10-14c-4-24-2-42 10-52 12 10 14 28 10 52Z"/>
            <path d="M10-2c2-18 10-34 20-40 8 12 6 30-6 48Z"/>
          </g>
          <g data-region="pata-2" transform="translate(140 304) rotate(-6) scale(0.8)" fill="#ffffff">
            <path d="M-28 2c0-16 12-26 28-26s28 10 28 26c0 12-12 20-28 20s-28-8-28-20Z"/>
            <path d="M-26 0c-12-18-14-36-6-48 10 6 18 22 20 40Z"/>
            <path d="M-10-14c-4-24-2-42 10-52 12 10 14 28 10 52Z"/>
            <path d="M10-2c2-18 10-34 20-40 8 12 6 30-6 48Z"/>
          </g>
          <g data-region="pata-3" transform="translate(196 252) rotate(-18) scale(0.8)" fill="#ffffff">
            <path d="M-28 2c0-16 12-26 28-26s28 10 28 26c0 12-12 20-28 20s-28-8-28-20Z"/>
            <path d="M-26 0c-12-18-14-36-6-48 10 6 18 22 20 40Z"/>
            <path d="M-10-14c-4-24-2-42 10-52 12 10 14 28 10 52Z"/>
            <path d="M10-2c2-18 10-34 20-40 8 12 6 30-6 48Z"/>
          </g>
          <g data-region="pata-4" transform="translate(256 282) rotate(8) scale(0.8)" fill="#ffffff">
            <path d="M-28 2c0-16 12-26 28-26s28 10 28 26c0 12-12 20-28 20s-28-8-28-20Z"/>
            <path d="M-26 0c-12-18-14-36-6-48 10 6 18 22 20 40Z"/>
            <path d="M-10-14c-4-24-2-42 10-52 12 10 14 28 10 52Z"/>
            <path d="M10-2c2-18 10-34 20-40 8 12 6 30-6 48Z"/>
          </g>
          <g data-region="pata-5" transform="translate(326 246) rotate(10) scale(0.8)" fill="#ffffff">
            <path d="M-28 2c0-16 12-26 28-26s28 10 28 26c0 12-12 20-28 20s-28-8-28-20Z"/>
            <path d="M-26 0c-12-18-14-36-6-48 10 6 18 22 20 40Z"/>
            <path d="M-10-14c-4-24-2-42 10-52 12 10 14 28 10 52Z"/>
            <path d="M10-2c2-18 10-34 20-40 8 12 6 30-6 48Z"/>
          </g>
          <path data-region="arbusto-esq" d="M14 230c-4-20 8-36 24-40 4-18 24-28 38-16 14-8 32 2 32 20 12 6 16 24 8 36Z" fill="#ffffff"/>
          <path data-region="arbusto-dir" d="M310 372c-2-20 8-36 24-40 4-16 22-24 36-12 12-6 24 4 24 20 8 6 10 20 4 32Z" fill="#ffffff"/>
          <path data-region="pedra" d="M14 398c2-24 20-40 44-38 20 2 36 16 44 38Z" fill="#ffffff"/>
          <g pointer-events="none">
            <ellipse cx="200" cy="115" rx="28" ry="6" stroke-width="3.5" opacity=".55"/>
            <circle cx="188" cy="96" r="11" fill="#e9e4f5" stroke="none" opacity=".9"/>
            <circle cx="206" cy="76" r="8" fill="#e9e4f5" stroke="none" opacity=".85"/>
            <circle cx="174" cy="78" r="6" fill="#e9e4f5" stroke="none" opacity=".8"/>
            <circle cx="192" cy="62" r="4" fill="#ffe7a3" stroke="none" opacity=".85"/>
            <circle cx="216" cy="102" r="3" fill="#ffb36b" stroke="none" opacity=".85"/>
            <path d="M36 364l6 10M48 352l8 8M360 364l-6 8M368 350l-8 8M130 388l4 8M150 384l4 8M246 388l4 8" stroke-width="3.5" opacity=".45"/>
            <circle cx="64" cy="62" r="40" stroke-width="3" opacity=".4"/>
            <path d="M64 10v-6M64 120v-6M12 62h-6M122 62h-6M27 25l-4-4M101 99l-4-4M101 25l4-4M27 99l4-4" stroke-width="3.5" opacity=".45"/>
          </g>
        </g>
      </svg>
    `,
  },
  {
    id: 'polvo',
    name: 'Polvo',
    emoji: '🐙',
    category: 'fundo-do-mar',
    accent: '#c39bff',
    description: 'Um polvo sorridente de braços enrolados.',
    svg: `
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400">
        <rect data-region="fundo" x="0" y="0" width="400" height="400" fill="#ffffff" stroke="none"/>
        <g pointer-events="none" opacity=".7">
          <circle cx="120" cy="166" r="5" fill="#ffe7a3"/>
          <circle cx="300" cy="42" r="4" fill="#ffd1dc"/>
          <circle cx="30" cy="230" r="4" fill="#c7f0e3"/>
          <circle cx="376" cy="230" r="4" fill="#d8ccff"/>
          <path d="M118 392h42M236 392h30" fill="none" stroke="#a8e6cf" stroke-width="7" stroke-linecap="round"/>
        </g>
        <g fill="none" stroke="#33304d" stroke-width="5" stroke-linecap="round" stroke-linejoin="round">
          <path data-region="areia" d="M0 346q100-20 200-6t200-8v68H0Z" fill="#ffffff"/>
          <path data-region="alga-esq" d="M14 356C0 322 26 298 14 264C6 236 26 214 22 182C44 206 36 234 46 262C58 294 34 322 52 356ZM50 356C40 326 66 306 56 276C74 298 70 328 86 352Z" fill="#ffffff"/>
          <path data-region="alga-dir" d="M314 356C304 328 328 308 318 278C336 300 332 330 350 354ZM346 356C338 326 362 306 352 276C364 252 352 232 356 210C376 232 368 258 378 282C388 306 370 328 384 354Z" fill="#ffffff"/>
          <circle data-region="bolha-1" cx="68" cy="78" r="28" fill="#ffffff"/>
          <circle data-region="bolha-2" cx="344" cy="66" r="24" fill="#ffffff"/>
          <circle data-region="bolha-3" cx="332" cy="140" r="22" fill="#ffffff"/>
          <g data-region="braco-1" transform="rotate(63 200 220)" fill="#ffffff">
            <path d="M180 216C174 252 182 284 174 312C168 332 182 348 200 348C218 348 232 332 226 312C218 284 226 252 220 216Z"/>
          </g>
          <g data-region="braco-2" transform="rotate(38 200 220)" fill="#ffffff">
            <path d="M180 216C174 252 182 284 174 312C168 332 182 348 200 348C218 348 232 332 226 312C218 284 226 252 220 216Z"/>
          </g>
          <g data-region="braco-3" transform="rotate(13 200 220)" fill="#ffffff">
            <path d="M180 216C174 252 182 284 174 312C168 332 182 348 200 348C218 348 232 332 226 312C218 284 226 252 220 216Z"/>
          </g>
          <g data-region="braco-4" transform="rotate(-13 200 220)" fill="#ffffff">
            <path d="M180 216C174 252 182 284 174 312C168 332 182 348 200 348C218 348 232 332 226 312C218 284 226 252 220 216Z"/>
          </g>
          <g data-region="braco-5" transform="rotate(-38 200 220)" fill="#ffffff">
            <path d="M180 216C174 252 182 284 174 312C168 332 182 348 200 348C218 348 232 332 226 312C218 284 226 252 220 216Z"/>
          </g>
          <g data-region="braco-6" transform="rotate(-63 200 220)" fill="#ffffff">
            <path d="M180 216C174 252 182 284 174 312C168 332 182 348 200 348C218 348 232 332 226 312C218 284 226 252 220 216Z"/>
          </g>
          <path data-region="cabeca" d="M110 190C110 112 152 66 204 66C256 66 298 112 298 190C298 226 270 244 226 244L182 244C138 244 110 226 110 190Z" fill="#ffffff"/>
          <path data-region="rocha" d="M286 386C292 356 318 340 348 348C366 352 380 368 384 386Z" fill="#ffffff"/>
          <g pointer-events="none">
            <circle cx="170" cy="164" r="17" fill="#ffffff"/>
            <circle cx="172" cy="166" r="8" fill="#33304d" stroke="none"/>
            <circle cx="169" cy="163" r="3" fill="#ffffff" stroke="none"/>
            <circle cx="238" cy="164" r="17" fill="#ffffff"/>
            <circle cx="240" cy="166" r="8" fill="#33304d" stroke="none"/>
            <circle cx="237" cy="163" r="3" fill="#ffffff" stroke="none"/>
            <path d="M182 196c12 12 32 12 44 0" stroke-width="4.5"/>
            <circle cx="138" cy="188" r="10" fill="#ffb3c1" stroke="none" opacity=".75"/>
            <circle cx="270" cy="188" r="10" fill="#ffb3c1" stroke="none" opacity=".75"/>
            <circle cx="40" cy="128" r="6" fill="none" stroke-width="3" opacity=".5"/>
            <circle cx="370" cy="192" r="5" fill="none" stroke-width="3" opacity=".5"/>
            <path d="M104 372l6 10M120 366l4 10M272 372l-4 8M334 368l-6 8" stroke-width="3.5" opacity=".45"/>
            <path d="M196 258l8 12M184 296l6 10M212 314l6 8" stroke-width="3.5" opacity=".35"/>
          </g>
        </g>
      </svg>
    `,
  },
  {
    id: 'tartaruga',
    name: 'Tartaruga',
    emoji: '🐢',
    category: 'fundo-do-mar',
    accent: '#7fd6a4',
    description: 'Uma tartaruga tranquila passeando pelo mar.',
    svg: `
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400">
        <rect data-region="fundo" x="0" y="0" width="400" height="400" fill="#ffffff" stroke="none"/>
        <g pointer-events="none" opacity=".7">
          <circle cx="140" cy="38" r="5" fill="#ffe7a3"/>
          <circle cx="30" cy="62" r="4" fill="#c7f0e3"/>
          <circle cx="378" cy="248" r="4" fill="#d8ccff"/>
          <circle cx="352" cy="302" r="5" fill="#ffd1dc"/>
          <path d="M110 392h40M248 392h30" fill="none" stroke="#a8e6cf" stroke-width="7" stroke-linecap="round"/>
        </g>
        <g fill="none" stroke="#33304d" stroke-width="5" stroke-linecap="round" stroke-linejoin="round">
          <path data-region="areia" d="M0 348q100-18 200-4t200-8v64H0Z" fill="#ffffff"/>
          <path data-region="alga-esq" d="M16 362C2 330 26 306 14 274C6 246 24 224 20 194C42 218 34 244 44 272C56 302 32 330 50 362ZM48 362C38 334 62 314 52 286C70 308 66 336 82 360Z" fill="#ffffff"/>
          <path data-region="alga-dir" d="M322 362C312 334 336 314 326 284C344 306 340 334 358 360ZM352 362C344 332 368 312 358 282C380 304 372 334 390 356Z" fill="#ffffff"/>
          <circle data-region="bolha-1" cx="54" cy="92" r="24" fill="#ffffff"/>
          <circle data-region="bolha-2" cx="98" cy="50" r="20" fill="#ffffff"/>
          <circle data-region="bolha-3" cx="342" cy="96" r="22" fill="#ffffff"/>
          <path data-region="rabo" d="M296 232C328 238 352 254 366 276C340 278 314 270 294 258Z" fill="#ffffff"/>
          <path data-region="nadadeira-esq" d="M146 246C118 254 86 282 66 314C58 328 72 340 88 334C120 322 146 302 166 276Z" fill="#ffffff"/>
          <path data-region="nadadeira-dir" d="M276 252C304 262 330 286 344 316C350 330 336 340 322 334C296 320 276 298 260 274Z" fill="#ffffff"/>
          <path data-region="pescoco" d="M124 174C154 172 182 190 196 214L182 246C158 244 132 236 114 224Z" fill="#ffffff"/>
          <path data-region="cabeca" d="M52 206C46 174 68 150 100 150C130 150 152 170 154 198C156 226 134 246 104 246C76 246 56 230 52 206Z" fill="#ffffff"/>
          <path data-region="casco" d="M118 236C108 166 156 106 222 104C286 104 328 152 320 232C316 252 292 262 222 262C156 262 126 254 118 236Z" fill="#ffffff"/>
          <path data-region="barriga" d="M140 252C166 278 262 278 302 250C296 284 262 302 222 302C180 302 148 284 140 252Z" fill="#ffffff"/>
          <path data-region="rocha" d="M170 386C176 360 200 348 226 356C244 362 256 374 258 386Z" fill="#ffffff"/>
          <g pointer-events="none">
            <path d="M222 124L252 152L252 200L222 226L192 200L192 152Z" stroke-width="4" opacity=".45"/>
            <path d="M252 152L292 160M252 200L300 220M222 226L222 252M192 200L142 214M192 152L150 154" stroke-width="3.5" opacity=".35"/>
            <circle cx="88" cy="190" r="13" fill="#ffffff"/>
            <circle cx="85" cy="192" r="6.5" fill="#33304d" stroke="none"/>
            <circle cx="82.5" cy="189.5" r="2.4" fill="#ffffff" stroke="none"/>
            <path d="M66 218c8 8 18 10 28 4" stroke-width="4"/>
            <circle cx="112" cy="212" r="8" fill="#ffb3c1" stroke="none" opacity=".75"/>
            <path d="M98 306c10-6 18-16 24-28M314 304c-10-6-18-16-24-28" stroke-width="3.5" opacity=".4"/>
            <circle cx="156" cy="206" r="4" fill="#e9e4f5" stroke="none" opacity=".8"/>
            <circle cx="132" cy="186" r="3" fill="#e9e4f5" stroke="none" opacity=".8"/>
            <path d="M62 372l6 10M78 366l4 10M216 378l-4 8M330 370l-6 8" stroke-width="3.5" opacity=".45"/>
          </g>
        </g>
      </svg>
    `,
  },
  {
    id: 'caranguejo',
    name: 'Caranguejo',
    emoji: '🦀',
    category: 'fundo-do-mar',
    accent: '#ff8a6b',
    description: 'Um caranguejo de pinças levantadas na areia.',
    svg: `
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400">
        <rect data-region="fundo" x="0" y="0" width="400" height="400" fill="#ffffff" stroke="none"/>
        <g pointer-events="none" opacity=".7">
          <circle cx="118" cy="38" r="5" fill="#ffe7a3"/>
          <circle cx="382" cy="146" r="4" fill="#ffd1dc"/>
          <circle cx="22" cy="152" r="4" fill="#c7f0e3"/>
          <circle cx="372" cy="288" r="4" fill="#d8ccff"/>
          <path d="M104 392h40M238 392h30" fill="none" stroke="#a8e6cf" stroke-width="7" stroke-linecap="round"/>
        </g>
        <g fill="none" stroke="#33304d" stroke-width="5" stroke-linecap="round" stroke-linejoin="round">
          <path data-region="areia" d="M0 350q100-20 200-6t200-8v64H0Z" fill="#ffffff"/>
          <path data-region="alga-esq" d="M10 362C-2 332 20 310 10 280C4 256 18 240 16 216C34 238 28 260 36 284C44 310 24 334 40 362ZM34 362C28 338 46 322 40 300C56 316 54 340 64 360Z" fill="#ffffff"/>
          <path data-region="alga-dir" d="M336 362C328 336 346 318 338 294C354 312 350 338 364 360ZM358 362C352 336 372 318 364 294C374 274 366 258 368 240C386 260 380 280 390 300C396 322 380 342 392 360Z" fill="#ffffff"/>
          <circle data-region="bolha-1" cx="66" cy="76" r="24" fill="#ffffff"/>
          <circle data-region="bolha-2" cx="338" cy="70" r="22" fill="#ffffff"/>
          <path data-region="perna-esq-1" d="M120 250C90 256 66 278 52 310C46 326 58 342 74 338C94 332 112 304 128 280Z" fill="#ffffff"/>
          <path data-region="perna-esq-2" d="M148 278C126 294 108 316 100 344C96 356 112 364 124 354C142 340 160 316 172 292Z" fill="#ffffff"/>
          <path data-region="perna-dir-1" d="M280 250C310 256 334 278 348 310C354 326 342 342 326 338C306 332 288 304 272 280Z" fill="#ffffff"/>
          <path data-region="perna-dir-2" d="M252 278C274 294 292 316 300 344C304 356 288 364 276 354C258 340 240 316 228 292Z" fill="#ffffff"/>
          <path data-region="braco-esq" d="M126 232C96 226 72 208 64 180L102 166C108 188 124 204 148 212Z" fill="#ffffff"/>
          <path data-region="braco-dir" d="M274 232C304 226 328 208 336 180L298 166C292 188 276 204 252 212Z" fill="#ffffff"/>
          <path data-region="corpo" d="M96 238C96 188 140 160 200 160C260 160 304 188 304 238C304 276 260 296 200 296C140 296 96 276 96 238Z" fill="#ffffff"/>
          <path data-region="pinça-esq" d="M120 186C82 198 40 182 24 150C12 126 24 102 48 98C66 96 82 106 88 124L62 138L84 150C88 164 102 172 122 168Z" fill="#ffffff"/>
          <path data-region="pinça-dir" d="M280 186C318 198 360 182 376 150C388 126 376 102 352 98C334 96 318 106 312 124L338 138L316 150C312 164 298 172 278 168Z" fill="#ffffff"/>
          <g pointer-events="none">
            <path d="M172 166C170 158 168 152 166 146M228 166C230 158 232 152 234 146" stroke-width="5"/>
            <circle cx="164" cy="134" r="16" fill="#ffffff"/>
            <circle cx="161" cy="136" r="7" fill="#33304d" stroke="none"/>
            <circle cx="158.5" cy="133.5" r="2.6" fill="#ffffff" stroke="none"/>
            <circle cx="236" cy="134" r="16" fill="#ffffff"/>
            <circle cx="239" cy="136" r="7" fill="#33304d" stroke="none"/>
            <circle cx="236.5" cy="133.5" r="2.6" fill="#ffffff" stroke="none"/>
            <path d="M176 246c14 14 34 14 48 0" stroke-width="4.5"/>
            <circle cx="152" cy="238" r="9" fill="#ffb3c1" stroke="none" opacity=".75"/>
            <circle cx="248" cy="238" r="9" fill="#ffb3c1" stroke="none" opacity=".75"/>
            <path d="M48 120c10 10 22 16 36 18M352 120c-10 10-22 16-36 18" stroke-width="3.5" opacity=".4"/>
            <path d="M148 190c8 6 8 16 0 22M172 182c10 8 10 22 0 30" stroke-width="3.5" opacity=".3"/>
            <circle cx="242" cy="196" r="5" fill="#e9e4f5" stroke="none" opacity=".8"/>
            <circle cx="264" cy="212" r="4" fill="#e9e4f5" stroke="none" opacity=".8"/>
            <path d="M92 374l6 10M110 370l4 10M276 374l-4 8M338 368l-6 8" stroke-width="3.5" opacity=".45"/>
          </g>
        </g>
      </svg>
    `,
  },
  {
    id: 'baleia',
    name: 'Baleia',
    emoji: '🐋',
    category: 'fundo-do-mar',
    accent: '#6fb7ff',
    description: 'Uma baleia simpática soltando um jato de água.',
    svg: `
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400">
        <rect data-region="fundo" x="0" y="0" width="400" height="400" fill="#ffffff" stroke="none"/>
        <g pointer-events="none" opacity=".7">
          <circle cx="252" cy="30" r="5" fill="#ffe7a3"/>
          <circle cx="372" cy="176" r="4" fill="#ffd1dc"/>
          <circle cx="26" cy="210" r="4" fill="#c7f0e3"/>
          <circle cx="336" cy="28" r="4" fill="#d8ccff"/>
          <path d="M28 390h42M108 392h22" fill="none" stroke="#a8e6cf" stroke-width="7" stroke-linecap="round"/>
        </g>
        <g fill="none" stroke="#33304d" stroke-width="5" stroke-linecap="round" stroke-linejoin="round">
          <path data-region="areia" d="M0 356q100-18 200-4t200-8v56H0Z" fill="#ffffff"/>
          <path data-region="alga-esq" d="M16 368C2 334 28 310 16 276C8 250 28 232 26 208C46 230 38 256 48 282C58 312 36 338 54 366ZM42 368C34 342 56 324 48 298C66 316 64 344 74 366Z" fill="#ffffff"/>
          <path data-region="alga-dir" d="M332 368C322 342 344 326 336 300C354 320 352 344 366 366ZM356 368C354 346 372 332 368 310C386 328 380 350 392 366Z" fill="#ffffff"/>
          <circle data-region="bolha-1" cx="56" cy="86" r="24" fill="#ffffff"/>
          <circle data-region="bolha-2" cx="300" cy="62" r="22" fill="#ffffff"/>
          <circle data-region="bolha-3" cx="342" cy="112" r="22" fill="#ffffff"/>
          <path data-region="espirro-1" d="M132 132C106 112 92 82 102 54C120 70 136 98 146 126Z" fill="#ffffff"/>
          <path data-region="espirro-2" d="M152 128C162 96 184 72 212 62C208 92 188 118 164 136Z" fill="#ffffff"/>
          <path data-region="espirro-3" d="M158 18C172 34 178 48 168 60C158 70 140 68 134 54C130 42 140 28 158 18Z" fill="#ffffff"/>
          <path data-region="cauda" d="M300 222C330 198 354 178 378 150C392 180 384 210 358 226C386 246 392 278 380 304C352 282 328 260 300 240Z" fill="#ffffff"/>
          <ellipse data-region="corpo" cx="192" cy="220" rx="128" ry="82" fill="#ffffff"/>
          <ellipse data-region="barriga" cx="186" cy="268" rx="92" ry="34" fill="#ffffff"/>
          <path data-region="nadadeira" d="M176 232C170 264 148 290 110 306C124 276 138 252 150 228Z" fill="#ffffff"/>
          <path data-region="rocha" d="M132 388C140 362 164 350 190 358C208 364 220 376 222 388Z" fill="#ffffff"/>
          <g pointer-events="none">
            <circle cx="112" cy="206" r="15" fill="#ffffff"/>
            <circle cx="109" cy="208" r="7" fill="#33304d" stroke="none"/>
            <circle cx="106" cy="205" r="2.6" fill="#ffffff" stroke="none"/>
            <path d="M72 244c16 12 38 16 58 10" stroke-width="4.5"/>
            <circle cx="140" cy="228" r="9" fill="#ffb3c1" stroke="none" opacity=".75"/>
            <ellipse cx="146" cy="143" rx="10" ry="4" stroke-width="3.5" opacity=".55"/>
            <path d="M128 280c20 8 42 10 64 8M166 270c20 8 42 8 62 2" stroke-width="3.5" opacity=".35"/>
            <path d="M148 248c-2 12-8 22-16 30" stroke-width="3.5" opacity=".4"/>
            <path d="M334 242c10-8 20-20 26-32" stroke-width="3.5" opacity=".35"/>
            <circle cx="82" cy="46" r="6" fill="#ffffff"/>
            <circle cx="220" cy="46" r="5" fill="none" stroke-width="3" opacity=".5"/>
            <circle cx="226" cy="96" r="5" fill="#ffffff"/>
            <path d="M62 374l6 10M78 370l4 10M270 374l-4 8M334 368l-6 8" stroke-width="3.5" opacity=".45"/>
          </g>
        </g>
      </svg>
    `,
  },
  {
    id: 'golfinho',
    name: 'Golfinho',
    emoji: '🐬',
    category: 'fundo-do-mar',
    accent: '#7cc8ff',
    description: 'Um golfinho saltando sobre as ondinhas.',
    svg: `
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400">
        <rect data-region="fundo" x="0" y="0" width="400" height="400" fill="#ffffff" stroke="none"/>
        <g pointer-events="none" opacity=".7">
          <circle cx="240" cy="30" r="5" fill="#ffe7a3"/>
          <circle cx="106" cy="170" r="4" fill="#c7f0e3"/>
          <circle cx="386" cy="180" r="4" fill="#d8ccff"/>
          <path d="M186 388h40M238 388h24" fill="none" stroke="#a8e6cf" stroke-width="7" stroke-linecap="round"/>
        </g>
        <g fill="none" stroke="#33304d" stroke-width="5" stroke-linecap="round" stroke-linejoin="round">
          <circle data-region="sol" cx="64" cy="62" r="32" fill="#ffffff"/>
          <path data-region="nuvem" d="M310 76a18 18 0 0 1 14-28 22 22 0 0 1 40 6 15 15 0 0 1 8 28h-52a12 12 0 0 1-10-6Z" fill="#ffffff"/>
          <path data-region="mar" d="M0 326C50 302 108 338 170 322C236 306 292 340 356 320C374 314 388 314 400 318V400H0Z" fill="#ffffff"/>
          <circle data-region="bolha-1" cx="68" cy="154" r="22" fill="#ffffff"/>
          <circle data-region="bolha-2" cx="130" cy="106" r="22" fill="#ffffff"/>
          <circle data-region="bolha-3" cx="352" cy="218" r="22" fill="#ffffff"/>
          <g transform="translate(-12 4) rotate(-12 200 200)">
            <path data-region="dorsal" d="M196 144C200 112 224 92 256 88C250 108 244 126 244 146Z" fill="#ffffff"/>
            <path data-region="cauda" d="M292 200C326 192 358 176 376 152C384 180 372 206 344 222C372 238 384 266 376 290C354 268 326 252 292 248Z" fill="#ffffff"/>
            <path data-region="corpo" d="M108 214C112 168 154 138 206 138C258 138 300 170 302 216C304 252 268 272 212 272C158 272 112 254 108 214Z" fill="#ffffff"/>
            <ellipse data-region="barriga" cx="206" cy="248" rx="84" ry="24" fill="#ffffff"/>
            <path data-region="bico" d="M122 220C92 224 58 228 36 238C32 250 46 260 66 258C92 256 112 252 130 244Z" fill="#ffffff"/>
            <path data-region="nadadeira" d="M176 232C170 260 152 282 120 294C132 270 140 250 150 228Z" fill="#ffffff"/>
            <g pointer-events="none">
              <circle cx="146" cy="204" r="13" fill="#ffffff"/>
              <circle cx="142" cy="206" r="6.5" fill="#33304d" stroke="none"/>
              <circle cx="139" cy="203" r="2.4" fill="#ffffff" stroke="none"/>
              <circle cx="170" cy="222" r="9" fill="#ffb3c1" stroke="none" opacity=".75"/>
              <path d="M58 250c12 4 24 4 36 0" stroke-width="3.5" opacity=".5"/>
              <ellipse cx="188" cy="144" rx="9" ry="4" stroke-width="3.5" opacity=".55"/>
              <path d="M150 252c-2 12-8 22-16 30" stroke-width="3.5" opacity=".4"/>
              <path d="M170 260c14 6 28 6 42 2" stroke-width="3.5" opacity=".3"/>
            </g>
          </g>
          <path data-region="onda-esq" d="M24 336C28 308 48 288 74 286C90 286 104 296 112 310C94 314 76 322 62 336Z" fill="#ffffff"/>
          <path data-region="onda-dir" d="M296 336C302 312 320 294 342 290C362 288 380 298 390 314C372 320 352 326 336 336Z" fill="#ffffff"/>
        </g>
      </svg>
    `,
  },
  {
    id: 'peixe-palhaco',
    name: 'Peixe-palhaço',
    emoji: '🐠',
    category: 'fundo-do-mar',
    accent: '#ffa24d',
    description: 'Um peixinho listrado nadando entre anêmonas.',
    svg: `
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400">
        <rect data-region="fundo" x="0" y="0" width="400" height="400" fill="#ffffff" stroke="none"/>
        <g pointer-events="none" opacity=".7">
          <circle cx="146" cy="34" r="5" fill="#ffe7a3"/>
          <circle cx="28" cy="170" r="4" fill="#c7f0e3"/>
          <circle cx="378" cy="170" r="4" fill="#d8ccff"/>
          <path d="M100 392h40M170 392h24" fill="none" stroke="#a8e6cf" stroke-width="7" stroke-linecap="round"/>
        </g>
        <g fill="none" stroke="#33304d" stroke-width="5" stroke-linecap="round" stroke-linejoin="round">
          <path data-region="areia" d="M0 348q100-18 200-4t200-8v64H0Z" fill="#ffffff"/>
          <path data-region="alga-esq" d="M16 364C2 332 26 308 14 276C6 248 26 226 22 196C44 220 36 248 46 276C58 306 34 334 52 364ZM50 364C40 334 66 314 56 286C74 308 70 338 86 362Z" fill="#ffffff"/>
          <path data-region="alga-dir" d="M322 364C312 336 336 316 326 286C344 308 340 336 358 362ZM352 364C344 334 368 314 358 284C380 306 372 336 390 358Z" fill="#ffffff"/>
          <circle data-region="bolha-1" cx="58" cy="82" r="24" fill="#ffffff"/>
          <circle data-region="bolha-2" cx="102" cy="44" r="20" fill="#ffffff"/>
          <circle data-region="bolha-3" cx="342" cy="86" r="22" fill="#ffffff"/>
          <g data-region="anemonas" fill="#ffffff">
            <path d="M246 372c-6-16-2-32 8-44 4 14 6 28 4 44Z"/>
            <path d="M264 374c-10-18-8-38 4-54 8 16 10 34 6 52Z"/>
            <path d="M282 374c-4-22 4-40 18-52 2 18-2 36-10 54Z"/>
            <path d="M300 374c0-20 10-36 24-44-2 16-8 30-16 42Z"/>
            <path d="M244 372c26-12 54-12 82-2-8 12-24 18-42 18-18 0-32-6-40-16Z"/>
          </g>
          <path data-region="cauda" d="M300 200C334 164 356 158 378 170c-21 22-31 30-31 30s10 8 31 30c-22 14-44 6-78-30Z" fill="#ffffff"/>
          <path data-region="barbatana-cima" d="M166 134C178 96 212 78 248 84C242 102 230 118 214 136Z" fill="#ffffff"/>
          <ellipse data-region="corpo" cx="204" cy="200" rx="104" ry="68" fill="#ffffff"/>
          <path data-region="listra-1" d="M158 141C128 170 128 230 160 259C180 232 180 168 158 141Z" fill="#ffffff"/>
          <path data-region="listra-2" d="M204 133C176 164 176 236 208 267C236 236 236 164 204 133Z" fill="#ffffff"/>
          <path data-region="listra-3" d="M256 139C226 170 226 230 258 261C280 232 280 168 256 139Z" fill="#ffffff"/>
          <path data-region="barbatana-baixo" d="M176 258C186 290 214 308 252 300C242 284 228 268 208 256Z" fill="#ffffff"/>
          <g pointer-events="none">
            <circle cx="124" cy="190" r="14" fill="#ffffff"/>
            <circle cx="120" cy="192" r="6.5" fill="#33304d" stroke="none"/>
            <circle cx="117.5" cy="189.5" r="2.4" fill="#ffffff" stroke="none"/>
            <path d="M104 224c8 8 20 10 30 4" stroke-width="4"/>
            <circle cx="122" cy="214" r="8" fill="#ffb3c1" stroke="none" opacity=".7"/>
            <path d="M188 178c8 12 8 32 0 46M236 170c8 16 8 40 0 58" stroke-width="3.5" opacity=".3"/>
            <path d="M196 276c4 10 10 16 18 20" stroke-width="3.5" opacity=".4"/>
            <path d="M96 374l6 10M112 370l4 10M176 382l4 8" stroke-width="3.5" opacity=".45"/>
          </g>
        </g>
      </svg>
    `,
  },
  {
    id: 'estrela-do-mar',
    name: 'Estrela-do-mar',
    emoji: '🌟',
    category: 'fundo-do-mar',
    accent: '#ffd166',
    description: 'Uma estrela-do-mar sorridente com uma concha por perto.',
    svg: `
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400">
        <rect data-region="fundo" x="0" y="0" width="400" height="400" fill="#ffffff" stroke="none"/>
        <g pointer-events="none" opacity=".7">
          <circle cx="160" cy="40" r="5" fill="#ffe7a3"/>
          <circle cx="264" cy="52" r="4" fill="#ffd1dc"/>
          <circle cx="28" cy="120" r="4" fill="#c7f0e3"/>
          <circle cx="372" cy="122" r="4" fill="#d8ccff"/>
          <path d="M136 390h40M248 392h26" fill="none" stroke="#a8e6cf" stroke-width="7" stroke-linecap="round"/>
        </g>
        <g fill="none" stroke="#33304d" stroke-width="5" stroke-linecap="round" stroke-linejoin="round">
          <path data-region="areia" d="M0 350q100-18 200-4t200-8v62H0Z" fill="#ffffff"/>
          <path data-region="alga-esq" d="M14 362C0 330 24 306 12 274C4 246 22 226 18 198C40 222 32 250 42 278C54 308 30 336 48 362ZM46 362C36 332 62 312 52 282C70 304 66 334 82 360Z" fill="#ffffff"/>
          <path data-region="alga-dir" d="M354 342C340 314 366 292 354 262C346 238 364 220 364 196C384 220 376 244 386 270C396 296 374 320 390 340Z" fill="#ffffff"/>
          <circle data-region="bolha-1" cx="66" cy="72" r="24" fill="#ffffff"/>
          <circle data-region="bolha-2" cx="122" cy="44" r="20" fill="#ffffff"/>
          <circle data-region="bolha-3" cx="332" cy="74" r="24" fill="#ffffff"/>
          <path data-region="braco-1" d="M163.6 177.8L200 90L236.4 177.8Z" fill="#ffffff"/>
          <path data-region="braco-2" d="M236.4 177.8L331.2 185.4L258.9 247.2Z" fill="#ffffff"/>
          <path data-region="braco-3" d="M258.9 247.2L281.1 339.6L200 290Z" fill="#ffffff"/>
          <path data-region="braco-4" d="M141.1 247.2L118.9 339.6L200 290Z" fill="#ffffff"/>
          <path data-region="braco-5" d="M163.6 177.8L68.8 185.4L141.1 247.2Z" fill="#ffffff"/>
          <path data-region="estrela-centro" d="M163.6 177.8L236.4 177.8L258.9 247.2L200 290L141.1 247.2Z" fill="#ffffff"/>
          <path data-region="concha" d="M302 384C298 356 316 332 344 328C372 332 386 356 382 384Z" fill="#ffffff"/>
          <path data-region="rocha" d="M16 386C22 360 46 346 74 354C92 360 104 372 108 386Z" fill="#ffffff"/>
          <g pointer-events="none">
            <circle cx="180" cy="212" r="8" fill="#33304d" stroke="none"/>
            <circle cx="177.5" cy="209.5" r="2.6" fill="#ffffff" stroke="none"/>
            <circle cx="220" cy="212" r="8" fill="#33304d" stroke="none"/>
            <circle cx="217.5" cy="209.5" r="2.6" fill="#ffffff" stroke="none"/>
            <path d="M184 232c8 9 22 9 30 0" stroke-width="4.5"/>
            <circle cx="164" cy="224" r="8" fill="#ffb3c1" stroke="none" opacity=".75"/>
            <circle cx="236" cy="224" r="8" fill="#ffb3c1" stroke="none" opacity=".75"/>
            <circle cx="200" cy="130" r="5" fill="#e9e4f5" stroke="none" opacity=".85"/>
            <circle cx="300" cy="192" r="4" fill="#e9e4f5" stroke="none" opacity=".85"/>
            <circle cx="262" cy="306" r="4" fill="#e9e4f5" stroke="none" opacity=".85"/>
            <circle cx="136" cy="306" r="4" fill="#e9e4f5" stroke="none" opacity=".85"/>
            <circle cx="100" cy="192" r="4" fill="#e9e4f5" stroke="none" opacity=".85"/>
            <path d="M344 334L328 378M344 334L344 380M344 334L360 378" stroke-width="3.5" opacity=".45"/>
            <path d="M46 364c8-4 16-2 22 4M330 368l6 10M346 364l4 10" stroke-width="3.5" opacity=".45"/>
          </g>
        </g>
      </svg>
    `,
  },
  {
    id: 'concha',
    name: 'Concha',
    emoji: '🐚',
    category: 'fundo-do-mar',
    accent: '#f6a5c0',
    description: 'Uma concha espiral com uma pérola brilhando.',
    svg: `
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400">
        <rect data-region="fundo" x="0" y="0" width="400" height="400" fill="#ffffff" stroke="none"/>
        <g pointer-events="none" opacity=".7">
          <circle cx="164" cy="40" r="5" fill="#ffe7a3"/>
          <circle cx="284" cy="30" r="4" fill="#ffd1dc"/>
          <circle cx="378" cy="196" r="4" fill="#c7f0e3"/>
          <circle cx="26" cy="160" r="4" fill="#d8ccff"/>
          <path d="M178 392h40M236 392h28" fill="none" stroke="#a8e6cf" stroke-width="7" stroke-linecap="round"/>
        </g>
        <g fill="none" stroke="#33304d" stroke-width="5" stroke-linecap="round" stroke-linejoin="round">
          <path data-region="areia" d="M0 350q100-18 200-4t200-8v62H0Z" fill="#ffffff"/>
          <path data-region="alga-esq" d="M14 322C0 296 22 274 10 246C4 222 20 204 16 180C36 202 30 226 40 252C52 278 28 300 46 322ZM44 322C34 298 58 280 48 256C66 276 62 302 78 320Z" fill="#ffffff"/>
          <path data-region="alga-dir" d="M354 330C340 302 366 280 354 250C346 226 366 208 366 182C386 206 378 232 388 258C396 286 374 308 390 328ZM380 330C376 306 392 290 388 268C396 288 392 310 398 326Z" fill="#ffffff"/>
          <circle data-region="bolha-1" cx="56" cy="72" r="24" fill="#ffffff"/>
          <circle data-region="bolha-2" cx="104" cy="40" r="20" fill="#ffffff"/>
          <circle data-region="bolha-3" cx="344" cy="86" r="22" fill="#ffffff"/>
          <circle data-region="bolha-4" cx="78" cy="130" r="22" fill="#ffffff"/>
          <circle data-region="concha-1" cx="226" cy="218" r="104" fill="#ffffff"/>
          <circle data-region="concha-2" cx="252" cy="200" r="62" fill="#ffffff"/>
          <circle data-region="concha-3" cx="266" cy="184" r="31" fill="#ffffff"/>
          <ellipse data-region="abertura" cx="148" cy="300" rx="62" ry="46" fill="#ffffff"/>
          <circle data-region="perola" cx="148" cy="300" r="25" fill="#ffffff"/>
          <path data-region="estrelinha" d="M68 334L75.3 353.9L97 355L79.9 367.9L85.6 388.3L68 376.5L50.4 388.3L56.1 367.9L39 355L60.7 353.9Z" fill="#ffffff"/>
          <path data-region="rocha" d="M296 388C302 360 328 346 356 354C372 358 384 370 388 388Z" fill="#ffffff"/>
          <g pointer-events="none">
            <path d="M146 264C154 206 188 160 232 144M210 238C216 210 234 186 260 172" stroke-width="3.5" opacity=".3"/>
            <circle cx="170" cy="170" r="5" fill="#e9e4f5" stroke="none" opacity=".85"/>
            <circle cx="290" cy="240" r="5" fill="#e9e4f5" stroke="none" opacity=".85"/>
            <circle cx="240" cy="146" r="4" fill="#e9e4f5" stroke="none" opacity=".85"/>
            <path d="M112 270c-10 10-12 26-4 40M186 272c12 10 14 28 6 44" stroke-width="3.5" opacity=".4"/>
            <path d="M148 284c-6 10-6 22 0 32" stroke-width="3.5" opacity=".35"/>
            <path d="M166 270l4 8 8 4-8 4-4 8-4-8-8-4 8-4ZM116 330l3 6 6 3-6 3-3 6-3-6-6-3 6-3Z" fill="#ffe7a3" stroke="none" opacity=".95"/>
            <circle cx="64" cy="382" r="4" fill="#33304d" stroke="none"/>
            <circle cx="72" cy="370" r="4" fill="#33304d" stroke="none"/>
            <path d="M62 374c4 4 10 4 14 0" stroke-width="3.5"/>
            <path d="M58 378l6 10M76 366l4 10M218 378l-4 8M332 372l-6 8" stroke-width="3.5" opacity=".45"/>
          </g>
        </g>
      </svg>
    `,
  },
];

function extractRegions(svg: string): readonly string[] {
  return Array.from(svg.matchAll(/data-region="([^"]+)"/g), (match) => match[1]);
}

export const COLORING_PAGES: readonly ColoringPage[] = PAGE_SEEDS.map((page) => {
  const regionIds = extractRegions(page.svg);
  return {
    ...page,
    regionIds,
    regionCount: regionIds.length,
  };
});

export function findColoringPage(id: string): ColoringPage | undefined {
  return COLORING_PAGES.find((page) => page.id === id);
}
