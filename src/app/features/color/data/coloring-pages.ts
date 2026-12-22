export type ColoringCategoryId = 'classicos' | 'veiculos';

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
