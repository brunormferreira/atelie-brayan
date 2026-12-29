import { ColoringPageSeed } from '../coloring-page.model';

/** Hand-authored artwork for the "Dinossauros" group. */
export const DINOSSAUROS: readonly ColoringPageSeed[] = [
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
        <g fill="none" stroke="#33304d" stroke-width="6.5" stroke-linecap="round" stroke-linejoin="round">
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
        <g fill="none" stroke="#33304d" stroke-width="6.5" stroke-linecap="round" stroke-linejoin="round">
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
        <g fill="none" stroke="#33304d" stroke-width="6.5" stroke-linecap="round" stroke-linejoin="round">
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
        <g fill="none" stroke="#33304d" stroke-width="6.5" stroke-linecap="round" stroke-linejoin="round">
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
        <g fill="none" stroke="#33304d" stroke-width="6.5" stroke-linecap="round" stroke-linejoin="round">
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
        <g fill="none" stroke="#33304d" stroke-width="6.5" stroke-linecap="round" stroke-linejoin="round">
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
        <g fill="none" stroke="#33304d" stroke-width="6.5" stroke-linecap="round" stroke-linejoin="round">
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
        <g fill="none" stroke="#33304d" stroke-width="6.5" stroke-linecap="round" stroke-linejoin="round">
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
];
