import { ColoringPageSeed } from '../coloring-page.model';

/** Hand-authored artwork for the "Unicórnios" group. */
export const UNICORNIOS: readonly ColoringPageSeed[] = [
  {
    id: 'unicornio',
    name: 'Unicórnio',
    emoji: '🦄',
    category: 'unicornios',
    accent: '#f58ed2',
    description: 'Um unicórnio de crina colorida e chifre mágico.',
    svg: `
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400">
        <rect data-region="fundo" x="0" y="0" width="400" height="400" fill="#ffffff" stroke="none"/>
        <g pointer-events="none" opacity=".7">
          <circle cx="52" cy="52" r="5" fill="#ffe7a3"/>
          <circle cx="352" cy="86" r="4" fill="#ffd1dc"/>
          <circle cx="372" cy="172" r="4" fill="#d8ccff"/>
          <circle cx="36" cy="250" r="4" fill="#c7f0e3"/>
          <path d="M330 370l8 12M348 360l4 12M116 380h34" fill="none" stroke="#f6c6e2" stroke-width="6" stroke-linecap="round"/>
        </g>
        <g fill="none" stroke="#33304d" stroke-width="6.5" stroke-linecap="round" stroke-linejoin="round">
          <path data-region="cauda-1" d="M310 220C336 186 372 194 386 226C362 232 342 236 322 252Z" fill="#ffffff"/>
          <path data-region="cauda-2" d="M316 246C344 250 370 264 382 296C352 294 334 280 310 266Z" fill="#ffffff"/>
          <path data-region="perna-1" d="M150 280L144 346Q144 360 158 360H182Q194 360 194 346L194 288Z" fill="#ffffff"/>
          <path data-region="perna-2" d="M204 294L202 352Q202 364 214 364H238Q250 364 250 352L246 292Z" fill="#ffffff"/>
          <path data-region="perna-3" d="M274 288L272 348Q272 360 284 360H306Q318 360 318 348L312 284Z" fill="#ffffff"/>
          <ellipse data-region="corpo" cx="228" cy="252" rx="94" ry="58" fill="#ffffff"/>
          <path data-region="crina-1" d="M138 66C182 48 214 78 196 112C174 104 154 88 138 66Z" fill="#ffffff"/>
          <path data-region="crina-2" d="M172 102C216 86 244 120 222 152C200 140 184 124 172 102Z" fill="#ffffff"/>
          <path data-region="crina-3" d="M196 146C240 132 264 168 238 196C218 184 204 168 196 146Z" fill="#ffffff"/>
          <path data-region="orelha-1" d="M104 84L126 34L142 90Z" fill="#ffffff"/>
          <path data-region="orelha-2" d="M138 90L164 44L170 98Z" fill="#ffffff"/>
          <path data-region="chifre" d="M76 98Q64 54 84 18Q102 56 108 90Z" fill="#ffffff"/>
          <path data-region="cabeca" d="M64 150C54 106 84 80 122 82C158 84 182 110 198 152C212 188 232 208 244 232C252 252 232 268 212 260C190 250 166 222 146 202C112 204 78 188 64 150Z" fill="#ffffff"/>
          <ellipse data-region="focinho" cx="54" cy="168" rx="27" ry="23" fill="#ffffff"/>
          <g pointer-events="none">
            <circle cx="112" cy="136" r="15" fill="#ffffff"/>
            <circle cx="110" cy="138" r="7" fill="#33304d" stroke="none"/>
            <circle cx="107" cy="135" r="3" fill="#ffffff" stroke="none"/>
            <path d="M46 178q8 6 16 0" stroke-width="4"/>
            <circle cx="88" cy="164" r="9" fill="#ffb3c1" stroke="none" opacity=".75"/>
            <path d="M84 44l10-14M100 44l6-12M132 48l6-12M78 120q10 8 20 2" stroke-width="3.5" opacity=".5"/>
            <path d="M300 300l6 10M318 296l4 10M150 370h10M228 372h10" stroke-width="3.5" opacity=".4"/>
          </g>
        </g>
      </svg>
    `,
  },
  {
    id: 'unicornio-alado',
    name: 'Unicórnio alado',
    emoji: '✨',
    category: 'unicornios',
    accent: '#b79cff',
    description: 'Um unicórnio com asas voando sobre uma nuvem.',
    svg: `
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400">
        <rect data-region="fundo" x="0" y="0" width="400" height="400" fill="#ffffff" stroke="none"/>
        <g pointer-events="none" opacity=".7">
          <circle cx="44" cy="66" r="5" fill="#ffe7a3"/>
          <circle cx="356" cy="190" r="4" fill="#ffd1dc"/>
          <circle cx="352" cy="292" r="4" fill="#d8ccff"/>
          <circle cx="40" cy="160" r="4" fill="#c7f0e3"/>
          <path d="M42 372l6 10M60 366l4 10M350 366l4 10" fill="none" stroke="#d8ccff" stroke-width="6" stroke-linecap="round"/>
        </g>
        <g fill="none" stroke="#33304d" stroke-width="6.5" stroke-linecap="round" stroke-linejoin="round">
          <path data-region="asa-dir-1" d="M222 178C244 128 294 100 356 100C328 124 304 140 280 150C300 152 316 158 330 168C290 180 254 184 222 182Z" fill="#ffffff"/>
          <path data-region="asa-dir-2" d="M230 184C262 170 298 162 332 166C312 184 282 194 252 196C242 194 234 190 230 184Z" fill="#ffffff"/>
          <path data-region="asa-esq-1" d="M178 184C186 128 232 78 300 62C290 100 266 128 232 146C250 146 262 152 274 160C240 176 210 184 178 188Z" fill="#ffffff"/>
          <path data-region="asa-esq-2" d="M184 188C218 168 252 154 286 148C276 168 256 184 230 194C212 198 196 196 184 188Z" fill="#ffffff"/>
          <path data-region="nuvem" d="M88 370C78 342 106 322 134 330C144 300 186 292 204 320C230 306 262 320 262 346C286 342 306 354 302 372C310 378 304 388 294 388H100C92 388 86 378 88 370Z" fill="#ffffff"/>
          <path data-region="cauda" d="M286 222C322 200 352 206 372 226C350 234 332 242 316 258C330 258 344 266 352 280C322 282 298 268 286 246Z" fill="#ffffff"/>
          <ellipse data-region="corpo" cx="205" cy="228" rx="88" ry="52" fill="#ffffff"/>
          <path data-region="perna-1" d="M148 262L130 300Q124 314 138 320L160 326Q174 328 178 314L186 270Z" fill="#ffffff"/>
          <path data-region="perna-2" d="M220 268L208 312Q204 326 218 330L242 334Q256 336 258 322L256 270Z" fill="#ffffff"/>
          <path data-region="crina-1" d="M154 48C194 36 218 64 202 94C182 86 166 70 154 48Z" fill="#ffffff"/>
          <path data-region="crina-2" d="M184 84C222 72 246 102 228 130C208 120 194 104 184 84Z" fill="#ffffff"/>
          <path data-region="chifre" d="M94 76Q84 36 100 6Q116 40 124 74Z" fill="#ffffff"/>
          <path data-region="cabeca" d="M82 128C72 86 102 60 138 62C172 64 196 90 212 132C224 164 240 182 250 204C258 224 238 240 218 232C198 222 176 196 158 176C126 178 94 164 82 128Z" fill="#ffffff"/>
          <ellipse data-region="focinho" cx="72" cy="144" rx="24" ry="20" fill="#ffffff"/>
          <g pointer-events="none">
            <circle cx="122" cy="112" r="14" fill="#ffffff"/>
            <circle cx="120" cy="114" r="6.5" fill="#33304d" stroke="none"/>
            <circle cx="118" cy="112" r="2.5" fill="#ffffff" stroke="none"/>
            <path d="M62 152q8 6 16 0" stroke-width="4"/>
            <circle cx="100" cy="136" r="8" fill="#ffb3c1" stroke="none" opacity=".75"/>
            <path d="M188 146c14 6 26 18 32 32M206 142c12 6 22 16 28 28M166 172c12 6 22 16 28 28" stroke-width="3.5" opacity=".4"/>
            <path d="M96 30q10 4 18 0M88 48q14 5 26 0M86 64q12 4 24 2" stroke-width="3.5" opacity=".45"/>
            <path d="M276 344h34M242 334h18" stroke-width="3.5" opacity=".35"/>
            <path d="M114 264l4 10M232 274l4 8" stroke-width="3.5" opacity=".35"/>
          </g>
        </g>
      </svg>
    `,
  },
  {
    id: 'unicornio-bebe',
    name: 'Unicórnio bebê',
    emoji: '🍼',
    category: 'unicornios',
    accent: '#ffb3d9',
    description: 'Um unicórnio bebê sentado, fofinho e sorridente.',
    svg: `
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400">
        <rect data-region="fundo" x="0" y="0" width="400" height="400" fill="#ffffff" stroke="none"/>
        <g pointer-events="none" opacity=".7">
          <circle cx="48" cy="64" r="5" fill="#ffe7a3"/>
          <circle cx="352" cy="74" r="4" fill="#d8ccff"/>
          <circle cx="368" cy="236" r="4" fill="#c7f0e3"/>
          <circle cx="36" cy="264" r="4" fill="#ffd1dc"/>
          <path d="M58 386h56M286 386h48" fill="none" stroke="#f6c6e2" stroke-width="6" stroke-linecap="round"/>
        </g>
        <g fill="none" stroke="#33304d" stroke-width="6.5" stroke-linecap="round" stroke-linejoin="round">
          <path data-region="cauda-1" d="M264 286C306 266 342 278 360 306C338 308 320 316 304 332Z" fill="#ffffff"/>
          <path data-region="cauda-2" d="M270 312C308 312 336 330 346 360C322 354 302 346 276 342Z" fill="#ffffff"/>
          <path data-region="crina-2" d="M122 84C76 88 62 128 88 152C100 128 110 108 122 84Z" fill="#ffffff"/>
          <path data-region="crina-3" d="M278 84C324 88 338 128 312 152C300 128 290 108 278 84Z" fill="#ffffff"/>
          <path data-region="crina-1" d="M152 96C130 52 168 20 200 36C232 20 270 52 248 96Z" fill="#ffffff"/>
          <ellipse data-region="corpo" cx="200" cy="292" rx="84" ry="64" fill="#ffffff"/>
          <ellipse data-region="barriga" cx="200" cy="308" rx="52" ry="42" fill="#ffffff"/>
          <ellipse data-region="patinha-1" cx="146" cy="350" rx="34" ry="20" fill="#ffffff"/>
          <ellipse data-region="patinha-2" cx="254" cy="350" rx="34" ry="20" fill="#ffffff"/>
          <path data-region="orelha-1" d="M118 112L92 44L150 86Z" fill="#ffffff"/>
          <path data-region="orelha-2" d="M250 86L308 44L282 112Z" fill="#ffffff"/>
          <path data-region="chifre" d="M178 94Q186 34 200 8Q214 34 222 94Z" fill="#ffffff"/>
          <ellipse data-region="cabeca" cx="200" cy="158" rx="92" ry="78" fill="#ffffff"/>
          <ellipse data-region="focinho" cx="200" cy="188" rx="42" ry="30" fill="#ffffff"/>
          <g pointer-events="none">
            <circle cx="162" cy="148" r="17" fill="#ffffff"/>
            <circle cx="160" cy="150" r="8" fill="#33304d" stroke="none"/>
            <circle cx="157" cy="147" r="3" fill="#ffffff" stroke="none"/>
            <circle cx="238" cy="148" r="17" fill="#ffffff"/>
            <circle cx="240" cy="150" r="8" fill="#33304d" stroke="none"/>
            <circle cx="237" cy="147" r="3" fill="#ffffff" stroke="none"/>
            <path d="M184 196q16 14 32 0" stroke-width="4.5"/>
            <ellipse cx="188" cy="172" rx="5" ry="4" fill="#33304d" stroke="none"/>
            <ellipse cx="212" cy="172" rx="5" ry="4" fill="#33304d" stroke="none"/>
            <circle cx="132" cy="170" r="10" fill="#ffb3c1" stroke="none" opacity=".75"/>
            <circle cx="268" cy="170" r="10" fill="#ffb3c1" stroke="none" opacity=".75"/>
            <path d="M196 50l8 12M190 66l8 12M204 82l8 10" stroke-width="3.5" opacity=".4"/>
            <path d="M166 344h-8M242 346h10" stroke-width="3.5" opacity=".35"/>
          </g>
        </g>
      </svg>
    `,
  },
  {
    id: 'narval',
    name: 'Narval',
    emoji: '🌊',
    category: 'unicornios',
    accent: '#63c7ff',
    description: 'O unicórnio do mar com seu chifre comprido.',
    svg: `
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400">
        <rect data-region="fundo" x="0" y="0" width="400" height="400" fill="#ffffff" stroke="none"/>
        <g pointer-events="none" opacity=".7">
          <circle cx="72" cy="44" r="5" fill="#ffe7a3"/>
          <circle cx="164" cy="70" r="4" fill="#ffd1dc"/>
          <circle cx="372" cy="150" r="4" fill="#d8ccff"/>
          <path d="M150 390h40M244 390h30" fill="none" stroke="#a8e6cf" stroke-width="7" stroke-linecap="round"/>
        </g>
        <g fill="none" stroke="#33304d" stroke-width="6.5" stroke-linecap="round" stroke-linejoin="round">
          <path data-region="alga" d="M34 356C20 324 46 304 34 274C30 254 46 240 44 218C64 244 56 270 66 296C76 322 54 340 70 356Z" fill="#ffffff"/>
          <path data-region="onda" d="M0 336q50-22 100 0t100 0t100 0t100 0v64H0Z" fill="#ffffff"/>
          <path data-region="areia" d="M0 364q100-16 200-4t200-6v46H0Z" fill="#ffffff"/>
          <path data-region="estrela" d="M320 312l11 25 27 4-20 19 5 27-23-14-23 14 5-27-20-19 27-4Z" fill="#ffffff"/>
          <circle data-region="bolha-1" cx="318" cy="132" r="27" fill="#ffffff"/>
          <circle data-region="bolha-2" cx="352" cy="78" r="22" fill="#ffffff"/>
          <circle data-region="bolha-3" cx="56" cy="104" r="28" fill="#ffffff"/>
          <path data-region="cauda-1" d="M92 214C64 190 34 176 12 182C26 200 40 216 46 238C62 230 78 222 92 214Z" fill="#ffffff"/>
          <path data-region="cauda-2" d="M92 226C70 234 50 250 38 282C62 272 84 258 102 242Z" fill="#ffffff"/>
          <ellipse data-region="corpo" cx="205" cy="222" rx="126" ry="70" fill="#ffffff"/>
          <path data-region="barriga" d="M116 236C150 280 238 300 318 268C306 296 250 316 186 308C146 302 122 276 116 236Z" fill="#ffffff"/>
          <path data-region="nadadeira-1" d="M198 270C214 292 240 310 268 314C262 296 242 278 222 264Z" fill="#ffffff"/>
          <path data-region="nadadeira-2" d="M270 268C288 286 310 294 332 292C322 274 302 260 282 256Z" fill="#ffffff"/>
          <path data-region="chifre" d="M320 210Q352 210 388 226Q350 246 320 252Z" fill="#ffffff"/>
          <g pointer-events="none">
            <circle cx="280" cy="204" r="14" fill="#ffffff"/>
            <circle cx="278" cy="206" r="6.5" fill="#33304d" stroke="none"/>
            <circle cx="276" cy="204" r="2.5" fill="#ffffff" stroke="none"/>
            <path d="M292 232q10 8 20 0" stroke-width="4"/>
            <circle cx="256" cy="224" r="9" fill="#ffb3c1" stroke="none" opacity=".75"/>
            <path d="M334 218l34 4M332 230l34 2M330 242l32-2" stroke-width="3.5" opacity=".45"/>
            <circle cx="310" cy="126" r="7" fill="none" stroke-width="3" opacity=".5"/>
            <circle cx="346" cy="73" r="6" fill="none" stroke-width="3" opacity=".5"/>
            <circle cx="48" cy="98" r="7" fill="none" stroke-width="3" opacity=".5"/>
            <path d="M286 368l6 8M302 362l4 8M60 382l8-10M82 380l6-8" stroke-width="3.5" opacity=".4"/>
          </g>
        </g>
      </svg>
    `,
  },
  {
    id: 'arco-iris',
    name: 'Arco-íris',
    emoji: '🌈',
    category: 'unicornios',
    accent: '#ffd166',
    description: 'Um arco-íris bem grande entre nuvens e estrelas.',
    svg: `
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400">
        <rect data-region="fundo" x="0" y="0" width="400" height="400" fill="#ffffff" stroke="none"/>
        <g pointer-events="none" opacity=".7">
          <circle cx="42" cy="250" r="4" fill="#ffd1dc"/>
          <circle cx="358" cy="242" r="5" fill="#d8ccff"/>
          <circle cx="150" cy="150" r="4" fill="#c7f0e3"/>
          <circle cx="230" cy="176" r="4" fill="#ffe7a3"/>
        </g>
        <g fill="none" stroke="#33304d" stroke-width="6.5" stroke-linecap="round" stroke-linejoin="round">
          <path data-region="faixa-1" d="M10 320A190 190 0 0 1 390 320L356 320A156 156 0 0 0 44 320Z" fill="#ffffff"/>
          <path data-region="faixa-2" d="M44 320A156 156 0 0 1 356 320L322 320A122 122 0 0 0 78 320Z" fill="#ffffff"/>
          <path data-region="faixa-3" d="M78 320A122 122 0 0 1 322 320L288 320A88 88 0 0 0 112 320Z" fill="#ffffff"/>
          <path data-region="faixa-4" d="M112 320A88 88 0 0 1 288 320L254 320A54 54 0 0 0 146 320Z" fill="#ffffff"/>
          <path data-region="faixa-5" d="M146 320A54 54 0 0 1 254 320L220 320A20 20 0 0 0 180 320Z" fill="#ffffff"/>
          <path data-region="colina" d="M0 326q100-18 200 0t200 0v74H0Z" fill="#ffffff"/>
          <circle data-region="sol" cx="322" cy="82" r="46" fill="#ffffff"/>
          <path data-region="estrela-1" d="M52 48L58 68L78 74L58 80L52 100L46 80L26 74L46 68Z" fill="#ffffff"/>
          <path data-region="estrela-2" d="M128 24L133 37L146 42L133 47L128 60L123 47L110 42L123 37Z" fill="#ffffff"/>
          <path data-region="estrela-3" d="M270 28L275 43L290 48L275 53L270 68L265 53L250 48L265 43Z" fill="#ffffff"/>
          <path data-region="estrela-4" d="M372 170L377 185L392 190L377 195L372 210L367 195L352 190L367 185Z" fill="#ffffff"/>
          <path data-region="nuvem-esq" d="M16 332C6 310 24 292 44 296C48 272 80 264 96 284C118 278 138 292 136 312C148 316 150 332 140 340H22C18 338 16 336 16 332Z" fill="#ffffff"/>
          <path data-region="nuvem-dir" d="M384 332C394 310 376 292 356 296C352 272 320 264 304 284C282 278 262 292 264 312C252 316 250 332 260 340H378C382 338 384 336 384 332Z" fill="#ffffff"/>
          <g data-region="flor" fill="#ffffff">
            <circle cx="84" cy="329" r="15"/>
            <circle cx="100" cy="341" r="15"/>
            <circle cx="94" cy="360" r="15"/>
            <circle cx="74" cy="360" r="15"/>
            <circle cx="68" cy="341" r="15"/>
            <circle cx="84" cy="346" r="13"/>
          </g>
          <g pointer-events="none">
            <path d="M322 28v-14M322 150v-14M268 82h-14M390 82h-10M284 44l-10-10M360 120l-10-10M360 44l10-10M284 120l-10 10" stroke-width="4" opacity=".55"/>
            <circle cx="304" cy="76" r="4" fill="#33304d" stroke="none"/>
            <circle cx="340" cy="76" r="4" fill="#33304d" stroke="none"/>
            <path d="M310 98q12 10 24 0" stroke-width="4"/>
            <circle cx="292" cy="92" r="7" fill="#ffb3c1" stroke="none" opacity=".7"/>
            <circle cx="352" cy="92" r="7" fill="#ffb3c1" stroke="none" opacity=".7"/>
            <path d="M84 368v22M84 380c-12-8-20-6-24 0 8 6 16 6 24 2M84 380c12-8 20-6 24 0-8 6-16 6-24 2" stroke-width="4" opacity=".6"/>
            <path d="M130 356l6 8M290 356l-6 8M200 380h22" stroke-width="3.5" opacity=".35"/>
          </g>
        </g>
      </svg>
    `,
  },
  {
    id: 'estrela-cadente',
    name: 'Estrela cadente',
    emoji: '🌠',
    category: 'unicornios',
    accent: '#ffe08a',
    description: 'Uma estrela sorridente riscando o céu com um rastro mágico.',
    svg: `
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400">
        <rect data-region="fundo" x="0" y="0" width="400" height="400" fill="#ffffff" stroke="none"/>
        <g pointer-events="none" opacity=".7">
          <circle cx="88" cy="210" r="5" fill="#ffd1dc"/>
          <circle cx="220" cy="24" r="4" fill="#c7f0e3"/>
          <circle cx="392" cy="120" r="4" fill="#d8ccff"/>
          <circle cx="18" cy="330" r="4" fill="#ffe7a3"/>
          <path d="M160 392h44M276 390h34" fill="none" stroke="#d8ccff" stroke-width="6" stroke-linecap="round"/>
        </g>
        <g fill="none" stroke="#33304d" stroke-width="6.5" stroke-linecap="round" stroke-linejoin="round">
          <path data-region="cauda-1" d="M176 108C132 94 80 100 26 128C48 138 66 148 80 160C116 138 148 132 190 138Z" fill="#ffffff"/>
          <path data-region="cauda-2" d="M174 132C122 138 70 164 28 208C50 208 72 212 90 220C118 184 148 160 188 150Z" fill="#ffffff"/>
          <path data-region="cauda-3" d="M172 154C124 174 84 216 52 270C74 264 96 262 114 264C128 224 152 188 184 168Z" fill="#ffffff"/>
          <path data-region="cauda-4" d="M178 172C140 206 116 258 104 314C124 300 146 292 168 290C164 250 176 210 194 182Z" fill="#ffffff"/>
          <path data-region="nuvem-1" d="M238 380C232 356 254 342 276 348C284 322 322 318 336 344C358 338 378 352 376 372C386 380 380 394 368 394H248C240 392 236 386 238 380Z" fill="#ffffff"/>
          <path data-region="nuvem-2" d="M18 390C12 370 30 356 50 360C56 340 86 336 98 356C116 352 132 364 130 380C136 386 132 394 124 394H26C20 394 18 392 18 390Z" fill="#ffffff"/>
          <path data-region="nuvem-3" d="M300 64C294 44 314 30 332 36C338 16 370 14 380 34C392 34 398 48 390 58C396 62 394 72 386 74H308C300 72 298 68 300 64Z" fill="#ffffff"/>
          <path data-region="estrela-1" d="M52 32L58 50L76 56L58 62L52 80L46 62L28 56L46 50Z" fill="#ffffff"/>
          <path data-region="estrela-2" d="M128 44L132.5 57.5L146 62L132.5 66.5L128 80L123.5 66.5L110 62L123.5 57.5Z" fill="#ffffff"/>
          <path data-region="estrela-3" d="M282 258L288 276L306 282L288 288L282 306L276 288L258 276L276 270Z" fill="#ffffff"/>
          <path data-region="estrela-4" d="M360 250L364.5 263.5L378 268L364.5 272.5L360 286L355.5 272.5L342 268L355.5 263.5Z" fill="#ffffff"/>
          <circle data-region="planeta" cx="165" cy="38" r="22" fill="#ffffff"/>
          <path data-region="lua" d="M332 124C304 140 296 176 316 200C336 222 370 218 386 196C360 204 336 184 334 158C333 146 334 134 332 124Z" fill="#ffffff"/>
          <path data-region="estrela-grande" d="M245 52L267.3 99.3L319.2 105.9L281.1 141.7L290.8 193.1L245 168L199.2 193.1L208.9 141.7L170.8 105.9L222.7 99.3Z" fill="#ffffff"/>
          <g pointer-events="none">
            <circle cx="228" cy="132" r="12" fill="#ffffff"/>
            <circle cx="226" cy="134" r="5.5" fill="#33304d" stroke="none"/>
            <circle cx="263" cy="132" r="12" fill="#ffffff"/>
            <circle cx="261" cy="134" r="5.5" fill="#33304d" stroke="none"/>
            <path d="M232 150q13 10 26 0" stroke-width="4"/>
            <circle cx="208" cy="146" r="8" fill="#ffb3c1" stroke="none" opacity=".75"/>
            <circle cx="282" cy="146" r="8" fill="#ffb3c1" stroke="none" opacity=".75"/>
            <path d="M52 196l6 10M320 208l5 8M184 322l5 8M102 70l5 8" stroke-width="3.5" opacity=".4"/>
            <ellipse cx="165" cy="42" rx="32" ry="8" stroke-width="3.5" opacity=".5"/>
            <path d="M140 250c8 4 16 4 24 0M122 204c10 4 20 4 30 0" stroke-width="3.5" opacity=".35"/>
            <path d="M310 334h40M256 362h12" stroke-width="3.5" opacity=".3"/>
          </g>
        </g>
      </svg>
    `,
  },
  {
    id: 'lua-sonhadora',
    name: 'Lua sonhadora',
    emoji: '🌙',
    category: 'unicornios',
    accent: '#b39dff',
    description: 'Uma lua dorminhoca de touca, cercada de estrelas e nuvens.',
    svg: `
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400">
        <rect data-region="fundo" x="0" y="0" width="400" height="400" fill="#ffffff" stroke="none"/>
        <g pointer-events="none" opacity=".7">
          <circle cx="70" cy="40" r="4" fill="#ffd1dc"/>
          <circle cx="104" cy="112" r="4" fill="#c7f0e3"/>
          <circle cx="250" cy="318" r="4" fill="#ffe7a3"/>
          <circle cx="392" cy="248" r="4" fill="#d8ccff"/>
          <path d="M4 340l6 10M20 334l4 8" fill="none" stroke="#b39dff" stroke-width="5" stroke-linecap="round"/>
        </g>
        <g fill="none" stroke="#33304d" stroke-width="6.5" stroke-linecap="round" stroke-linejoin="round">
          <path data-region="lua" d="M191.6 83.7A112 112 0 1 0 268.2 263.9A98 98 0 1 1 191.6 83.7Z" fill="#ffffff"/>
          <path data-region="gorro" d="M148 112C146 70 196 38 268 50C246 62 232 78 226 98C200 84 170 92 148 112Z" fill="#ffffff"/>
          <circle data-region="pom-pom" cx="274" cy="48" r="18" fill="#ffffff"/>
          <path data-region="lua-pequena" d="M342 78C316 96 310 128 328 148C346 166 378 160 390 138C366 148 344 130 342 106C341 96 342 86 342 78Z" fill="#ffffff"/>
          <g data-region="estrela-cadente" fill="#ffffff">
            <path d="M64 92C44 108 30 128 18 154C34 148 48 144 62 144C66 126 72 108 82 96Z"/>
            <path d="M82 54L88 70L104 76L88 82L82 98L76 82L60 76L76 70Z"/>
          </g>
          <path data-region="estrela-1" d="M46 204L50.5 217.5L64 222L50.5 226.5L46 240L41.5 226.5L28 222L41.5 217.5Z" fill="#ffffff"/>
          <path data-region="estrela-2" d="M28 268L31.5 278.5L42 282L31.5 285.5L28 296L24.5 285.5L14 282L24.5 278.5Z" fill="#ffffff"/>
          <path data-region="estrela-3" d="M352 26L356 38L368 42L356 46L352 58L348 46L336 42L348 38Z" fill="#ffffff"/>
          <path data-region="estrela-4" d="M368 188L372.5 201.5L386 206L372.5 210.5L368 224L363.5 210.5L350 206L363.5 201.5Z" fill="#ffffff"/>
          <path data-region="estrela-5" d="M126 20L129.5 30.5L140 34L129.5 37.5L126 48L122.5 37.5L112 34L122.5 30.5Z" fill="#ffffff"/>
          <path data-region="nuvem-1" d="M14 378C6 356 28 342 50 348C58 322 96 318 110 344C132 338 152 352 150 372C160 380 154 394 142 394H22C14 392 10 386 14 378Z" fill="#ffffff"/>
          <path data-region="nuvem-2" d="M156 386C150 370 166 358 182 362C188 342 218 340 228 360C246 356 262 368 260 382C268 388 262 396 254 396H164C158 396 154 392 156 386Z" fill="#ffffff"/>
          <path data-region="nuvem-3" d="M264 384C256 362 278 346 300 352C308 326 346 322 360 348C378 342 396 356 392 376C400 384 396 396 386 396H272C264 394 260 390 264 384Z" fill="#ffffff"/>
          <path data-region="nuvem-4" d="M326 292C320 276 336 264 352 268C358 250 382 248 388 266C398 268 400 278 394 286C398 292 394 298 386 298H336C328 298 324 296 326 292Z" fill="#ffffff"/>
          <g pointer-events="none">
            <path d="M88 182q12 12 24 0" stroke-width="4.5"/>
            <path d="M90 216q11 9 22 0" stroke-width="4.5"/>
            <circle cx="118" cy="208" r="8" fill="#ffb3c1" stroke="none" opacity=".75"/>
            <path d="M180 86l10 12M200 84l8 12M220 88l4 12" stroke-width="3.5" opacity=".45"/>
            <path d="M272 50q8 6 12 14M330 100l8-6M354 152l10-6" stroke-width="3.5" opacity=".4"/>
            <path d="M74 384q16-12 34 0M304 380q16-12 34 0" stroke-width="3.5" opacity=".35"/>
            <path d="M150 144c4 8 12 10 20 6" stroke-width="3.5" opacity=".35"/>
          </g>
        </g>
      </svg>
    `,
  },
  {
    id: 'coracao-magico',
    name: 'Coração mágico',
    emoji: '💖',
    category: 'unicornios',
    accent: '#ff8fb3',
    description: 'Um coração alado com coroa, cheinho de magia.',
    svg: `
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400">
        <rect data-region="fundo" x="0" y="0" width="400" height="400" fill="#ffffff" stroke="none"/>
        <g pointer-events="none" opacity=".7">
          <circle cx="140" cy="58" r="4" fill="#c7f0e3"/>
          <circle cx="270" cy="54" r="4" fill="#ffe7a3"/>
          <circle cx="38" cy="226" r="4" fill="#d8ccff"/>
          <circle cx="370" cy="222" r="4" fill="#ffd1dc"/>
          <path d="M30 394h40M340 392h34" fill="none" stroke="#f6c6e2" stroke-width="6" stroke-linecap="round"/>
        </g>
        <g fill="none" stroke="#33304d" stroke-width="6.5" stroke-linecap="round" stroke-linejoin="round">
          <path data-region="asa-esq-1" d="M116 192C84 154 44 138 12 146C28 162 40 180 46 200C70 190 94 194 116 208Z" fill="#ffffff"/>
          <path data-region="asa-esq-2" d="M112 208C76 186 38 184 10 200C28 212 42 228 52 246C72 228 94 226 114 230Z" fill="#ffffff"/>
          <path data-region="asa-esq-3" d="M114 224C82 222 52 238 36 268C56 264 76 268 92 278C96 258 106 244 122 236Z" fill="#ffffff"/>
          <path data-region="asa-dir-1" d="M284 192C316 154 356 138 388 146C372 162 360 180 354 200C330 190 306 194 284 208Z" fill="#ffffff"/>
          <path data-region="asa-dir-2" d="M288 208C324 186 362 184 390 200C372 212 358 228 348 246C328 228 306 226 286 230Z" fill="#ffffff"/>
          <path data-region="asa-dir-3" d="M286 224C318 222 348 238 364 268C344 264 324 268 308 278C304 258 294 244 278 236Z" fill="#ffffff"/>
          <path data-region="estrela-1" d="M50 52L55.5 68.5L72 74L55.5 79.5L50 96L44.5 79.5L28 74L44.5 68.5Z" fill="#ffffff"/>
          <path data-region="estrela-2" d="M350 58L355 73L370 78L355 83L350 98L345 83L330 78L345 73Z" fill="#ffffff"/>
          <path data-region="nuvem" d="M106 390C98 368 118 354 140 360C148 336 186 332 202 356C226 350 248 364 246 384C252 390 248 396 238 396H116C108 396 104 396 106 390Z" fill="#ffffff"/>
          <path data-region="coracao" d="M200 322C150 288 100 250 100 196C100 158 130 134 162 142C180 146 194 160 200 176C206 160 220 146 238 142C270 134 300 158 300 196C300 250 250 288 200 322Z" fill="#ffffff"/>
          <path data-region="coroa-base" d="M152 128L160 98H240L248 128C232 136 216 140 200 140C184 140 168 136 152 128Z" fill="#ffffff"/>
          <path data-region="coroa-ponta-1" d="M160 100L150 62L178 92Z" fill="#ffffff"/>
          <path data-region="coroa-ponta-2" d="M182 96L200 48L218 96Z" fill="#ffffff"/>
          <path data-region="coroa-ponta-3" d="M222 92L250 62L240 100Z" fill="#ffffff"/>
          <g pointer-events="none">
            <circle cx="174" cy="214" r="13" fill="#ffffff"/>
            <circle cx="172" cy="216" r="6" fill="#33304d" stroke="none"/>
            <circle cx="170" cy="214" r="2.5" fill="#ffffff" stroke="none"/>
            <circle cx="226" cy="214" r="13" fill="#ffffff"/>
            <circle cx="228" cy="216" r="6" fill="#33304d" stroke="none"/>
            <circle cx="226" cy="214" r="2.5" fill="#ffffff" stroke="none"/>
            <path d="M184 240q16 14 32 0" stroke-width="4.5"/>
            <circle cx="146" cy="230" r="9" fill="#ffb3c1" stroke="none" opacity=".75"/>
            <circle cx="254" cy="230" r="9" fill="#ffb3c1" stroke="none" opacity=".75"/>
            <circle cx="200" cy="82" r="7" fill="#ffe7a3" stroke="none"/>
            <circle cx="150" cy="78" r="5" fill="#ffe7a3" stroke="none"/>
            <circle cx="250" cy="78" r="5" fill="#ffe7a3" stroke="none"/>
            <path d="M114 170c8 6 14 14 18 24M130 160c8 6 14 14 18 24M286 170c-8 6-14 14-18 24M270 160c-8 6-14 14-18 24" stroke-width="3.5" opacity=".35"/>
            <path d="M92 326l6 10M304 328l-6 8M180 372h14" stroke-width="3.5" opacity=".35"/>
          </g>
        </g>
      </svg>
    `,
  },
];
