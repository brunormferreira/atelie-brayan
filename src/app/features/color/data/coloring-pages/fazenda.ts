import { ColoringPageSeed } from '../coloring-page.model';

/** Hand-authored artwork for the "Fazenda" group. */
export const FAZENDA: readonly ColoringPageSeed[] = [
  {
    id: 'celeiro',
    name: 'Celeiro',
    emoji: '🏡',
    category: 'fazenda',
    accent: '#f6b26b',
    description: 'Um celeiro alegre com silo, macieira e feno.',
    svg: `
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400">
        <rect data-region="fundo" x="0" y="0" width="400" height="400" fill="#ffffff" stroke="none"/>
        <g pointer-events="none" opacity=".7">
          <circle cx="150" cy="46" r="5" fill="#ffe7a3"/>
          <circle cx="356" cy="54" r="4" fill="#ffd1dc"/>
          <circle cx="28" cy="160" r="4" fill="#c7f0e3"/>
          <circle cx="376" cy="166" r="4" fill="#d8ccff"/>
          <path d="M20 388h48M342 388h40" fill="none" stroke="#a8e6cf" stroke-width="6" stroke-linecap="round"/>
        </g>
        <g fill="none" stroke="#33304d" stroke-width="6.5" stroke-linecap="round" stroke-linejoin="round">
          <circle data-region="sol" cx="54" cy="64" r="30" fill="#ffffff"/>
          <g pointer-events="none" stroke-width="4">
            <path d="M54 22v-8M54 114v-8M12 64h-8M104 64h-8M24 34l-6-6M90 100l-6-6M84 34l6-6M18 100l6-6"/>
          </g>
          <path data-region="nuvem" d="M226 72C218 52 238 38 258 44C266 22 304 20 316 44C338 38 358 54 354 72C362 78 358 88 346 88H240C228 88 222 80 226 72Z" fill="#ffffff"/>
          <path data-region="colina" d="M0 332Q100 304 200 318T400 330V400H0Z" fill="#ffffff"/>
          <g data-region="macieira-copa" fill="#ffffff">
            <circle cx="358" cy="236" r="34"/>
            <circle cx="336" cy="254" r="24"/>
            <circle cx="378" cy="262" r="22"/>
          </g>
          <rect data-region="macieira-tronco" x="346" y="280" width="24" height="62" rx="10" fill="#ffffff"/>
          <path data-region="silo-telhado" d="M266 180Q268 148 300 138Q332 148 334 180Z" fill="#ffffff"/>
          <path data-region="silo" d="M272 180H328V334H272Z" fill="#ffffff"/>
          <path data-region="celeiro-parede" d="M114 212H268V336H114Z" fill="#ffffff"/>
          <path data-region="celeiro-telhado" d="M92 218L191 116L290 218Z" fill="#ffffff"/>
          <path data-region="celeiro-porta" d="M164 336V276Q164 252 191 252Q218 252 218 276V336Z" fill="#ffffff"/>
          <path data-region="celeiro-janela" d="M130 248H158V278H130Z" fill="#ffffff"/>
          <rect data-region="fardo" x="28" y="298" width="66" height="42" rx="12" fill="#ffffff"/>
          <g data-region="cerca" fill="#ffffff">
            <rect x="20" y="352" width="12" height="38" rx="4"/>
            <rect x="42" y="346" width="12" height="44" rx="4"/>
            <rect x="64" y="352" width="12" height="38" rx="4"/>
            <rect x="14" y="362" width="68" height="9" rx="4"/>
          </g>
          <path data-region="arbusto" d="M342 370C332 350 346 330 364 334C372 316 398 322 398 344V374H342Z" fill="#ffffff"/>
          <g pointer-events="none">
            <path d="M191 118V98M191 100l10-6" stroke-width="4"/>
            <path d="M169 270L191 296M213 270L191 296M191 252V336" stroke-width="3.5" opacity=".4"/>
            <rect x="274" y="196" width="52" height="120" fill="none" stroke-width="3.5" opacity=".4"/>
            <path d="M276 214h48M276 238h48M276 262h48M276 286h48M294 196v120M314 196v120" stroke-width="3.5" opacity=".35"/>
            <path d="M136 262h16M144 256v22" stroke-width="3.5" opacity=".45"/>
            <path d="M38 316h46M38 328h46M54 302v34M76 302v34" stroke-width="3.5" opacity=".4"/>
            <circle cx="350" cy="232" r="7" fill="#ffb3c1" stroke="none"/>
            <circle cx="372" cy="250" r="6" fill="#ffb3c1" stroke="none"/>
            <path d="M354 286v42M346 304l8-8 8 8" stroke-width="3.5" opacity=".35"/>
            <path d="M238 58q10-6 20 0M262 70q10-6 20 0" stroke-width="3.5" opacity=".35"/>
          </g>
        </g>
      </svg>
    `,
  },
  {
    id: 'vaca',
    name: 'Vaca',
    emoji: '🐄',
    category: 'fazenda',
    accent: '#f7c9c9',
    description: 'Uma vaquinha malhada pastando no capim.',
    svg: `
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400">
        <rect data-region="fundo" x="0" y="0" width="400" height="400" fill="#ffffff" stroke="none"/>
        <g pointer-events="none" opacity=".7">
          <circle cx="152" cy="48" r="5" fill="#ffe7a3"/>
          <circle cx="368" cy="116" r="4" fill="#ffd1dc"/>
          <circle cx="34" cy="120" r="4" fill="#c7f0e3"/>
          <path d="M24 390h46M330 390h44" fill="none" stroke="#a8e6cf" stroke-width="6" stroke-linecap="round"/>
        </g>
        <g fill="none" stroke="#33304d" stroke-width="6.5" stroke-linecap="round" stroke-linejoin="round">
          <circle data-region="sol" cx="346" cy="64" r="32" fill="#ffffff"/>
          <g pointer-events="none" stroke-width="4">
            <path d="M346 18v-8M346 118v-8M300 64h-8M400 64h-8M314 32l-6-6M384 102l-6-6M378 32l6-6M308 102l6-6"/>
          </g>
          <path data-region="nuvem" d="M72 80C64 60 84 44 106 50C114 28 152 26 164 50C186 44 206 60 202 78C210 84 206 94 194 94H86C74 94 68 86 72 80Z" fill="#ffffff"/>
          <path data-region="grama" d="M0 338Q100 310 200 324T400 336V400H0Z" fill="#ffffff"/>
          <path data-region="rabo" d="M300 240C338 224 364 232 372 258C352 258 338 266 326 280Z" fill="#ffffff"/>
          <g data-region="patas" fill="#ffffff">
            <path d="M132 302L126 356Q126 370 140 370H162Q174 370 174 356L176 310Z"/>
            <path d="M190 312L188 358Q188 372 202 372H224Q236 372 236 358L234 316Z"/>
            <path d="M250 312L252 356Q252 370 266 370H288Q300 370 300 356L294 304Z"/>
            <path d="M306 296L316 354Q318 368 332 368H350Q364 366 360 350L346 288Z"/>
          </g>
          <ellipse data-region="corpo" cx="222" cy="252" rx="116" ry="76" fill="#ffffff"/>
          <path data-region="mancha-1" d="M190 194C214 180 246 190 254 214C260 236 242 254 220 248C198 242 180 224 190 194Z" fill="#ffffff"/>
          <path data-region="mancha-2" d="M272 256C292 238 322 246 328 270C332 290 314 306 294 300C274 294 262 276 272 256Z" fill="#ffffff"/>
          <path data-region="mancha-3" d="M148 270C166 256 190 264 194 286C196 304 180 316 162 310C144 304 136 286 148 270Z" fill="#ffffff"/>
          <path data-region="orelha-esq" d="M94 154C68 138 44 148 42 172C58 184 82 184 100 174Z" fill="#ffffff"/>
          <path data-region="orelha-dir" d="M158 164C182 146 204 158 204 182C188 194 166 192 148 182Z" fill="#ffffff"/>
          <g data-region="chifres" fill="#ffffff">
            <path d="M96 136C84 112 86 92 100 80C108 98 114 116 114 136Z"/>
            <path d="M150 136C150 112 160 94 176 84C178 104 172 122 164 138Z"/>
          </g>
          <circle data-region="cabeca" cx="118" cy="204" r="64" fill="#ffffff"/>
          <ellipse data-region="focinho" cx="72" cy="234" rx="40" ry="30" fill="#ffffff"/>
          <g pointer-events="none">
            <circle cx="96" cy="194" r="8" fill="#33304d" stroke="none"/>
            <circle cx="144" cy="194" r="8" fill="#33304d" stroke="none"/>
            <circle cx="94" cy="191" r="2.6" fill="#ffffff" stroke="none"/>
            <circle cx="142" cy="191" r="2.6" fill="#ffffff" stroke="none"/>
            <ellipse cx="64" cy="228" rx="7" ry="5" fill="#33304d" stroke="none"/>
            <ellipse cx="84" cy="228" rx="7" ry="5" fill="#33304d" stroke="none"/>
            <path d="M64 246q12 8 26 2" stroke-width="3.5"/>
            <circle cx="88" cy="220" r="7" fill="#ffb3c1" stroke="none" opacity=".75"/>
            <circle cx="150" cy="220" r="7" fill="#ffb3c1" stroke="none" opacity=".75"/>
            <path d="M196 216q14 10 24 26M292 246q16 4 26 18M140 326v22M200 330v24M262 330v22M322 322v20" stroke-width="3.5" opacity=".35"/>
            <path d="M198 238c15-10 36-6 44 10M306 274c12-8 26-4 32 8" stroke-width="3.5" opacity=".35"/>
            <path d="M32 356l6-16 6 16M354 346l6-16 6 16" stroke-width="3.5" opacity=".4"/>
          </g>
        </g>
      </svg>
    `,
  },
  {
    id: 'porco',
    name: 'Porco',
    emoji: '🐷',
    category: 'fazenda',
    accent: '#ffb3c7',
    description: 'Um porquinho cor-de-rosa feliz na lama.',
    svg: `
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400">
        <rect data-region="fundo" x="0" y="0" width="400" height="400" fill="#ffffff" stroke="none"/>
        <g pointer-events="none" opacity=".7">
          <circle cx="160" cy="44" r="5" fill="#ffe7a3"/>
          <circle cx="358" cy="62" r="4" fill="#d8ccff"/>
          <circle cx="30" cy="142" r="4" fill="#c7f0e3"/>
          <path d="M22 388h46M334 388h42" fill="none" stroke="#a8e6cf" stroke-width="6" stroke-linecap="round"/>
        </g>
        <g fill="none" stroke="#33304d" stroke-width="6.5" stroke-linecap="round" stroke-linejoin="round">
          <circle data-region="sol" cx="344" cy="64" r="32" fill="#ffffff"/>
          <g pointer-events="none" stroke-width="4">
            <path d="M344 18v-8M344 118v-8M298 64h-8M398 64h-8M312 32l-6-6M382 102l-6-6M376 32l6-6M306 102l6-6"/>
          </g>
          <path data-region="nuvem" d="M58 86C50 66 70 50 92 56C100 34 138 32 150 56C172 50 192 66 188 84C196 90 192 100 180 100H72C60 100 54 92 58 86Z" fill="#ffffff"/>
          <g data-region="cerca" fill="#ffffff">
            <rect x="258" y="292" width="13" height="52" rx="4"/>
            <rect x="282" y="286" width="13" height="58" rx="4"/>
            <rect x="306" y="292" width="13" height="52" rx="4"/>
            <rect x="252" y="306" width="72" height="10" rx="4"/>
            <rect x="252" y="330" width="72" height="10" rx="4"/>
          </g>
          <ellipse data-region="lama" cx="200" cy="348" rx="162" ry="34" fill="#ffffff"/>
          <g data-region="patas" fill="#ffffff">
            <rect x="124" y="296" width="30" height="66" rx="14"/>
            <rect x="176" y="302" width="30" height="60" rx="14"/>
            <rect x="238" y="302" width="30" height="60" rx="14"/>
            <rect x="282" y="296" width="30" height="66" rx="14"/>
          </g>
          <path data-region="rabo" d="M318 236C346 224 362 240 350 256C340 268 320 260 326 246C330 236 342 238 344 246" fill="#ffffff"/>
          <ellipse data-region="corpo" cx="222" cy="244" rx="110" ry="82" fill="#ffffff"/>
          <ellipse data-region="barriga" cx="240" cy="270" rx="62" ry="48" fill="#ffffff"/>
          <path data-region="orelha-esq" d="M70 164C46 136 58 112 86 122C96 138 98 158 92 172Z" fill="#ffffff"/>
          <path data-region="orelha-dir" d="M138 162C146 128 174 120 184 144C180 162 168 176 152 184Z" fill="#ffffff"/>
          <circle data-region="cabeca" cx="112" cy="222" r="62" fill="#ffffff"/>
          <ellipse data-region="focinho" cx="68" cy="244" rx="38" ry="29" fill="#ffffff"/>
          <g pointer-events="none">
            <circle cx="100" cy="208" r="8" fill="#33304d" stroke="none"/>
            <circle cx="140" cy="208" r="8" fill="#33304d" stroke="none"/>
            <circle cx="98" cy="205" r="2.6" fill="#ffffff" stroke="none"/>
            <circle cx="138" cy="205" r="2.6" fill="#ffffff" stroke="none"/>
            <ellipse cx="60" cy="238" rx="6" ry="5" fill="#33304d" stroke="none"/>
            <ellipse cx="78" cy="238" rx="6" ry="5" fill="#33304d" stroke="none"/>
            <path d="M58 254q14 8 26 0" stroke-width="3.5"/>
            <circle cx="88" cy="236" r="8" fill="#ffb3c1" stroke="none" opacity=".8"/>
            <circle cx="152" cy="236" r="8" fill="#ffb3c1" stroke="none" opacity=".8"/>
            <path d="M212 268c20-6 38 2 46 18M144 318c20-8 42-4 56 8M280 320c14-6 28-2 36 8" stroke-width="3.5" opacity=".35"/>
            <circle cx="190" cy="316" r="5" fill="none" stroke-width="3" opacity=".5"/>
            <circle cx="242" cy="330" r="4" fill="none" stroke-width="3" opacity=".5"/>
            <path d="M36 356l6-14 6 14M366 352l6-14 6 14" stroke-width="3.5" opacity=".4"/>
          </g>
          <g data-region="flor-esq" fill="#ffffff">
            <ellipse cx="76" cy="366" rx="15" ry="20"/>
            <ellipse cx="76" cy="366" rx="15" ry="20" transform="rotate(72 76 366)"/>
            <ellipse cx="76" cy="366" rx="15" ry="20" transform="rotate(144 76 366)"/>
            <ellipse cx="76" cy="366" rx="15" ry="20" transform="rotate(216 76 366)"/>
            <ellipse cx="76" cy="366" rx="15" ry="20" transform="rotate(288 76 366)"/>
          </g>
          <g data-region="flor-dir" fill="#ffffff">
            <ellipse cx="316" cy="370" rx="14" ry="19"/>
            <ellipse cx="316" cy="370" rx="14" ry="19" transform="rotate(72 316 370)"/>
            <ellipse cx="316" cy="370" rx="14" ry="19" transform="rotate(144 316 370)"/>
            <ellipse cx="316" cy="370" rx="14" ry="19" transform="rotate(216 316 370)"/>
            <ellipse cx="316" cy="370" rx="14" ry="19" transform="rotate(288 316 370)"/>
          </g>
          <g pointer-events="none">
            <circle cx="76" cy="366" r="10" fill="#ffe7a3" stroke-width="3.5"/>
            <circle cx="316" cy="370" r="9" fill="#ffe7a3" stroke-width="3.5"/>
          </g>
        </g>
      </svg>
    `,
  },
  {
    id: 'galinha',
    name: 'Galinha',
    emoji: '🐔',
    category: 'fazenda',
    accent: '#ffd27d',
    description: 'Uma galinha feliz com ninho e dois ovinhos.',
    svg: `
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400">
        <rect data-region="fundo" x="0" y="0" width="400" height="400" fill="#ffffff" stroke="none"/>
        <g pointer-events="none" opacity=".7">
          <circle cx="152" cy="46" r="5" fill="#ffe7a3"/>
          <circle cx="372" cy="140" r="4" fill="#ffd1dc"/>
          <circle cx="26" cy="160" r="4" fill="#c7f0e3"/>
          <path d="M28 390h48M330 390h42" fill="none" stroke="#a8e6cf" stroke-width="6" stroke-linecap="round"/>
        </g>
        <g fill="none" stroke="#33304d" stroke-width="6.5" stroke-linecap="round" stroke-linejoin="round">
          <circle data-region="sol" cx="54" cy="62" r="30" fill="#ffffff"/>
          <g pointer-events="none" stroke-width="4">
            <path d="M54 20v-8M54 112v-8M12 62h-8M104 62h-8M24 32l-6-6M90 98l-6-6M84 32l6-6M18 98l6-6"/>
          </g>
          <path data-region="nuvem" d="M214 74C206 54 226 38 248 44C256 22 294 20 306 44C328 38 348 54 344 72C352 78 348 88 336 88H230C218 88 212 80 214 74Z" fill="#ffffff"/>
          <ellipse data-region="ninho" cx="200" cy="350" rx="166" ry="34" fill="#ffffff"/>
          <g data-region="perna-esq" fill="#ffffff">
            <rect x="154" y="294" width="10" height="52" rx="5"/>
            <path d="M136 344H180V356H136Z"/>
          </g>
          <g data-region="perna-dir" fill="#ffffff">
            <rect x="208" y="294" width="10" height="52" rx="5"/>
            <path d="M190 344H234V356H190Z"/>
          </g>
          <path data-region="cauda" d="M114 222C72 180 42 196 58 228C36 234 34 264 62 268C48 292 82 304 108 282Z" fill="#ffffff"/>
          <ellipse data-region="corpo" cx="176" cy="252" rx="108" ry="86" fill="#ffffff"/>
          <ellipse data-region="asa" cx="164" cy="258" rx="62" ry="44" fill="#ffffff" transform="rotate(-12 164 258)"/>
          <path data-region="papo" d="M224 232C248 244 250 276 228 292C214 276 210 252 224 232Z" fill="#ffffff"/>
          <circle data-region="cabeca" cx="242" cy="154" r="56" fill="#ffffff"/>
          <path data-region="crista" d="M218 108C208 74 232 58 246 80C254 52 286 56 282 86C306 78 318 104 296 120C278 108 250 104 218 108Z" fill="#ffffff"/>
          <path data-region="bico" d="M292 148L344 164L292 180Z" fill="#ffffff"/>
          <ellipse data-region="ovo-1" cx="314" cy="332" rx="24" ry="30" fill="#ffffff"/>
          <ellipse data-region="ovo-2" cx="348" cy="344" rx="20" ry="26" fill="#ffffff"/>
          <g pointer-events="none">
            <circle cx="258" cy="146" r="8" fill="#33304d" stroke="none"/>
            <circle cx="256" cy="143" r="2.6" fill="#ffffff" stroke="none"/>
            <path d="M292 174C288 194 274 202 262 194C256 190 254 182 256 174Z" fill="#ff8f8f"/>
            <circle cx="244" cy="176" r="8" fill="#ffb3c1" stroke="none" opacity=".75"/>
            <path d="M132 248q30 18 62 8M144 278q24 12 48 4M210 228q12 12 10 28" stroke-width="3.5" opacity=".35"/>
            <path d="M150 354h26M206 354h26M338 330l6-12 6 12M28 366l6-12 6 12" stroke-width="3.5" opacity=".4"/>
            <path d="M76 348c18-4 34 2 44 14M282 350c16 4 28 12 34 22" stroke-width="3.5" opacity=".35"/>
          </g>
        </g>
      </svg>
    `,
  },
  {
    id: 'cavalo',
    name: 'Cavalo',
    emoji: '🐴',
    category: 'fazenda',
    accent: '#e6b980',
    description: 'Um cavalo simpático com crina e sela colorida.',
    svg: `
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400">
        <rect data-region="fundo" x="0" y="0" width="400" height="400" fill="#ffffff" stroke="none"/>
        <g pointer-events="none" opacity=".7">
          <circle cx="180" cy="42" r="5" fill="#ffe7a3"/>
          <circle cx="366" cy="100" r="4" fill="#ffd1dc"/>
          <circle cx="22" cy="140" r="4" fill="#c7f0e3"/>
          <path d="M22 388h48M332 388h42" fill="none" stroke="#a8e6cf" stroke-width="6" stroke-linecap="round"/>
        </g>
        <g fill="none" stroke="#33304d" stroke-width="6.5" stroke-linecap="round" stroke-linejoin="round">
          <circle data-region="sol" cx="54" cy="64" r="30" fill="#ffffff"/>
          <g pointer-events="none" stroke-width="4">
            <path d="M54 22v-8M54 114v-8M12 64h-8M104 64h-8M24 34l-6-6M90 100l-6-6M84 34l6-6M18 100l6-6"/>
          </g>
          <path data-region="nuvem" d="M216 72C208 52 228 36 250 42C258 20 296 18 308 42C330 36 350 52 346 70C354 76 350 86 338 86H232C220 86 214 78 216 72Z" fill="#ffffff"/>
          <path data-region="colina" d="M0 334Q100 306 200 320T400 332V400H0Z" fill="#ffffff"/>
          <g data-region="cerca" fill="#ffffff">
            <rect x="282" y="296" width="12" height="52" rx="4"/>
            <rect x="306" y="290" width="12" height="58" rx="4"/>
            <rect x="330" y="296" width="12" height="52" rx="4"/>
            <rect x="276" y="310" width="72" height="10" rx="4"/>
            <rect x="276" y="334" width="72" height="10" rx="4"/>
          </g>
          <path data-region="rabo" d="M318 224C360 206 386 226 378 264C366 250 352 246 334 258Z" fill="#ffffff"/>
          <g data-region="pernas" fill="#ffffff">
            <path d="M132 278L122 350Q120 366 136 366H158Q172 366 172 350L176 290Z"/>
            <path d="M184 294L178 356Q178 370 192 370H212Q226 370 226 356L228 296Z"/>
            <path d="M256 294L258 356Q258 370 272 370H292Q306 370 306 356L300 292Z"/>
            <path d="M306 276L316 348Q318 364 334 364H354Q368 362 362 346L346 270Z"/>
          </g>
          <ellipse data-region="corpo" cx="236" cy="238" rx="104" ry="66" fill="#ffffff"/>
          <path data-region="pescoco" d="M162 220L112 126Q108 108 124 100L164 92Q184 92 190 112L214 194Z" fill="#ffffff"/>
          <path data-region="sela" d="M184 178Q236 194 286 180L280 212Q234 228 190 210Z" fill="#ffffff"/>
          <path data-region="crina" d="M112 108C76 106 62 132 78 154C70 168 78 188 98 192C100 174 114 158 136 148C142 132 132 112 112 108Z" fill="#ffffff"/>
          <path data-region="orelha-esq" d="M98 104L86 64L118 88Z" fill="#ffffff"/>
          <path data-region="orelha-dir" d="M132 94L148 60L158 100Z" fill="#ffffff"/>
          <ellipse data-region="cabeca" cx="128" cy="140" rx="48" ry="40" fill="#ffffff" transform="rotate(-18 128 140)"/>
          <path data-region="focinho" d="M104 144C86 132 64 142 58 162C56 180 72 196 92 196C104 194 114 186 116 172Z" fill="#ffffff"/>
          <g pointer-events="none">
            <circle cx="130" cy="130" r="8" fill="#33304d" stroke="none"/>
            <circle cx="128" cy="127" r="2.6" fill="#ffffff" stroke="none"/>
            <ellipse cx="76" cy="164" rx="6" ry="4.5" fill="#33304d" stroke="none"/>
            <path d="M70 180q12 8 24 2" stroke-width="3.5"/>
            <circle cx="106" cy="160" r="7" fill="#ffb3c1" stroke="none" opacity=".75"/>
            <path d="M190 192l8 10M240 198l8 10M288 192l8 10" stroke-width="3.5" opacity=".45"/>
            <path d="M122 110c-18 2-30 16-28 36M136 108c-10 8-18 20-20 34" stroke-width="3.5" opacity=".4"/>
            <path d="M332 266c-20 2-34 14-38 30M366 304c12 4 22 12 28 24" stroke-width="3.5" opacity=".4"/>
            <path d="M134 338h30M190 344h28M268 344h28M322 336h30" stroke-width="3.5" opacity=".35"/>
          </g>
        </g>
      </svg>
    `,
  },
  {
    id: 'ovelha',
    name: 'Ovelha',
    emoji: '🐑',
    category: 'fazenda',
    accent: '#c9e4ff',
    description: 'Uma ovelhinha fofinha com lã de nuvem.',
    svg: `
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400">
        <rect data-region="fundo" x="0" y="0" width="400" height="400" fill="#ffffff" stroke="none"/>
        <g pointer-events="none" opacity=".7">
          <circle cx="170" cy="44" r="5" fill="#ffe7a3"/>
          <circle cx="362" cy="120" r="4" fill="#ffd1dc"/>
          <circle cx="26" cy="150" r="4" fill="#c7f0e3"/>
          <path d="M24 388h48M332 388h42" fill="none" stroke="#a8e6cf" stroke-width="6" stroke-linecap="round"/>
        </g>
        <g fill="none" stroke="#33304d" stroke-width="6.5" stroke-linecap="round" stroke-linejoin="round">
          <circle data-region="sol" cx="344" cy="64" r="32" fill="#ffffff"/>
          <g pointer-events="none" stroke-width="4">
            <path d="M344 18v-8M344 118v-8M298 64h-8M398 64h-8M312 32l-6-6M382 102l-6-6M376 32l6-6M306 102l6-6"/>
          </g>
          <path data-region="nuvem" d="M62 86C54 66 74 50 96 56C104 34 142 32 154 56C176 50 196 66 192 84C200 90 196 100 184 100H76C64 100 58 92 62 86Z" fill="#ffffff"/>
          <path data-region="grama" d="M0 340Q100 312 200 326T400 338V400H0Z" fill="#ffffff"/>
          <g data-region="perna-esq" fill="#ffffff">
            <rect x="152" y="286" width="28" height="72" rx="12"/>
          </g>
          <g data-region="perna-dir" fill="#ffffff">
            <rect x="238" y="286" width="28" height="72" rx="12"/>
          </g>
          <circle data-region="rabo" cx="338" cy="248" r="24" fill="#ffffff"/>
          <path data-region="corpo" d="M112 252C102 218 126 194 156 200C168 168 212 160 236 184C260 162 302 176 306 208C342 208 358 242 340 266C358 294 334 324 304 318C286 342 244 344 222 322C194 338 154 326 148 298C116 300 100 274 112 252Z" fill="#ffffff"/>
          <circle data-region="cabeca" cx="96" cy="238" r="52" fill="#ffffff"/>
          <ellipse data-region="focinho" cx="62" cy="260" rx="28" ry="22" fill="#ffffff"/>
          <path data-region="orelha-esq" d="M62 208C38 182 18 194 26 218C34 232 50 238 66 232Z" fill="#ffffff"/>
          <path data-region="orelha-dir" d="M120 196C142 174 164 184 160 206C156 222 140 230 124 226Z" fill="#ffffff"/>
          <g data-region="flor-esq" fill="#ffffff">
            <ellipse cx="68" cy="366" rx="14" ry="18"/>
            <ellipse cx="68" cy="366" rx="14" ry="18" transform="rotate(72 68 366)"/>
            <ellipse cx="68" cy="366" rx="14" ry="18" transform="rotate(144 68 366)"/>
            <ellipse cx="68" cy="366" rx="14" ry="18" transform="rotate(216 68 366)"/>
            <ellipse cx="68" cy="366" rx="14" ry="18" transform="rotate(288 68 366)"/>
          </g>
          <g data-region="flor-dir" fill="#ffffff">
            <ellipse cx="312" cy="368" rx="14" ry="18"/>
            <ellipse cx="312" cy="368" rx="14" ry="18" transform="rotate(72 312 368)"/>
            <ellipse cx="312" cy="368" rx="14" ry="18" transform="rotate(144 312 368)"/>
            <ellipse cx="312" cy="368" rx="14" ry="18" transform="rotate(216 312 368)"/>
            <ellipse cx="312" cy="368" rx="14" ry="18" transform="rotate(288 312 368)"/>
          </g>
          <g data-region="cerca" fill="#ffffff">
            <rect x="280" y="296" width="12" height="48" rx="4"/>
            <rect x="302" y="290" width="12" height="54" rx="4"/>
            <rect x="324" y="296" width="12" height="48" rx="4"/>
            <rect x="274" y="308" width="68" height="9" rx="4"/>
            <rect x="274" y="330" width="68" height="9" rx="4"/>
          </g>
          <g pointer-events="none">
            <circle cx="88" cy="228" r="7.5" fill="#33304d" stroke="none"/>
            <circle cx="86" cy="225" r="2.4" fill="#ffffff" stroke="none"/>
            <ellipse cx="54" cy="254" rx="5.5" ry="4" fill="#33304d" stroke="none"/>
            <path d="M50 268q10 7 22 2" stroke-width="3.5"/>
            <circle cx="78" cy="250" r="7" fill="#ffb3c1" stroke="none" opacity=".75"/>
            <path d="M162 214c12 4 20 12 24 24M222 196c10 4 16 12 18 22M274 208c10 4 18 12 20 22M172 302c20-8 40-2 52 10M280 286c14 2 26 10 32 22" stroke-width="3.5" opacity=".35"/>
            <circle cx="68" cy="366" r="9" fill="#ffe7a3" stroke-width="3.5"/>
            <circle cx="312" cy="368" r="9" fill="#ffe7a3" stroke-width="3.5"/>
            <path d="M40 356l5-14 5 14M350 350l5-14 5 14" stroke-width="3.5" opacity=".4"/>
          </g>
        </g>
      </svg>
    `,
  },
  {
    id: 'pato',
    name: 'Pato',
    emoji: '🦆',
    category: 'fazenda',
    accent: '#8fd8d0',
    description: 'Um patinho nadando tranquilo no lago.',
    svg: `
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400">
        <rect data-region="fundo" x="0" y="0" width="400" height="400" fill="#ffffff" stroke="none"/>
        <g pointer-events="none" opacity=".7">
          <circle cx="182" cy="42" r="5" fill="#ffe7a3"/>
          <circle cx="364" cy="114" r="4" fill="#ffd1dc"/>
          <circle cx="26" cy="118" r="4" fill="#c7f0e3"/>
          <path d="M24 392h46M332 392h42" fill="none" stroke="#a8e6cf" stroke-width="6" stroke-linecap="round"/>
        </g>
        <g fill="none" stroke="#33304d" stroke-width="6.5" stroke-linecap="round" stroke-linejoin="round">
          <circle data-region="sol" cx="54" cy="62" r="30" fill="#ffffff"/>
          <g pointer-events="none" stroke-width="4">
            <path d="M54 20v-8M54 112v-8M12 62h-8M104 62h-8M24 32l-6-6M90 98l-6-6M84 32l6-6M18 98l6-6"/>
          </g>
          <path data-region="nuvem" d="M212 72C204 52 224 36 246 42C254 20 292 18 304 42C326 36 346 52 342 70C350 76 346 86 334 86H228C216 86 210 78 212 72Z" fill="#ffffff"/>
          <path data-region="lago" d="M0 294Q80 268 200 280T400 290V400H0Z" fill="#ffffff"/>
          <g data-region="junco-esq" fill="#ffffff">
            <rect x="34" y="210" width="10" height="112" rx="5"/>
            <ellipse cx="39" cy="204" rx="12" ry="26"/>
            <rect x="58" y="236" width="9" height="92" rx="4.5"/>
            <ellipse cx="62" cy="230" rx="10" ry="22"/>
          </g>
          <g data-region="junco-dir" fill="#ffffff">
            <rect x="344" y="218" width="10" height="108" rx="5"/>
            <ellipse cx="349" cy="212" rx="12" ry="26"/>
            <rect x="324" y="248" width="9" height="86" rx="4.5"/>
            <ellipse cx="328" cy="242" rx="10" ry="22"/>
          </g>
          <path data-region="cauda" d="M102 250C72 218 46 228 58 252C70 268 90 272 108 270Z" fill="#ffffff"/>
          <ellipse data-region="corpo" cx="194" cy="272" rx="112" ry="62" fill="#ffffff"/>
          <ellipse data-region="asa" cx="188" cy="272" rx="58" ry="36" fill="#ffffff" transform="rotate(-10 188 272)"/>
          <path data-region="pe-esq" d="M148 326L132 356H174L166 326Z" fill="#ffffff"/>
          <path data-region="pe-dir" d="M206 326L192 356H234L226 326Z" fill="#ffffff"/>
          <circle data-region="cabeca" cx="266" cy="178" r="48" fill="#ffffff"/>
          <path data-region="bico" d="M306 172C338 164 366 170 376 184C358 198 332 198 308 192Z" fill="#ffffff"/>
          <g data-region="pedra" fill="#ffffff">
            <path d="M286 366C288 346 306 334 328 336C350 338 366 352 364 372C350 386 304 386 286 366Z"/>
          </g>
          <path data-region="flor" d="M118 360C102 344 82 352 90 370C78 382 92 398 108 388C122 396 138 382 126 368C136 354 126 344 118 360Z" fill="#ffffff"/>
          <g pointer-events="none">
            <circle cx="282" cy="170" r="7.5" fill="#33304d" stroke="none"/>
            <circle cx="280" cy="167" r="2.4" fill="#ffffff" stroke="none"/>
            <path d="M306 180q18 4 34 0" stroke-width="3.5" opacity=".5"/>
            <circle cx="266" cy="200" r="7" fill="#ffb3c1" stroke="none" opacity=".75"/>
            <path d="M142 256q26 12 52 4M164 298q24 10 48 2M190 302q18 8 34 4" stroke-width="3.5" opacity=".35"/>
            <path d="M64 344q26-12 52 0M268 382q24-8 44 0M36 378q18-8 36 0" stroke-width="3.5" opacity=".4"/>
            <circle cx="118" cy="370" r="10" fill="#ffe08a" stroke-width="3.5"/>
            <path d="M322 360l8 14M340 358l6 14M306 362l6 10" stroke-width="3.5" opacity=".4"/>
            <path d="M176 44q10-6 20 0M202 56q10-6 20 0" stroke-width="3.5" opacity=".35"/>
          </g>
        </g>
      </svg>
    `,
  },
  {
    id: 'espantalho',
    name: 'Espantalho',
    emoji: '🌾',
    category: 'fazenda',
    accent: '#ffcf70',
    description: 'Um espantalho de chapéu e braços abertos no milharal.',
    svg: `
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400">
        <rect data-region="fundo" x="0" y="0" width="400" height="400" fill="#ffffff" stroke="none"/>
        <g pointer-events="none" opacity=".7">
          <circle cx="164" cy="42" r="5" fill="#ffe7a3"/>
          <circle cx="370" cy="118" r="4" fill="#ffd1dc"/>
          <circle cx="26" cy="156" r="4" fill="#c7f0e3"/>
          <path d="M24 390h46M334 390h42" fill="none" stroke="#a8e6cf" stroke-width="6" stroke-linecap="round"/>
        </g>
        <g fill="none" stroke="#33304d" stroke-width="6.5" stroke-linecap="round" stroke-linejoin="round">
          <circle data-region="sol" cx="342" cy="64" r="32" fill="#ffffff"/>
          <g pointer-events="none" stroke-width="4">
            <path d="M342 18v-8M342 118v-8M296 64h-8M396 64h-8M310 32l-6-6M380 102l-6-6M374 32l6-6M304 102l6-6"/>
          </g>
          <path data-region="nuvem" d="M64 86C56 66 76 50 98 56C106 34 144 32 156 56C178 50 198 66 194 84C202 90 198 100 186 100H78C66 100 60 92 64 86Z" fill="#ffffff"/>
          <path data-region="colina" d="M0 332Q100 304 200 318T400 330V400H0Z" fill="#ffffff"/>
          <g data-region="cerca" fill="#ffffff">
            <rect x="270" y="294" width="12" height="50" rx="4"/>
            <rect x="292" y="288" width="12" height="56" rx="4"/>
            <rect x="314" y="294" width="12" height="50" rx="4"/>
            <rect x="264" y="306" width="68" height="9" rx="4"/>
            <rect x="264" y="328" width="68" height="9" rx="4"/>
          </g>
          <g data-region="milho" fill="#ffffff">
            <path d="M346 352C336 326 340 292 352 270C366 294 370 326 360 352Z"/>
            <path d="M342 300C320 278 300 278 292 292C310 310 330 314 348 306Z"/>
            <path d="M360 298C378 274 396 272 400 286C386 306 368 310 350 304Z"/>
          </g>
          <g data-region="botas" fill="#ffffff">
            <path d="M166 330H196L194 366Q194 380 178 380H142Q130 380 136 366Z"/>
            <path d="M204 330H234L260 366Q268 380 254 380H218Q204 380 204 366Z"/>
          </g>
          <path data-region="calca" d="M164 282H236L248 338H208L200 300L192 338H152Z" fill="#ffffff"/>
          <path data-region="camisa" d="M150 184L250 184L258 286H142Z" fill="#ffffff"/>
          <g data-region="braco-esq" fill="#ffffff">
            <path d="M150 194L72 166L58 196L142 232Z"/>
          </g>
          <g data-region="braco-dir" fill="#ffffff">
            <path d="M250 194L328 166L342 196L258 232Z"/>
          </g>
          <g data-region="palha-esq" fill="#ffffff">
            <path d="M60 178L28 154L20 170L48 194L16 196L18 214L54 208L38 230L54 242L74 206Z"/>
          </g>
          <g data-region="palha-dir" fill="#ffffff">
            <path d="M340 178L372 154L380 170L352 194L384 196L382 214L346 208L362 230L346 242L326 206Z"/>
          </g>
          <circle data-region="cabeca" cx="200" cy="148" r="50" fill="#ffffff"/>
          <path data-region="chapeu" d="M142 116C154 88 172 66 200 66C228 66 246 88 258 116L286 126C276 138 246 142 200 142C154 142 124 138 114 126Z" fill="#ffffff"/>
          <g pointer-events="none">
            <circle cx="182" cy="146" r="7" fill="#33304d" stroke="none"/>
            <circle cx="218" cy="146" r="7" fill="#33304d" stroke="none"/>
            <path d="M182 166q18 14 36 0" stroke-width="4"/>
            <circle cx="172" cy="162" r="7" fill="#ffb3c1" stroke="none" opacity=".75"/>
            <circle cx="228" cy="162" r="7" fill="#ffb3c1" stroke="none" opacity=".75"/>
            <path d="M154 128q46-12 92 0" stroke-width="3.5" opacity=".45"/>
            <circle cx="200" cy="240" r="7" fill="none" stroke-width="3.5" opacity=".4"/>
            <circle cx="200" cy="264" r="7" fill="none" stroke-width="3.5" opacity=".4"/>
            <path d="M160 312h68M200 286v40M176 344h14M210 344h14M200 338v24" stroke-width="3.5" opacity=".4"/>
            <path d="M350 290l8 14M354 308l10 10M358 324l8 10M300 286c12 8 20 18 22 30M310 278c10 8 18 18 20 28" stroke-width="3.5" opacity=".4"/>
            <path d="M28 366l6-14 6 14M370 356l6-14 6 14" stroke-width="3.5" opacity=".4"/>
          </g>
        </g>
      </svg>
    `,
  },
];
