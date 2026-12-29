import { ColoringPageSeed } from '../coloring-page.model';

/** Hand-authored artwork for the "Castelo" group. */
export const CASTELO: readonly ColoringPageSeed[] = [
  {
    id: 'castelo',
    name: 'Castelo',
    emoji: '🏰',
    category: 'castelo',
    accent: '#b79cff',
    description: 'Um castelo de torres altas e bandeira no topo.',
    svg: `
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400">
        <rect data-region="fundo" x="0" y="0" width="400" height="400" fill="#ffffff" stroke="none"/>
        <g pointer-events="none" opacity=".7">
          <circle cx="342" cy="52" r="5" fill="#ffe7a3"/>
          <circle cx="34" cy="128" r="4" fill="#ffd1dc"/>
          <circle cx="370" cy="164" r="4" fill="#c7f0e3"/>
          <path d="M22 386h52M326 386h44" fill="none" stroke="#c7f0e3" stroke-width="7" stroke-linecap="round"/>
        </g>
        <g fill="none" stroke="#33304d" stroke-width="6.5" stroke-linecap="round" stroke-linejoin="round">
          <circle data-region="sol" cx="58" cy="60" r="34" fill="#ffffff"/>
          <path data-region="colina" d="M0 330Q100 300 200 314T400 330V400H0Z" fill="#ffffff"/>
          <path data-region="bandeira" d="M210 12C228 6 240 18 258 12L258 40C240 46 228 34 210 42Z" fill="#ffffff"/>
          <path data-region="telhado-central" d="M130 122L200 40L270 122Z" fill="#ffffff"/>
          <path data-region="telhado-esq" d="M44 174L92 90L140 174Z" fill="#ffffff"/>
          <path data-region="telhado-dir" d="M260 174L308 90L356 174Z" fill="#ffffff"/>
          <path data-region="torre-central" d="M148 120H252V322H148Z" fill="#ffffff"/>
          <path data-region="torre-esq" d="M58 170H130V322H58Z" fill="#ffffff"/>
          <path data-region="torre-dir" d="M270 170H342V322H270Z" fill="#ffffff"/>
          <path data-region="muralha" d="M124 228H276V322H124Z" fill="#ffffff"/>
          <path data-region="janela-central" d="M180 150C180 138 188 130 200 130C212 130 220 138 220 150V196H180Z" fill="#ffffff"/>
          <path data-region="janela-esq" d="M76 206C76 195 84 188 94 188C104 188 112 195 112 206V246H76Z" fill="#ffffff"/>
          <path data-region="janela-dir" d="M288 206C288 195 296 188 306 188C316 188 324 195 324 206V246H288Z" fill="#ffffff"/>
          <path data-region="portao" d="M166 322V278C166 258 180 244 200 244C220 244 234 258 234 278V322Z" fill="#ffffff"/>
          <g pointer-events="none">
            <path d="M200 46V10M200 12l8-6" stroke-width="4"/>
            <path d="M76 132l-6 8M108 124l-6 8M150 100l-7 9M248 100l6 9M292 124l6 8M324 132l6 8" stroke-width="3.5" opacity=".45"/>
            <path d="M66 212l12-8M70 280h52M278 280h52M148 148v-22M252 148v-22" stroke-width="3.5" opacity=".35"/>
            <path d="M200 104v48M182 128h36" stroke-width="3" opacity=".35"/>
            <path d="M166 284h68M186 322v-58M214 322v-58M200 250v72" stroke-width="3.5" opacity=".4"/>
            <path d="M142 250h-8M142 268h-8M266 250h8M266 268h8M142 286h-8M266 286h8" stroke-width="3.5" opacity=".35"/>
            <path d="M40 186h14M30 200h10M346 186h14M360 200h10" stroke-width="3.5" opacity=".35"/>
            <path d="M92 106c8-10 22-8 26 2 10-4 20 2 20 10M264 106c-8-10-22-8-26 2-10-4-20 2-20 10" stroke-width="3.5" opacity=".4"/>
            <path d="M58 40v8M54 44h8M350 54v8M346 58h8M178 70l4 6M240 74l-4 6" stroke-width="3.5" opacity=".45"/>
          </g>
        </g>
      </svg>
    `,
  },
  {
    id: 'poco-dos-desejos',
    name: 'Poço dos desejos',
    emoji: '⛲',
    category: 'castelo',
    accent: '#7fc8ff',
    description: 'Um poço mágico com balde, flores e moeda da sorte.',
    svg: `
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400">
        <rect data-region="fundo" x="0" y="0" width="400" height="400" fill="#ffffff" stroke="none"/>
        <g pointer-events="none" opacity=".7">
          <circle cx="188" cy="30" r="4" fill="#ffe7a3"/>
          <circle cx="24" cy="216" r="4" fill="#ffd1dc"/>
          <circle cx="382" cy="212" r="4" fill="#c7f0e3"/>
          <circle cx="292" cy="18" r="4" fill="#d8ccff"/>
          <path d="M22 390h46M330 390h44" fill="none" stroke="#c7f0e3" stroke-width="6" stroke-linecap="round"/>
        </g>
        <g fill="none" stroke="#33304d" stroke-width="6.5" stroke-linecap="round" stroke-linejoin="round">
          <path data-region="lua" d="M72 22C44 36 34 72 54 94C72 114 104 110 120 90C94 96 72 78 70 54C69 42 70 32 72 22Z" fill="#ffffff"/>
          <path data-region="nuvem" d="M146 64C138 46 156 32 176 38C184 16 222 12 236 36C256 30 276 44 274 60C282 66 278 78 266 78H158C148 78 142 72 146 64Z" fill="#ffffff"/>
          <circle data-region="sol" cx="334" cy="54" r="31" fill="#ffffff"/>
          <path data-region="estrela" d="M64 112L72 132L94 134L77 148L82 170L64 158L46 170L51 148L34 134L56 132Z" fill="#ffffff"/>
          <g data-region="borboleta" fill="#ffffff">
            <path d="M334 142C318 120 296 118 298 136C300 150 318 152 332 148Z"/>
            <path d="M338 142C354 120 376 118 374 136C372 150 354 152 340 148Z"/>
            <path d="M332 148C316 158 306 170 316 178C328 186 338 174 336 156Z"/>
            <path d="M340 148C356 158 366 170 356 178C344 186 334 174 336 156Z"/>
          </g>
          <path data-region="grama" d="M0 328Q100 300 200 314T400 328V400H0Z" fill="#ffffff"/>
          <path data-region="base-pedra" d="M112 258Q200 244 288 258L288 318Q200 342 112 318Z" fill="#ffffff"/>
          <path data-region="madeira-esq" d="M112 166H154V328H112Z" fill="#ffffff"/>
          <path data-region="madeira-dir" d="M246 166H288V328H246Z" fill="#ffffff"/>
          <path data-region="telhado" d="M102 166L200 84L298 166Q200 184 102 166Z" fill="#ffffff"/>
          <path data-region="balde" d="M166 212H234L224 282Q200 296 176 282Z" fill="#ffffff"/>
          <g data-region="flor-esq" fill="#ffffff">
            <ellipse cx="48" cy="322" rx="11" ry="16"/>
            <ellipse cx="48" cy="322" rx="11" ry="16" transform="rotate(72 48 338)"/>
            <ellipse cx="48" cy="322" rx="11" ry="16" transform="rotate(144 48 338)"/>
            <ellipse cx="48" cy="322" rx="11" ry="16" transform="rotate(216 48 338)"/>
            <ellipse cx="48" cy="322" rx="11" ry="16" transform="rotate(288 48 338)"/>
          </g>
          <g data-region="flor-dir" fill="#ffffff">
            <ellipse cx="352" cy="322" rx="11" ry="16"/>
            <ellipse cx="352" cy="322" rx="11" ry="16" transform="rotate(72 352 338)"/>
            <ellipse cx="352" cy="322" rx="11" ry="16" transform="rotate(144 352 338)"/>
            <ellipse cx="352" cy="322" rx="11" ry="16" transform="rotate(216 352 338)"/>
            <ellipse cx="352" cy="322" rx="11" ry="16" transform="rotate(288 352 338)"/>
          </g>
          <circle data-region="moeda" cx="106" cy="358" r="21" fill="#ffffff"/>
          <g pointer-events="none">
            <path d="M200 176V188M166 212C170 180 230 180 234 212" stroke-width="4"/>
            <path d="M130 162Q200 176 270 162M160 140L182 154M240 140L218 154" stroke-width="3.5" opacity=".35"/>
            <path d="M182 108L200 126M218 108L200 126" stroke-width="3" opacity=".3"/>
            <path d="M128 190V226M128 250V280M272 190V226M272 250V280" stroke-width="3.5" opacity=".35"/>
            <path d="M132 274Q162 266 192 270M208 268Q242 266 270 276M132 298Q172 308 212 302M216 301Q244 302 270 293M162 262V280M236 260V282M150 302V314M246 302V316" stroke-width="3.5" opacity=".35"/>
            <path d="M171 236H229M174 260H226M186 218L182 268M214 218L218 268" stroke-width="3.5" opacity=".35"/>
            <circle cx="48" cy="338" r="10" fill="#ffe7a3" stroke-width="3"/>
            <circle cx="352" cy="338" r="10" fill="#ffe7a3" stroke-width="3"/>
            <path d="M48 370V390M352 370V390" stroke-width="4"/>
            <path d="M336 140V174M332 142C328 134 322 130 316 130M340 142C344 134 350 130 356 130" stroke-width="4"/>
            <path d="M106 350L111 360L122 361L114 368L116 379L106 373L96 379L98 368L90 361L101 360Z" fill="#ffe7a3" stroke="none" opacity="<|DELIM_gK9x|>"/>
            <circle cx="106" cy="358" r="14" stroke-width="3" opacity=".35"/>
            <circle cx="314" cy="44" r="6" fill="#ffe7a3" stroke="none"/>
            <circle cx="298" cy="30" r="4" fill="#ffe7a3" stroke="none"/>
            <path d="M71 50C62 58 60 72 67 84M178 46Q186 38 194 44M202 44Q214 36 228 46M236 60Q244 64 252 58" stroke-width="3.5" opacity=".35"/>
            <circle cx="309" cy="140" r="5" fill="#ffd1dc" stroke="none"/>
            <circle cx="363" cy="140" r="5" fill="#ffd1dc" stroke="none"/>
            <path d="M24 382Q32 372 40 382M366 382Q374 372 382 382M196 388Q204 378 212 388" stroke-width="3.5" opacity=".35"/>
            <path d="M288 96L291 104L299 107L291 110L288 118L285 110L277 107L285 104Z" fill="#ffe7a3" stroke="none" opacity=".8"/>
            <circle cx="190" cy="196" r="4" fill="none" stroke-width="3" opacity=".45"/>
            <path d="M24 132l6 8M18 148l6 6M376 106l6 8M382 124l6 6" stroke-width="3.5" opacity=".45"/>
          </g>
        </g>
      </svg>
    `,
  },
  {
    id: 'cavaleiro',
    name: 'Cavaleiro',
    emoji: '🛡️',
    category: 'castelo',
    accent: '#7fb4ff',
    description: 'Um cavaleiro gentil com elmo, escudo e espada.',
    svg: `
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400">
        <rect data-region="fundo" x="0" y="0" width="400" height="400" fill="#ffffff" stroke="none"/>
        <g pointer-events="none" opacity=".7">
          <circle cx="42" cy="56" r="5" fill="#ffe7a3"/>
          <circle cx="358" cy="42" r="4" fill="#ffd1dc"/>
          <circle cx="372" cy="300" r="4" fill="#c7f0e3"/>
          <circle cx="26" cy="316" r="4" fill="#d8ccff"/>
          <path d="M30 388h50M322 388h46" fill="none" stroke="#b8d4ff" stroke-width="6" stroke-linecap="round"/>
        </g>
        <g fill="none" stroke="#33304d" stroke-width="6.5" stroke-linecap="round" stroke-linejoin="round">
          <path data-region="capa" d="M140 148C96 188 76 270 86 356C130 344 156 320 168 286L232 286C244 320 270 344 314 356C324 270 304 188 260 148Z" fill="#ffffff"/>
          <path data-region="perna-esq" d="M150 276L144 340H190L194 282Z" fill="#ffffff"/>
          <path data-region="perna-dir" d="M206 282L210 340H256L250 276Z" fill="#ffffff"/>
          <path data-region="bota-esq" d="M138 330H192V366Q192 380 178 380H126Q112 380 116 364Z" fill="#ffffff"/>
          <path data-region="bota-dir" d="M208 330H262L284 364Q288 380 274 380H222Q208 380 208 366Z" fill="#ffffff"/>
          <path data-region="peitoral" d="M142 160L258 160L270 272Q200 290 130 272Z" fill="#ffffff"/>
          <path data-region="braco-esq" d="M108 186L80 256Q74 272 88 280L112 288Q128 292 136 276L148 210Z" fill="#ffffff"/>
          <path data-region="braco-dir" d="M262 184L294 240Q306 258 292 270L274 282Q262 290 252 276L236 226Z" fill="#ffffff"/>
          <ellipse data-region="ombro-esq" cx="132" cy="166" rx="32" ry="24" fill="#ffffff"/>
          <ellipse data-region="ombro-dir" cx="268" cy="166" rx="32" ry="24" fill="#ffffff"/>
          <path data-region="capacete" d="M148 132C144 82 170 52 206 52C242 52 262 84 258 132L252 152H154Z" fill="#ffffff"/>
          <path data-region="penacho" d="M192 54C190 24 222 8 256 20C234 28 224 42 228 60C216 52 204 50 192 54Z" fill="#ffffff"/>
          <path data-region="escudo" d="M70 222H166V286C166 322 134 348 118 356C102 348 70 322 70 286Z" fill="#ffffff"/>
          <g data-region="espada" fill="#ffffff">
            <path d="M296 272L318 264L360 112Z"/>
            <path d="M279 245L343 269L339 281L275 257Z"/>
            <path d="M296 266L312 274L298 302L282 294Z"/>
          </g>
          <g pointer-events="none">
            <path d="M178 104H230V122H178Z" fill="#33304d" stroke="none" opacity=".8"/>
            <circle cx="192" cy="113" r="5" fill="#ffffff" stroke="none"/>
            <circle cx="216" cy="113" r="5" fill="#ffffff" stroke="none"/>
            <path d="M206 54C186 66 174 86 170 104M228 64C240 78 246 94 248 108" stroke-width="3.5" opacity=".4"/>
            <path d="M206 76l6 8M224 28c8 4 14 10 18 18" stroke-width="3.5" opacity=".35"/>
            <path d="M118 232L138 282M118 232L98 282M118 252" stroke-width="3.5" opacity=".35"/>
            <path d="M118 250l9 18 19 3-14 13 4 19-18-10-18 10 4-19-14-13 19-3Z" fill="#ffe7a3" stroke="none" opacity=".85"/>
            <path d="M200 182v72M150 208h100M146 250q54 16 108 0" stroke-width="3.5" opacity=".35"/>
            <path d="M146 368h42M212 368h44M136 350h48M216 350h44" stroke-width="3.5" opacity=".35"/>
            <path d="M98 320c8 10 6 22 0 34M302 314c8 10 8 22 2 34M166 292c6 10 8 18 6 26M236 292c-6 10-8 18-6 26" stroke-width="3.5" opacity=".35"/>
            <circle cx="118" cy="34" r="4" fill="none" stroke-width="3" opacity=".45"/>
            <path d="M84 110l8 8M60 160l6 6M330 96l8 8M350 140l6 6M334 210l6 8" stroke-width="3.5" opacity=".45"/>
          </g>
        </g>
      </svg>
    `,
  },
  {
    id: 'dragao',
    name: 'Dragão',
    emoji: '🐉',
    category: 'castelo',
    accent: '#7fd6a4',
    description: 'Um dragãozinho simpático que solta uma chama.',
    svg: `
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400">
        <rect data-region="fundo" x="0" y="0" width="400" height="400" fill="#ffffff" stroke="none"/>
        <g pointer-events="none" opacity=".7">
          <circle cx="60" cy="48" r="5" fill="#ffe7a3"/>
          <circle cx="176" cy="34" r="4" fill="#ffd1dc"/>
          <circle cx="356" cy="252" r="4" fill="#d8ccff"/>
          <circle cx="36" cy="292" r="4" fill="#c7f0e3"/>
          <path d="M48 386h44M292 386h40" fill="none" stroke="#c7f0e3" stroke-width="6" stroke-linecap="round"/>
        </g>
        <g fill="none" stroke="#33304d" stroke-width="6.5" stroke-linecap="round" stroke-linejoin="round">
          <path data-region="colina" d="M0 332Q100 302 200 314T400 332V400H0Z" fill="#ffffff"/>
          <path data-region="cauda" d="M112 256C72 238 42 246 20 268C42 272 56 284 62 300C42 302 26 316 18 340C52 334 90 326 122 304Z" fill="#ffffff"/>
          <g data-region="espinhos" fill="#ffffff">
            <path d="M38 262L52 230L72 256Z"/>
            <path d="M70 252L90 222L106 250Z"/>
            <path d="M102 256L124 228L134 262Z"/>
          </g>
          <path data-region="asa-esq" d="M128 200C100 142 58 122 18 130C36 146 46 168 50 190C32 194 20 206 14 224C48 222 76 228 100 244Z" fill="#ffffff"/>
          <path data-region="asa-dir" d="M258 196C286 140 328 118 376 130C356 146 344 168 340 190C360 196 372 208 378 226C344 222 314 230 286 246Z" fill="#ffffff"/>
          <ellipse data-region="corpo" cx="200" cy="250" rx="90" ry="76" fill="#ffffff"/>
          <ellipse data-region="barriga" cx="204" cy="272" rx="54" ry="46" fill="#ffffff"/>
          <path data-region="perna-esq" d="M134 304C128 332 132 356 148 360H178C192 360 196 348 190 334L180 302Z" fill="#ffffff"/>
          <path data-region="perna-dir" d="M228 302L218 334C212 348 216 360 230 360H260C276 356 280 332 274 304Z" fill="#ffffff"/>
          <path data-region="chifre-esq" d="M236 108C226 78 234 54 250 38C258 60 266 80 268 104Z" fill="#ffffff"/>
          <path data-region="chifre-dir" d="M286 100C292 72 310 52 336 42C326 62 316 82 310 104Z" fill="#ffffff"/>
          <ellipse data-region="cabeca" cx="272" cy="154" rx="66" ry="58" fill="#ffffff"/>
          <ellipse data-region="focinho" cx="326" cy="172" rx="38" ry="28" fill="#ffffff"/>
          <path data-region="chama" d="M354 162C374 144 380 122 388 100C392 128 386 152 368 170C378 178 382 190 376 206C366 196 354 186 344 184Z" fill="#ffffff"/>
          <g pointer-events="none">
            <circle cx="254" cy="140" r="12" fill="#ffffff"/>
            <circle cx="257" cy="142" r="5.5" fill="#33304d" stroke="none"/>
            <circle cx="255" cy="140" r="2.2" fill="#ffffff" stroke="none"/>
            <circle cx="286" cy="140" r="12" fill="#ffffff"/>
            <circle cx="289" cy="142" r="5.5" fill="#33304d" stroke="none"/>
            <circle cx="287" cy="140" r="2.2" fill="#ffffff" stroke="none"/>
            <path d="M344 182q10 8 20 0" stroke-width="4"/>
            <ellipse cx="338" cy="162" rx="4" ry="5" fill="#33304d" stroke="none"/>
            <ellipse cx="354" cy="164" rx="4" ry="5" fill="#33304d" stroke="none" opacity=".8"/>
            <circle cx="232" cy="170" r="9" fill="#ffb3c1" stroke="none" opacity=".75"/>
            <path d="M100 176c18-8 38-12 56-10M28 150c16 2 32 10 44 22M268 190c18-6 38-10 58-8M340 148c12 2 24 8 34 16" stroke-width="3.5" opacity=".35"/>
            <path d="M172 230q30 12 62 0M162 252q42 14 84 0M180 296q24 8 46 0" stroke-width="3.5" opacity=".4"/>
            <path d="M140 332h24M234 336h24" stroke-width="3.5" opacity=".3"/>
            <path d="M252 74l8 10M300 68l6 10M224 96l6 8M196 132l6 8M156 108l5 8" stroke-width="3.5" opacity=".4"/>
            <path d="M370 128l8 4M378 148l8 2M70 356l8-8M86 360l6-8" stroke-width="3.5" opacity=".35"/>
          </g>
        </g>
      </svg>
    `,
  },
  {
    id: 'fada',
    name: 'Fada',
    emoji: '🧚',
    category: 'castelo',
    accent: '#ffc861',
    description: 'Uma fada de asas grandes e estrela na varinha.',
    svg: `
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400">
        <rect data-region="fundo" x="0" y="0" width="400" height="400" fill="#ffffff" stroke="none"/>
        <g pointer-events="none" opacity=".7">
          <circle cx="44" cy="52" r="5" fill="#ffe7a3"/>
          <circle cx="358" cy="60" r="4" fill="#d8ccff"/>
          <circle cx="372" cy="316" r="4" fill="#ffd1dc"/>
          <circle cx="196" cy="22" r="4" fill="#c7f0e3"/>
          <path d="M200 388h44M24 396h28" fill="none" stroke="#f6c6e2" stroke-width="6" stroke-linecap="round"/>
        </g>
        <g fill="none" stroke="#33304d" stroke-width="6.5" stroke-linecap="round" stroke-linejoin="round">
          <path data-region="nuvem" d="M16 370C8 350 26 334 48 340C56 316 92 312 106 338C126 332 140 346 138 364C146 372 142 386 130 386H26C16 386 12 378 16 370Z" fill="#ffffff"/>
          <path data-region="asa-esq" d="M154 198C118 142 62 126 22 142C44 162 56 188 56 214C34 222 20 242 14 268C50 274 84 276 112 262C128 246 144 222 154 198Z" fill="#ffffff"/>
          <path data-region="asa-dir" d="M246 198C282 142 338 126 378 142C356 162 344 188 344 214C366 222 380 242 386 268C350 274 316 276 288 262C272 246 256 222 246 198Z" fill="#ffffff"/>
          <path data-region="cabelo" d="M136 116C126 62 162 38 200 38C238 38 274 62 264 116C274 150 270 186 252 210C244 194 238 176 238 160L162 160C162 176 156 194 148 210C130 186 126 150 136 116Z" fill="#ffffff"/>
          <path data-region="perna-esq" d="M166 304L164 346Q164 358 178 358H190Q202 358 202 346L204 304Z" fill="#ffffff"/>
          <path data-region="perna-dir" d="M228 304L226 346Q226 358 238 358H250Q264 358 264 346L266 304Z" fill="#ffffff"/>
          <ellipse data-region="sapato-esq" cx="182" cy="372" rx="26" ry="14" fill="#ffffff"/>
          <ellipse data-region="sapato-dir" cx="250" cy="372" rx="26" ry="14" fill="#ffffff"/>
          <path data-region="vestido" d="M164 164L150 226L120 300Q200 330 280 300L250 226L236 164Q200 182 164 164Z" fill="#ffffff"/>
          <path data-region="cinto" d="M148 224Q200 240 252 224L254 240Q200 256 146 240Z" fill="#ffffff"/>
          <ellipse data-region="manga-esq" cx="154" cy="180" rx="26" ry="20" fill="#ffffff"/>
          <ellipse data-region="manga-dir" cx="246" cy="180" rx="26" ry="20" fill="#ffffff"/>
          <ellipse data-region="rosto" cx="200" cy="120" rx="46" ry="48" fill="#ffffff"/>
          <path data-region="estrela" d="M326 130L333 149L353 151L337 164L342 184L326 173L310 184L315 164L299 151L319 149Z" fill="#ffffff"/>
          <g pointer-events="none">
            <path d="M270 190L318 165" stroke-width="5"/>
            <ellipse cx="184" cy="124" rx="10" ry="12" fill="#ffffff"/>
            <circle cx="186" cy="126" r="5" fill="#33304d" stroke="none"/>
            <circle cx="184" cy="124" r="2" fill="#ffffff" stroke="none"/>
            <ellipse cx="216" cy="124" rx="10" ry="12" fill="#ffffff"/>
            <circle cx="218" cy="126" r="5" fill="#33304d" stroke="none"/>
            <circle cx="216" cy="124" r="2" fill="#ffffff" stroke="none"/>
            <path d="M192 144q8 8 16 0" stroke-width="4"/>
            <circle cx="168" cy="140" r="8" fill="#ffb3c1" stroke="none" opacity=".75"/>
            <circle cx="232" cy="140" r="8" fill="#ffb3c1" stroke="none" opacity=".75"/>
            <path d="M152 70c8-12 22-18 36-18M212 52c10 2 20 8 28 18" stroke-width="3.5" opacity=".4"/>
            <path d="M100 174c10 10 24 16 40 18M40 188c10 8 20 14 30 16M300 174c-10 10-24 16-40 18M360 188c-10 8-20 14-30 16" stroke-width="3.5" opacity=".35"/>
            <circle cx="92" cy="178" r="10" fill="none" stroke-width="3" opacity=".45"/>
            <circle cx="308" cy="178" r="10" fill="none" stroke-width="3" opacity=".45"/>
            <path d="M170 264l8 12 14 2-10 10 2 14-14-7-13 7 2-14-10-10 14-2Z" stroke-width="3.5" opacity=".4"/>
            <path d="M188 212q12 6 24 0M146 286q54 22 108 0" stroke-width="3.5" opacity=".35"/>
            <path d="M92 350c8-8 18-8 26 0M54 360c6-6 14-6 20 0" stroke-width="3.5" opacity=".35"/>
            <path d="M356 100l4 10M372 114l10 4M46 102l8 8M296 88l8-6" stroke-width="3.5" opacity=".45"/>
          </g>
        </g>
      </svg>
    `,
  },
  {
    id: 'mago',
    name: 'Mago',
    emoji: '🧙',
    category: 'castelo',
    accent: '#8fa8ff',
    description: 'Um mago de chapéu pontudo, barba grande e cajado com estrela.',
    svg: `
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400">
        <rect data-region="fundo" x="0" y="0" width="400" height="400" fill="#ffffff" stroke="none"/>
        <g pointer-events="none" opacity=".7">
          <circle cx="36" cy="52" r="4" fill="#ffd1dc"/>
          <circle cx="290" cy="28" r="4" fill="#ffe7a3"/>
          <circle cx="376" cy="150" r="4" fill="#c7f0e3"/>
          <circle cx="24" cy="250" r="4" fill="#d8ccff"/>
          <path d="M158 390h40M278 390h34" fill="none" stroke="#d8ccff" stroke-width="6" stroke-linecap="round"/>
        </g>
        <g fill="none" stroke="#33304d" stroke-width="6.5" stroke-linecap="round" stroke-linejoin="round">
          <path data-region="lua" d="M108 28C80 42 70 78 90 100C108 120 140 116 156 96C130 102 108 84 106 60C105 48 106 38 108 28Z" fill="#ffffff"/>
          <path data-region="nuvem" d="M14 372C6 352 24 336 46 342C54 318 92 314 106 340C126 334 144 348 142 366C150 374 146 388 134 388H24C14 388 10 380 14 372Z" fill="#ffffff"/>
          <path data-region="bota-esq" d="M132 322L130 366Q130 384 146 384H172Q188 384 188 366V322Z" fill="#ffffff"/>
          <path data-region="bota-dir" d="M212 322V366Q212 384 228 384H254Q270 384 270 366L268 322Z" fill="#ffffff"/>
          <path data-region="tunica" d="M146 172Q200 156 254 172L286 326Q200 356 114 326Z" fill="#ffffff"/>
          <path data-region="faixa" d="M136 246Q200 264 264 246L272 276Q200 296 128 276Z" fill="#ffffff"/>
          <path data-region="manga-esq" d="M152 184C122 190 96 222 88 262C86 278 98 286 112 284C132 280 142 260 148 236L162 198Z" fill="#ffffff"/>
          <path data-region="manga-dir" d="M248 184C278 190 304 222 312 262C314 278 302 286 288 284C268 280 258 260 252 236L238 198Z" fill="#ffffff"/>
          <ellipse data-region="rosto" cx="200" cy="152" rx="42" ry="44" fill="#ffffff"/>
          <path data-region="barba" d="M154 162C150 208 166 262 200 288C234 262 250 208 246 162C236 174 220 180 200 180C180 180 164 174 154 162Z" fill="#ffffff"/>
          <path data-region="chapeu-copa" d="M152 118C164 84 178 52 208 20C214 36 220 48 228 62L252 118Q200 134 152 118Z" fill="#ffffff"/>
          <ellipse data-region="chapeu-aba" cx="200" cy="120" rx="94" ry="20" fill="#ffffff"/>
          <path data-region="cajado" d="M300 350L316 96Q318 84 330 86Q340 88 338 100L322 352Q312 362 300 350Z" fill="#ffffff"/>
          <path data-region="estrela-cajado" d="M326 30L335 51L358 54L341 69L346 92L326 80L306 92L311 69L294 54L317 51Z" fill="#ffffff"/>
          <g pointer-events="none">
            <circle cx="184" cy="154" r="9" fill="#ffffff"/>
            <circle cx="185" cy="155" r="4.5" fill="#33304d" stroke="none"/>
            <circle cx="216" cy="154" r="9" fill="#ffffff"/>
            <circle cx="217" cy="155" r="4.5" fill="#33304d" stroke="none"/>
            <path d="M170 138q12-8 24-2M206 136q14-6 26 2" stroke-width="4" opacity=".6"/>
            <path d="M194 164q6 6 12 0" stroke-width="4"/>
            <circle cx="168" cy="170" r="8" fill="#ffb3c1" stroke="none" opacity=".7"/>
            <circle cx="232" cy="170" r="8" fill="#ffb3c1" stroke="none" opacity=".7"/>
            <path d="M182 208c4 16 10 30 18 42M218 208c-4 16-10 30-18 42M200 218v52M172 236c8 4 14 10 18 18M228 236c-8 4-14 10-18 18" stroke-width="3.5" opacity=".4"/>
            <path d="M200 48l8 12 14 2-10 10 2 14-14-8-14 8 2-14-10-10 14-2Z" fill="#ffe7a3" stroke="none" opacity=".85"/>
            <path d="M150 108q50 14 100 0" stroke-width="3.5" opacity=".35"/>
            <path d="M180 48c2 8 6 14 12 18M224 96c-2 6-4 10-8 14" stroke-width="3.5" opacity=".35"/>
            <path d="M140 262l8 10 12 2-8 9 2 12-14-6-12 6 2-12-8-9 12-2ZM246 264l7 9 11 2-8 8 2 11-12-6-12 6 2-11-8-8 11-2Z" fill="none" stroke-width="3.5" opacity=".45"/>
            <path d="M160 302q40 14 80 0M146 184q10 10 12 24M254 184q-10 10-12 24" stroke-width="3.5" opacity=".35"/>
            <path d="M318 126l4 10M312 174l4 8M306 228l4 8" stroke-width="3.5" opacity=".4"/>
            <path d="M286 38l8 8M366 74l-8 8M350 26l4 10M66 138l8 8M84 186l6 6" stroke-width="3.5" opacity=".45"/>
          </g>
        </g>
      </svg>
    `,
  },
  {
    id: 'coroa',
    name: 'Coroa',
    emoji: '👑',
    category: 'castelo',
    accent: '#ffd166',
    description: 'Uma coroa cheia de joias descansando numa almofada.',
    svg: `
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400">
        <rect data-region="fundo" x="0" y="0" width="400" height="400" fill="#ffffff" stroke="none"/>
        <g pointer-events="none" opacity=".7">
          <circle cx="218" cy="46" r="4" fill="#ffd1dc"/>
          <circle cx="390" cy="152" r="4" fill="#c7f0e3"/>
          <circle cx="18" cy="184" r="4" fill="#ffe7a3"/>
          <path d="M160 388h80" fill="none" stroke="#ffe7a3" stroke-width="7" stroke-linecap="round"/>
        </g>
        <g fill="none" stroke="#33304d" stroke-width="6.5" stroke-linecap="round" stroke-linejoin="round">
          <path data-region="nuvem" d="M20 82C12 62 32 46 54 52C62 28 100 24 114 50C134 44 154 58 152 76C160 84 156 96 144 96H30C20 96 16 90 20 82Z" fill="#ffffff"/>
          <path data-region="estrela-1" d="M348 38L354 55L372 58L358 69L362 87L348 77L334 87L338 69L324 58L342 55Z" fill="#ffffff"/>
          <path data-region="estrela-2" d="M366 188L371 202L386 205L374 214L377 229L366 220L355 229L358 214L346 205L361 202Z" fill="#ffffff"/>
          <path data-region="estrela-3" d="M38 224L43 238L58 241L46 250L49 265L38 256L27 265L30 250L18 241L33 238Z" fill="#ffffff"/>
          <path data-region="almofada" d="M74 332C68 310 96 296 128 300C150 286 250 286 272 300C304 296 332 310 326 332C344 340 352 366 336 382C300 398 100 398 64 382C48 366 56 340 74 332Z" fill="#ffffff"/>
          <path data-region="ponta-1" d="M80 260L62 166L112 226Z" fill="#ffffff"/>
          <path data-region="ponta-2" d="M108 260L126 126L170 212Z" fill="#ffffff"/>
          <path data-region="ponta-3" d="M166 260L200 90L234 212Z" fill="#ffffff"/>
          <path data-region="ponta-4" d="M230 260L274 126L292 226Z" fill="#ffffff"/>
          <path data-region="ponta-5" d="M288 260L338 166L320 260Z" fill="#ffffff"/>
          <path data-region="base" d="M84 260Q200 244 316 260L304 314Q200 332 96 314Z" fill="#ffffff"/>
          <circle data-region="gema-esq" cx="132" cy="288" r="16" fill="#ffffff"/>
          <ellipse data-region="gema-centro" cx="200" cy="286" rx="24" ry="22" fill="#ffffff"/>
          <circle data-region="gema-dir" cx="268" cy="288" r="16" fill="#ffffff"/>
          <g pointer-events="none">
            <circle cx="62" cy="164" r="9" fill="#ffe7a3"/>
            <circle cx="126" cy="124" r="9" fill="#ffe7a3"/>
            <circle cx="200" cy="88" r="10" fill="#ffe7a3"/>
            <circle cx="274" cy="124" r="9" fill="#ffe7a3"/>
            <circle cx="338" cy="164" r="9" fill="#ffe7a3"/>
            <path d="M104 276l8 6M170 274l10 8M232 274l-10 8M292 276l-8 6" stroke-width="3" opacity=".4"/>
            <path d="M190 282c6-4 14-4 20 0M186 290q14 8 28 0M126 284c4-4 8-4 12 0M262 284c4-4 8-4 12 0" stroke-width="3" opacity=".4"/>
            <path d="M200 264v-6M160 270l-4-6M240 270l4-6" stroke-width="3" opacity=".4"/>
            <path d="M98 334c-6 14-4 30 6 42M302 334c6 14 4 30-6 42M200 302c-20 26-20 62 0 88" stroke-width="3.5" opacity=".3"/>
            <circle cx="120" cy="372" r="6" fill="#ffd1dc" stroke="none"/>
            <circle cx="200" cy="356" r="7" fill="#ffe7a3" stroke="none"/>
            <circle cx="280" cy="372" r="6" fill="#c7f0e3" stroke="none"/>
            <path d="M84 344l10 8M316 344l-10 8M88 364l8 6M312 364l-8 6" stroke-width="3.5" opacity=".35"/>
            <path d="M160 292l4 8M244 292l-4 8" stroke-width="3.5" opacity=".35"/>
            <path d="M184 206l4 10M218 202l4 8M352 112l4 8M44 204l6 6" stroke-width="3.5" opacity=".4"/>
            <path d="M104 82l6 6M138 52l4 8M42 40l8 8M384 72l6 6" stroke-width="3.5" opacity=".45"/>
          </g>
        </g>
      </svg>
    `,
  },
  {
    id: 'carruagem',
    name: 'Carruagem',
    emoji: '🎠',
    category: 'castelo',
    accent: '#ffb07c',
    description: 'Uma carruagem de abóbora com rodas grandes e coroa no teto.',
    svg: `
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400">
        <rect data-region="fundo" x="0" y="0" width="400" height="400" fill="#ffffff" stroke="none"/>
        <g pointer-events="none" opacity=".7">
          <circle cx="168" cy="40" r="4" fill="#ffd1dc"/>
          <circle cx="284" cy="96" r="4" fill="#c7f0e3"/>
          <circle cx="20" cy="206" r="4" fill="#ffe7a3"/>
          <circle cx="380" cy="228" r="4" fill="#d8ccff"/>
        </g>
        <g fill="none" stroke="#33304d" stroke-width="6.5" stroke-linecap="round" stroke-linejoin="round">
          <path data-region="lua" d="M354 34C326 48 316 84 336 106C354 126 384 122 398 102C372 110 350 92 348 68C347 56 349 44 354 34Z" fill="#ffffff"/>
          <path data-region="nuvem" d="M18 88C10 68 30 52 52 58C60 34 98 30 112 56C132 50 152 64 150 82C158 90 154 102 142 102H28C18 102 14 96 18 88Z" fill="#ffffff"/>
          <path data-region="estrela" d="M48 128L54 144L70 147L58 158L61 174L48 165L35 174L38 158L26 147L42 144Z" fill="#ffffff"/>
          <path data-region="colina" d="M0 332Q100 302 200 314T400 332V400H0Z" fill="#ffffff"/>
          <path data-region="abobora-esq" d="M200 156C120 164 52 214 52 262C52 316 120 360 200 368Z" fill="#ffffff"/>
          <path data-region="abobora-dir" d="M200 156C280 164 348 214 348 262C348 316 280 360 200 368Z" fill="#ffffff"/>
          <ellipse data-region="abobora-centro" cx="200" cy="262" rx="86" ry="106" fill="#ffffff"/>
          <path data-region="caule" d="M186 158C180 128 186 102 200 82C206 98 210 112 220 126C226 140 220 156 208 160Z" fill="#ffffff"/>
          <path data-region="coroa-teto" d="M166 86L156 46L182 64L200 28L218 64L244 46L234 86Q200 96 166 86Z" fill="#ffffff"/>
          <path data-region="porta" d="M168 356V278C168 258 182 244 200 244C218 244 232 258 232 278V356Z" fill="#ffffff"/>
          <ellipse data-region="janela-esq" cx="86" cy="246" rx="22" ry="30" fill="#ffffff"/>
          <ellipse data-region="janela-dir" cx="314" cy="246" rx="22" ry="30" fill="#ffffff"/>
          <circle data-region="roda-esq" cx="118" cy="342" r="50" fill="#ffffff"/>
          <circle data-region="roda-dir" cx="298" cy="344" r="38" fill="#ffffff"/>
          <g pointer-events="none">
            <path d="M200 244V356M184 262v86M216 262v86" stroke-width="3.5" opacity=".4"/>
            <circle cx="214" cy="304" r="6" fill="#ffd166" stroke="none"/>
            <path d="M66 246h40M86 216v60M294 246h40M314 218v56" stroke-width="3.5" opacity=".4"/>
            <path d="M118 292v100M68 342h100M82 306l72 72M154 306l-72 72" stroke-width="3.5" opacity=".45"/>
            <path d="M298 306v76M260 344h76M270 316l56 56M326 316l-56 56" stroke-width="3.5" opacity=".45"/>
            <circle cx="118" cy="342" r="10" fill="#ffd166" stroke-width="4"/>
            <circle cx="298" cy="344" r="8" fill="#ffd166" stroke-width="4"/>
            <path d="M192 164c4 30 4 60 0 92M208 164c-4 30-4 60 0 92M70 258c28-22 62-32 98-34M330 258c-28-22-62-32-98-34" stroke-width="3.5" opacity=".3"/>
            <path d="M168 150c-4 22-18 36-36 44M232 150c4 22 18 36 36 44M50 226c-8 10-10 22-8 34M350 226c8 10 10 22 8 34" stroke-width="3.5" opacity=".3"/>
            <path d="M200 152c-2-14 0-26 6-36M204 128c4 6 8 10 12 12" stroke-width="3.5" opacity=".4"/>
            <circle cx="200" cy="72" r="7" fill="#ffe7a3" stroke="none"/>
            <circle cx="174" cy="76" r="5" fill="#ffe7a3" stroke="none"/>
            <circle cx="226" cy="76" r="5" fill="#ffe7a3" stroke="none"/>
            <path d="M166 84q34 10 68 0M144 364q14-12 30 0M236 316q10 8 20 0M116 316q8 8 16 0" stroke-width="3.5" opacity=".35"/>
            <path d="M166 304c-16 10-24 28-22 46M246 300c18 12 28 32 26 52" stroke-width="3.5" opacity=".3"/>
            <path d="M42 190l6 10M360 128l4 10M168 108l4 8M318 96l6 8" stroke-width="3.5" opacity=".45"/>
          </g>
        </g>
      </svg>
    `,
  },
];
