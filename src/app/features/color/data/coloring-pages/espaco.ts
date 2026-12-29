import { ColoringPageSeed } from '../coloring-page.model';

/** Hand-authored artwork for the "Espaço" group. */
export const ESPACO: readonly ColoringPageSeed[] = [
  {
    id: 'astronauta',
    name: 'Astronauta',
    emoji: '🧑‍🚀',
    category: 'espaco',
    accent: '#a9c7ff',
    description: 'Um astronauta sorridente flutuando entre estrelas.',
    svg: `
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400">
        <rect data-region="fundo" x="0" y="0" width="400" height="400" fill="#ffffff" stroke="none"/>
        <g pointer-events="none" opacity=".7">
          <circle cx="150" cy="34" r="4" fill="#ffe7a3"/>
          <circle cx="364" cy="230" r="4" fill="#ffd1dc"/>
          <circle cx="32" cy="236" r="4" fill="#c7f0e3"/>
          <circle cx="292" cy="382" r="4" fill="#d8ccff"/>
          <path d="M22 392h44M332 392h44" fill="none" stroke="#b8d4ff" stroke-width="6" stroke-linecap="round"/>
        </g>
        <g fill="none" stroke="#33304d" stroke-width="6.5" stroke-linecap="round" stroke-linejoin="round">
          <path data-region="lua" d="M84 34C50 50 38 90 58 118C74 140 104 148 130 140C100 130 84 108 84 80C84 62 88 46 84 34Z" fill="#ffffff"/>
          <circle data-region="planeta" cx="342" cy="326" r="40" fill="#ffffff"/>
          <g data-region="estrela-1" fill="#ffffff">
            <path d="M288 40L299 66L327 68L306 86L312 114L288 98L264 114L270 86L249 68L277 66Z"/>
          </g>
          <g data-region="estrela-2" fill="#ffffff">
            <path d="M342 142L350 162L372 164L355 178L360 199L342 187L324 199L329 178L312 164L334 162Z"/>
          </g>
          <g pointer-events="none">
            <circle cx="334" cy="330" r="8" fill="none" stroke-width="3.5" opacity=".45"/>
            <circle cx="356" cy="338" r="5" fill="none" stroke-width="3.5" opacity=".45"/>
            <path d="M338 228l6 10 12 2-9 8 2 12-11-6-10 6 2-12-9-8 12-2Z" fill="#fff3c4" stroke="none" opacity=".8"/>
          </g>
          <rect data-region="mochila" x="234" y="180" width="50" height="96" rx="18" fill="#ffffff"/>
          <path data-region="braco-esq" d="M168 202C140 210 122 236 120 272L150 280C154 252 166 232 186 222Z" fill="#ffffff"/>
          <path data-region="braco-dir" d="M232 202C260 210 278 236 280 272L250 280C246 252 234 232 214 222Z" fill="#ffffff"/>
          <circle data-region="luva-esq" cx="130" cy="288" r="24" fill="#ffffff"/>
          <circle data-region="luva-dir" cx="270" cy="288" r="24" fill="#ffffff"/>
          <g data-region="pernas" fill="#ffffff">
            <path d="M168 280L160 336L190 338L200 294Z"/>
            <path d="M232 280L240 336L210 338L200 294Z"/>
          </g>
          <g data-region="botas" fill="#ffffff">
            <path d="M144 332H194V360Q194 374 180 374H132Q118 374 124 358Z"/>
            <path d="M256 332H206V360Q206 374 220 374H268Q282 374 276 358Z"/>
          </g>
          <path data-region="traje" d="M164 190Q164 172 182 172H218Q236 172 236 190V284H164Z" fill="#ffffff"/>
          <circle data-region="capacete" cx="200" cy="132" r="58" fill="#ffffff"/>
          <ellipse data-region="visor" cx="200" cy="136" rx="40" ry="32" fill="#ffffff"/>
          <g pointer-events="none">
            <path d="M244 196v54M234 214h20M234 234h20M234 254h20" stroke-width="4" opacity=".45"/>
            <path d="M200 208v28M186 226h28" stroke-width="3.5" opacity=".35"/>
            <circle cx="186" cy="136" r="4.5" fill="#33304d" stroke="none"/>
            <circle cx="214" cy="136" r="4.5" fill="#33304d" stroke="none"/>
            <path d="M188 150c4 5 8 7 12 7s8-2 12-7" stroke-width="3.5"/>
            <circle cx="174" cy="146" r="6" fill="#ffb3c1" stroke="none" opacity=".75"/>
            <circle cx="226" cy="146" r="6" fill="#ffb3c1" stroke="none" opacity=".75"/>
            <path d="M172 122c4-10 12-18 22-22M222 118c8 4 14 10 18 18" stroke-width="3.5" opacity=".4"/>
            <path d="M148 252c-6 8-8 16-8 26M252 252c6 8 8 16 8 26M160 356h26M214 356h26" stroke-width="3.5" opacity=".35"/>
          </g>
        </g>
      </svg>
    `,
  },
  {
    id: 'planeta',
    name: 'Planeta',
    emoji: '🪐',
    category: 'espaco',
    accent: '#c9b6ff',
    description: 'Um planeta gigante com anéis e luas ao redor.',
    svg: `
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400">
        <rect data-region="fundo" x="0" y="0" width="400" height="400" fill="#ffffff" stroke="none"/>
        <g pointer-events="none" opacity=".7">
          <circle cx="132" cy="26" r="4" fill="#ffe7a3"/>
          <circle cx="374" cy="254" r="4" fill="#ffd1dc"/>
          <circle cx="24" cy="214" r="4" fill="#c7f0e3"/>
          <circle cx="58" cy="374" r="4" fill="#d8ccff"/>
          <circle cx="230" cy="386" r="4" fill="#ffe7a3"/>
        </g>
        <g fill="none" stroke="#33304d" stroke-width="6.5" stroke-linecap="round" stroke-linejoin="round">
          <g data-region="estrela-1" fill="#ffffff">
            <path d="M172 26L181 46L203 48L187 62L192 84L172 72L152 84L157 62L141 48L163 46Z"/>
          </g>
          <g data-region="estrela-2" fill="#ffffff">
            <path d="M352 50L358 66L376 68L362 79L367 96L352 86L337 96L342 79L328 68L346 66Z"/>
          </g>
          <g data-region="estrela-3" fill="#ffffff">
            <path d="M42 280L49 298L68 300L54 312L58 331L42 320L26 331L30 312L16 300L35 298Z"/>
          </g>
          <g data-region="estrela-4" fill="#ffffff">
            <path d="M346 332L352 348L370 350L356 361L361 378L346 368L331 378L336 361L322 350L340 348Z"/>
          </g>
          <path data-region="lua" d="M92 34C62 48 52 84 70 108C84 128 112 134 136 126C108 118 92 98 92 72C92 56 94 44 92 34Z" fill="#ffffff"/>
          <circle data-region="lua-pequena" cx="334" cy="102" r="20" fill="#ffffff"/>
          <path data-region="cometa" d="M142 384C128 360 132 334 152 314C162 340 164 362 158 384Z" fill="#ffffff"/>
          <g transform="rotate(-14 200 222)">
            <path data-region="anel-tras" d="M22 222A178 48 0 0 1 378 222L350 222A150 34 0 0 0 50 222Z" fill="#ffffff"/>
          </g>
          <circle data-region="planeta" cx="200" cy="222" r="106" fill="#ffffff"/>
          <path data-region="continente-1" d="M132 176C154 150 190 150 208 168C222 182 220 204 204 212C186 220 162 214 148 224C130 216 122 194 132 176Z" fill="#ffffff"/>
          <path data-region="continente-2" d="M226 246C244 226 272 228 282 250C290 268 278 288 258 292C240 294 224 280 226 246Z" fill="#ffffff"/>
          <path data-region="nuvem-1" d="M150 270C164 260 186 264 194 278C180 286 160 286 150 270Z" fill="#ffffff"/>
          <path data-region="nuvem-2" d="M228 152C246 142 266 148 274 162C258 170 240 170 228 152Z" fill="#ffffff"/>
          <g transform="rotate(-14 200 222)">
            <path data-region="anel-frente" d="M22 222A178 48 0 0 0 378 222L350 222A150 34 0 0 1 50 222Z" fill="#ffffff"/>
          </g>
          <g pointer-events="none">
            <path d="M146 248c14 10 32 12 48 4M250 196c10-6 22-6 32 0" stroke-width="3.5" opacity=".35"/>
            <path d="M226 280l8 12M246 284l6 10M154 198l6 10" stroke-width="3.5" opacity=".35"/>
            <circle cx="334" cy="98" r="7" fill="none" stroke-width="3.5" opacity=".45"/>
            <path d="M108 378q24-12 48 0M274 384q20-10 40 0" stroke-width="3.5" opacity=".35"/>
            <path d="M80 168l6 10 12 2-9 8 2 12-11-6-10 6 2-12-9-8 12-2Z" fill="#fff3c4" stroke="none" opacity=".75"/>
          </g>
        </g>
      </svg>
    `,
  },
  {
    id: 'disco-voador',
    name: 'Disco voador',
    emoji: '🛸',
    category: 'espaco',
    accent: '#8fe3c8',
    description: 'Um disco voador com cúpula, janelas e um pequeno visitante.',
    svg: `
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400">
        <rect data-region="fundo" x="0" y="0" width="400" height="400" fill="#ffffff" stroke="none"/>
        <g pointer-events="none" opacity=".7">
          <circle cx="146" cy="34" r="4" fill="#ffe7a3"/>
          <circle cx="360" cy="252" r="4" fill="#ffd1dc"/>
          <circle cx="34" cy="238" r="4" fill="#c7f0e3"/>
          <circle cx="198" cy="388" r="4" fill="#d8ccff"/>
          <path d="M298 72l5 12 12 1-9 8 2 12-10-6-10 6 2-12-9-8 12-1Z" fill="#fff3c4" stroke="none"/>
        </g>
        <g fill="none" stroke="#33304d" stroke-width="6.5" stroke-linecap="round" stroke-linejoin="round">
          <circle data-region="planeta" cx="62" cy="74" r="38" fill="#ffffff"/>
          <path data-region="lua" d="M338 54C310 68 302 104 320 128C334 146 362 152 384 144C358 136 344 116 344 90C344 74 342 64 338 54Z" fill="#ffffff"/>
          <g data-region="estrela-1" fill="#ffffff">
            <path d="M52 172L61 192L83 194L67 208L72 230L52 218L32 230L37 208L21 194L43 192Z"/>
          </g>
          <g data-region="estrela-2" fill="#ffffff">
            <path d="M340 220L347 238L366 240L352 252L356 271L340 260L324 271L328 252L314 240L333 238Z"/>
          </g>
          <g data-region="estrela-3" fill="#ffffff">
            <path d="M66 338L73 356L92 358L78 370L82 389L66 378L50 389L54 370L40 358L59 356Z"/>
          </g>
          <path data-region="feixe" d="M154 226L92 372H308L246 226Z" fill="#ffffff"/>
          <ellipse data-region="base" cx="200" cy="206" rx="116" ry="30" fill="#ffffff"/>
          <ellipse data-region="corpo" cx="200" cy="186" rx="156" ry="48" fill="#ffffff"/>
          <path data-region="faixa" d="M62 190Q200 222 338 190L326 212Q200 240 74 212Z" fill="#ffffff"/>
          <ellipse data-region="janela-esq" cx="112" cy="190" rx="24" ry="18" fill="#ffffff"/>
          <ellipse data-region="janela-dir" cx="288" cy="190" rx="24" ry="18" fill="#ffffff"/>
          <path data-region="cupula" d="M130 170C130 104 168 76 200 76C232 76 270 104 270 170Z" fill="#ffffff"/>
          <path data-region="passageiro" d="M172 168C172 142 184 126 200 126C216 126 228 142 228 168Z" fill="#ffffff"/>
          <g data-region="antena" fill="#ffffff">
            <path d="M194 78L198 44H202L206 78Z"/>
            <circle cx="200" cy="38" r="12"/>
          </g>
          <g pointer-events="none">
            <path d="M154 170c8-32 24-52 46-64M246 170c-8-32-24-52-46-64" stroke-width="3.5" opacity=".4"/>
            <circle cx="184" cy="154" r="5" fill="#33304d" stroke="none"/>
            <circle cx="216" cy="154" r="5" fill="#33304d" stroke="none"/>
            <path d="M190 164q10 8 20 0" stroke-width="3.5"/>
            <path d="M118 218q82 24 164 0M110 204h180" stroke-width="3.5" opacity=".4"/>
            <circle cx="136" cy="218" r="6" fill="#ffe7a3" stroke-width="3"/>
            <circle cx="168" cy="226" r="6" fill="#ffd1dc" stroke-width="3"/>
            <circle cx="200" cy="230" r="6" fill="#c7f0e3" stroke-width="3"/>
            <circle cx="232" cy="226" r="6" fill="#d8ccff" stroke-width="3"/>
            <circle cx="264" cy="218" r="6" fill="#ffe7a3" stroke-width="3"/>
            <path d="M170 250l20 100M200 250v106M230 250l-20 100" stroke-width="3.5" opacity=".35"/>
            <path d="M280 344q22-10 44 0" stroke-width="3.5" opacity=".35"/>
          </g>
        </g>
      </svg>
    `,
  },
  {
    id: 'cometa',
    name: 'Cometa',
    emoji: '☄️',
    category: 'espaco',
    accent: '#ffc17a',
    description: 'Um cometa veloz riscando o céu com sua cauda brilhante.',
    svg: `
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400">
        <rect data-region="fundo" x="0" y="0" width="400" height="400" fill="#ffffff" stroke="none"/>
        <g pointer-events="none" opacity=".7">
          <circle cx="146" cy="30" r="4" fill="#ffe7a3"/>
          <circle cx="374" cy="200" r="4" fill="#ffd1dc"/>
          <circle cx="22" cy="252" r="4" fill="#c7f0e3"/>
          <circle cx="274" cy="382" r="4" fill="#d8ccff"/>
        </g>
        <g fill="none" stroke="#33304d" stroke-width="6.5" stroke-linecap="round" stroke-linejoin="round">
          <path data-region="nuvem-cosmica" d="M0 274C46 250 92 260 128 288C166 250 226 244 272 272C314 246 364 258 400 288V400H0Z" fill="#ffffff"/>
          <circle data-region="planeta" cx="342" cy="86" r="40" fill="#ffffff"/>
          <path data-region="lua" d="M60 48C34 60 26 92 42 114C54 132 80 138 102 130C78 122 64 104 64 82C64 68 64 58 60 48Z" fill="#ffffff"/>
          <circle data-region="lua-pequena" cx="336" cy="318" r="20" fill="#ffffff"/>
          <g data-region="estrela-1" fill="#ffffff">
            <path d="M134 96L143 116L165 118L149 132L154 154L134 142L114 154L119 132L103 118L125 116Z"/>
          </g>
          <g data-region="estrela-2" fill="#ffffff">
            <path d="M82 180L89 198L108 200L94 212L98 231L82 220L66 231L70 212L56 200L75 198Z"/>
          </g>
          <g data-region="estrela-3" fill="#ffffff">
            <path d="M352 138L359 156L378 158L364 170L368 189L352 178L336 189L340 170L326 158L345 156Z"/>
          </g>
          <g data-region="estrela-4" fill="#ffffff">
            <path d="M228 34L235 52L254 54L240 66L244 85L228 74L212 85L216 66L202 54L221 52Z"/>
          </g>
          <path data-region="cauda-1" d="M252 88C184 58 104 68 34 114C104 120 172 132 234 144Z" fill="#ffffff"/>
          <path data-region="cauda-2" d="M230 132C158 120 78 150 20 212C92 200 162 192 230 176Z" fill="#ffffff"/>
          <path data-region="cauda-3" d="M230 176C158 198 92 254 54 334C120 298 180 248 244 200Z" fill="#ffffff"/>
          <path data-region="cauda-4" d="M254 106C198 94 134 116 80 158C140 160 198 162 256 152Z" fill="#ffffff"/>
          <circle data-region="halo" cx="272" cy="136" r="58" fill="#ffffff"/>
          <circle data-region="nucleo" cx="272" cy="136" r="36" fill="#ffffff"/>
          <g pointer-events="none">
            <circle cx="260" cy="130" r="5" fill="#33304d" stroke="none"/>
            <circle cx="284" cy="130" r="5" fill="#33304d" stroke="none"/>
            <path d="M260 148q12 10 24 0" stroke-width="3.5"/>
            <circle cx="250" cy="140" r="6" fill="#ffb3c1" stroke="none" opacity=".75"/>
            <circle cx="294" cy="140" r="6" fill="#ffb3c1" stroke="none" opacity=".75"/>
            <path d="M134 100l-28 8M246 178l-32 18M216 188l-28 22M182 148l-22 4" stroke-width="3.5" opacity=".4"/>
            <path d="M196 376q26-12 52 0M66 390q22-10 44 0" stroke-width="3.5" opacity=".35"/>
            <circle cx="342" cy="80" r="8" fill="none" stroke-width="3.5" opacity=".45"/>
            <path d="M294 62l6 10 12 2-9 8 2 12-11-6-10 6 2-12-9-8 12-2Z" fill="#fff3c4" stroke="none" opacity=".75"/>
          </g>
        </g>
      </svg>
    `,
  },
  {
    id: 'satelite',
    name: 'Satélite',
    emoji: '🛰️',
    category: 'espaco',
    accent: '#9fd6e8',
    description: 'Um satélite de antena e painéis solares explorando o céu.',
    svg: `
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400">
        <rect data-region="fundo" x="0" y="0" width="400" height="400" fill="#ffffff" stroke="none"/>
        <g pointer-events="none" opacity=".7">
          <circle cx="152" cy="30" r="4" fill="#ffe7a3"/>
          <circle cx="372" cy="218" r="4" fill="#ffd1dc"/>
          <circle cx="24" cy="286" r="4" fill="#c7f0e3"/>
          <circle cx="188" cy="386" r="4" fill="#d8ccff"/>
        </g>
        <g fill="none" stroke="#33304d" stroke-width="6.5" stroke-linecap="round" stroke-linejoin="round">
          <circle data-region="planeta" cx="62" cy="66" r="36" fill="#ffffff"/>
          <path data-region="lua" d="M344 44C318 56 310 90 326 114C340 132 366 138 388 130C362 122 348 104 348 78C348 64 348 54 344 44Z" fill="#ffffff"/>
          <g data-region="estrela-1" fill="#ffffff">
            <path d="M154 96L162 114L182 116L167 129L172 149L154 137L136 149L141 129L126 116L146 114Z"/>
          </g>
          <g data-region="estrela-2" fill="#ffffff">
            <path d="M316 286L323 304L342 306L328 318L332 337L316 326L300 337L304 318L290 306L309 304Z"/>
          </g>
          <g data-region="estrela-3" fill="#ffffff">
            <path d="M62 324L69 342L88 344L74 356L78 375L62 364L46 375L50 356L36 344L55 342Z"/>
          </g>
          <g data-region="painel-esq" fill="#ffffff">
            <rect x="10" y="172" width="128" height="80" rx="12"/>
          </g>
          <g data-region="painel-dir" fill="#ffffff">
            <rect x="262" y="172" width="128" height="80" rx="12"/>
          </g>
          <g data-region="suporte" fill="#ffffff">
            <rect x="130" y="197" width="44" height="24" rx="12"/>
            <rect x="226" y="197" width="44" height="24" rx="12"/>
          </g>
          <path data-region="propulsor" d="M176 272H224L236 304H164Z" fill="#ffffff"/>
          <path data-region="mastro" d="M186 132H214V166H186Z" fill="#ffffff"/>
          <path data-region="prato" d="M132 112C132 84 162 64 200 64C238 64 268 84 268 112Q200 136 132 112Z" fill="#ffffff"/>
          <g data-region="antena" fill="#ffffff">
            <rect x="246" y="142" width="12" height="42" rx="6" transform="rotate(28 246 142)"/>
            <circle cx="278" cy="140" r="13"/>
          </g>
          <rect data-region="corpo" x="160" y="164" width="80" height="114" rx="20" fill="#ffffff"/>
          <circle data-region="sensor" cx="200" cy="220" r="26" fill="#ffffff"/>
          <g pointer-events="none">
            <path d="M40 176v72M76 176v72M112 176v72M22 198h104M22 224h104M290 176v72M326 176v72M362 176v72M272 198h108M272 224h108" stroke-width="3" opacity=".4"/>
            <path d="M194 80q6-8 12 0M160 108q40 18 80 0M176 166v110M224 166v110" stroke-width="3.5" opacity=".4"/>
            <circle cx="200" cy="220" r="14" fill="none" stroke-width="3.5" opacity=".45"/>
            <circle cx="200" cy="220" r="5" fill="#33304d" stroke="none" opacity=".5"/>
            <path d="M174 298h52M186 282h28M200 132V84" stroke-width="3.5" opacity=".4"/>
            <circle cx="284" cy="58" r="22" fill="none" stroke-width="3.5" opacity=".35"/>
            <circle cx="284" cy="58" r="34" fill="none" stroke-width="3.5" opacity=".25"/>
            <circle cx="62" cy="62" r="8" fill="none" stroke-width="3.5" opacity=".45"/>
            <path d="M150 386q24-10 48 0M238 388q20-8 40 0" stroke-width="3.5" opacity=".35"/>
          </g>
        </g>
      </svg>
    `,
  },
  {
    id: 'alienigena',
    name: 'Alienígena',
    emoji: '👽',
    category: 'espaco',
    accent: '#9be7a8',
    description: 'Um alienígena simpático de antenas e olhos grandes.',
    svg: `
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400">
        <rect data-region="fundo" x="0" y="0" width="400" height="400" fill="#ffffff" stroke="none"/>
        <g pointer-events="none" opacity=".7">
          <circle cx="176" cy="32" r="4" fill="#ffe7a3"/>
          <circle cx="356" cy="172" r="4" fill="#ffd1dc"/>
          <circle cx="24" cy="176" r="4" fill="#c7f0e3"/>
          <circle cx="42" cy="382" r="4" fill="#d8ccff"/>
          <path d="M128 46l5 12 12 1-9 8 2 12-10-6-10 6 2-12-9-8 12-1Z" fill="#fff3c4" stroke="none"/>
        </g>
        <g fill="none" stroke="#33304d" stroke-width="6.5" stroke-linecap="round" stroke-linejoin="round">
          <circle data-region="planeta" cx="62" cy="70" r="38" fill="#ffffff"/>
          <g data-region="estrela-1" fill="#ffffff">
            <path d="M318 48L327 68L349 70L333 84L338 106L318 94L298 106L303 84L287 70L309 68Z"/>
          </g>
          <g data-region="estrela-2" fill="#ffffff">
            <path d="M346 206L353 224L372 226L358 238L362 257L346 246L330 257L334 238L320 226L339 224Z"/>
          </g>
          <g data-region="estrela-3" fill="#ffffff">
            <path d="M50 282L57 300L76 302L62 314L66 333L50 322L34 333L38 314L24 302L43 300Z"/>
          </g>
          <g data-region="nave" fill="#ffffff">
            <ellipse cx="286" cy="352" rx="86" ry="24"/>
            <path d="M248 332C248 306 264 292 286 292C308 292 324 306 324 332Z"/>
          </g>
          <g data-region="bracos" fill="#ffffff">
            <path d="M170 226C138 236 116 266 112 306L140 314C144 282 156 260 180 248Z"/>
            <path d="M230 226C262 236 284 266 288 306L260 314C256 282 244 260 220 248Z"/>
          </g>
          <g data-region="pes" fill="#ffffff">
            <path d="M158 332H196V362Q196 376 182 376H138Q124 376 130 360Z"/>
            <path d="M242 332H204V362Q204 376 218 376H262Q276 376 270 360Z"/>
          </g>
          <path data-region="corpo" d="M164 226C150 264 154 312 174 338C188 354 212 354 226 338C246 312 250 264 236 226Z" fill="#ffffff"/>
          <ellipse data-region="barriga" cx="200" cy="294" rx="40" ry="46" fill="#ffffff"/>
          <path data-region="antena-esq" d="M166 106C152 84 146 66 144 46C144 32 126 32 126 46C130 74 142 96 156 114Z" fill="#ffffff"/>
          <path data-region="antena-dir" d="M234 106C248 84 254 66 256 46C256 32 274 32 274 46C270 74 258 96 244 114Z" fill="#ffffff"/>
          <ellipse data-region="cabeca" cx="200" cy="170" rx="88" ry="74" fill="#ffffff"/>
          <ellipse data-region="olho-esq" cx="162" cy="164" rx="25" ry="30" fill="#ffffff" transform="rotate(-12 162 164)"/>
          <ellipse data-region="olho-dir" cx="238" cy="164" rx="25" ry="30" fill="#ffffff" transform="rotate(12 238 164)"/>
          <g pointer-events="none">
            <circle cx="134" cy="40" r="5" fill="#33304d" stroke="none" opacity=".45"/>
            <circle cx="266" cy="40" r="5" fill="#33304d" stroke="none" opacity=".45"/>
            <ellipse cx="166" cy="170" rx="9" ry="12" fill="#33304d" stroke="none"/>
            <ellipse cx="234" cy="170" rx="9" ry="12" fill="#33304d" stroke="none"/>
            <circle cx="163" cy="166" r="3" fill="#ffffff" stroke="none"/>
            <circle cx="231" cy="166" r="3" fill="#ffffff" stroke="none"/>
            <path d="M184 212q16 12 32 0" stroke-width="4"/>
            <circle cx="142" cy="202" r="7" fill="#ffb3c1" stroke="none" opacity=".75"/>
            <circle cx="258" cy="202" r="7" fill="#ffb3c1" stroke="none" opacity=".75"/>
            <path d="M164 272l10 14 20-8 20 8 10-14M178 344q22-10 44 0" stroke-width="3.5" opacity=".4"/>
            <path d="M62 66l8 10M56 86h18M334 292v40M320 310h28M274 342h24M258 354h36" stroke-width="3.5" opacity=".45"/>
            <circle cx="62" cy="66" r="8" fill="none" stroke-width="3.5" opacity=".45"/>
            <path d="M354 342q20-10 40 0" stroke-width="3.5" opacity=".35"/>
          </g>
        </g>
      </svg>
    `,
  },
  {
    id: 'robo-espacial',
    name: 'Robô espacial',
    emoji: '🤖',
    category: 'espaco',
    accent: '#b8c7d9',
    description: 'Um robô espacial de antena e peito iluminado.',
    svg: `
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400">
        <rect data-region="fundo" x="0" y="0" width="400" height="400" fill="#ffffff" stroke="none"/>
        <g pointer-events="none" opacity=".7">
          <circle cx="148" cy="32" r="4" fill="#ffe7a3"/>
          <circle cx="372" cy="246" r="4" fill="#ffd1dc"/>
          <circle cx="28" cy="248" r="4" fill="#c7f0e3"/>
          <circle cx="186" cy="386" r="4" fill="#d8ccff"/>
        </g>
        <g fill="none" stroke="#33304d" stroke-width="6.5" stroke-linecap="round" stroke-linejoin="round">
          <path data-region="lua" d="M80 38C52 50 42 82 58 106C72 126 98 132 122 124C96 116 80 98 80 74C80 60 82 48 80 38Z" fill="#ffffff"/>
          <circle data-region="planeta" cx="340" cy="326" r="44" fill="#ffffff"/>
          <g data-region="estrela-1" fill="#ffffff">
            <path d="M150 66L159 86L181 88L165 102L170 124L150 112L130 124L135 102L119 88L141 86Z"/>
          </g>
          <g data-region="estrela-2" fill="#ffffff">
            <path d="M340 128L347 146L366 148L352 160L356 179L340 168L324 179L328 160L314 148L333 146Z"/>
          </g>
          <g data-region="estrela-3" fill="#ffffff">
            <path d="M56 308L63 326L82 328L68 340L72 359L56 348L40 359L44 340L30 328L49 326Z"/>
          </g>
          <g data-region="antena" fill="#ffffff">
            <circle cx="200" cy="78" r="20"/>
            <path d="M190 70L196 88H204L210 70Z"/>
          </g>
          <g data-region="braco-esq" fill="#ffffff">
            <path d="M144 212C112 214 88 238 82 274L110 282C116 254 130 238 146 234Z"/>
          </g>
          <g data-region="braco-dir" fill="#ffffff">
            <path d="M256 212C288 214 312 238 318 274L290 282C284 254 270 238 254 234Z"/>
          </g>
          <g data-region="pernas" fill="#ffffff">
            <path d="M154 304L150 348H182L190 304Z"/>
            <path d="M246 304L250 348H218L210 304Z"/>
          </g>
          <g data-region="pes" fill="#ffffff">
            <path d="M136 342H188V366Q188 380 174 380H126Q112 380 118 364Z"/>
            <path d="M264 342H212V366Q212 380 226 380H274Q288 380 282 364Z"/>
          </g>
          <path data-region="torso" d="M144 196H256L264 308H136Z" fill="#ffffff"/>
          <circle data-region="peito" cx="200" cy="252" r="32" fill="#ffffff"/>
          <rect data-region="cabeca" x="138" y="106" width="124" height="90" rx="26" fill="#ffffff"/>
          <rect data-region="visor" x="156" y="124" width="88" height="48" rx="16" fill="#ffffff"/>
          <g pointer-events="none">
            <circle cx="184" cy="148" r="6" fill="#33304d" stroke="none"/>
            <circle cx="216" cy="148" r="6" fill="#33304d" stroke="none"/>
            <path d="M188 160q12 8 24 0" stroke-width="3.5"/>
            <circle cx="154" cy="258" r="8" fill="#ffe7a3" stroke-width="3.5"/>
            <circle cx="246" cy="258" r="8" fill="#ffb3c1" stroke-width="3.5"/>
            <path d="M176 246l14-14 10 18 12-12 12 14M158 222h84M162 288h76M200 284v12" stroke-width="3.5" opacity=".4"/>
            <path d="M200 280l8 16h-16ZM94 274l-6-12M306 274l6-12M140 370h30M230 370h30M344 322h22M334 334h24" stroke-width="3.5" opacity=".4"/>
            <circle cx="200" cy="78" r="8" fill="#ffb3c1" stroke="none" opacity=".7"/>
            <path d="M288 384q22-10 44 0M58 384q22-10 44 0" stroke-width="3.5" opacity=".35"/>
          </g>
        </g>
      </svg>
    `,
  },
  {
    id: 'constelacao',
    name: 'Constelação',
    emoji: '🌟',
    category: 'espaco',
    accent: '#c5b3ff',
    description: 'Uma constelação de estrelas ligadas por um traço mágico.',
    svg: `
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400">
        <rect data-region="fundo" x="0" y="0" width="400" height="400" fill="#ffffff" stroke="none"/>
        <g pointer-events="none" opacity=".7">
          <circle cx="118" cy="28" r="4" fill="#ffe7a3"/>
          <circle cx="384" cy="200" r="4" fill="#ffd1dc"/>
          <circle cx="22" cy="150" r="4" fill="#c7f0e3"/>
          <circle cx="250" cy="370" r="4" fill="#d8ccff"/>
          <path d="M32 44l5 12 12 1-9 8 2 12-10-6-10 6 2-12-9-8 12-1Z" fill="#fff3c4" stroke="none"/>
          <path d="M366 132l5 12 12 1-9 8 2 12-10-6-10 6 2-12-9-8 12-1Z" fill="#fff3c4" stroke="none"/>
        </g>
        <g fill="none" stroke="#33304d" stroke-width="6.5" stroke-linecap="round" stroke-linejoin="round">
          <path data-region="nuvem-cosmica" d="M0 312C46 282 102 286 144 318C190 284 256 278 306 306C342 282 382 290 400 318V400H0Z" fill="#ffffff"/>
          <path data-region="lua" d="M96 292C64 308 54 344 74 370C90 390 120 394 144 384C114 376 98 354 98 326C98 310 100 302 96 292Z" fill="#ffffff"/>
          <circle data-region="planeta" cx="322" cy="328" r="46" fill="#ffffff"/>
          <path data-region="cometa" d="M182 276C166 292 152 312 146 338C172 332 196 316 212 292C202 288 192 282 182 276Z" fill="#ffffff"/>
          <g pointer-events="none" stroke-width="3" opacity=".4">
            <path d="M86 86L158 58L228 82L296 62L332 128L270 158L202 152L132 162L76 214M228 82L202 152M296 62L270 158L296 254M202 152L296 254M132 162L174 260M296 254L340 286"/>
          </g>
          <g data-region="estrela-1" fill="#ffffff">
            <path d="M86 54L99 82L129 84L106 102L112 131L86 115L60 131L66 102L43 84L73 82Z"/>
          </g>
          <g data-region="estrela-2" fill="#ffffff">
            <path d="M158 30L170 56L198 58L176 74L182 101L158 86L134 101L140 74L118 58L146 56Z"/>
          </g>
          <g data-region="estrela-3" fill="#ffffff">
            <path d="M228 50L241 78L271 80L248 98L254 127L228 111L202 127L208 98L185 80L215 78Z"/>
          </g>
          <g data-region="estrela-4" fill="#ffffff">
            <path d="M296 34L308 60L336 62L314 78L320 105L296 90L272 105L278 78L256 62L284 60Z"/>
          </g>
          <g data-region="estrela-5" fill="#ffffff">
            <path d="M334 98L347 126L377 128L354 146L360 175L334 159L308 175L314 146L291 128L321 126Z"/>
          </g>
          <g data-region="estrela-6" fill="#ffffff">
            <path d="M270 128L283 156L313 158L290 176L296 205L270 189L244 205L250 176L227 158L257 156Z"/>
          </g>
          <g data-region="estrela-7" fill="#ffffff">
            <path d="M202 120L215 148L245 150L222 168L228 197L202 181L176 197L182 168L159 150L189 148Z"/>
          </g>
          <g data-region="estrela-8" fill="#ffffff">
            <path d="M132 130L145 158L175 160L152 178L158 207L132 191L106 207L112 178L89 160L119 158Z"/>
          </g>
          <g data-region="estrela-9" fill="#ffffff">
            <path d="M76 184L88 210L116 212L94 228L100 255L76 240L52 255L58 228L36 212L64 210Z"/>
          </g>
          <g data-region="estrela-10" fill="#ffffff">
            <path d="M296 224L309 252L339 254L316 272L322 301L296 285L270 301L276 272L253 254L283 252Z"/>
          </g>
          <g pointer-events="none">
            <circle cx="322" cy="322" r="10" fill="none" stroke-width="3.5" opacity=".45"/>
            <circle cx="340" cy="334" r="6" fill="none" stroke-width="3.5" opacity=".45"/>
            <path d="M106 312c8-12 24-12 32 0M88 352c14-10 30-10 44 0" stroke-width="3.5" opacity=".4"/>
            <path d="M186 324l8 16M206 316l6 14M174 342l10 12M302 286l6 10M338 272l6 10" stroke-width="3.5" opacity=".4"/>
            <path d="M32 384q22-10 44 0M226 388q22-10 44 0" stroke-width="3.5" opacity=".35"/>
          </g>
        </g>
      </svg>
    `,
  },
];
