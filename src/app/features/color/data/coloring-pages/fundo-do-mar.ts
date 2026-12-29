import { ColoringPageSeed } from '../coloring-page.model';

/** Hand-authored artwork for the "Fundo do mar" group. */
export const FUNDO_DO_MAR: readonly ColoringPageSeed[] = [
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
        <g fill="none" stroke="#33304d" stroke-width="6.5" stroke-linecap="round" stroke-linejoin="round">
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
        <g fill="none" stroke="#33304d" stroke-width="6.5" stroke-linecap="round" stroke-linejoin="round">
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
        <g fill="none" stroke="#33304d" stroke-width="6.5" stroke-linecap="round" stroke-linejoin="round">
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
        <g fill="none" stroke="#33304d" stroke-width="6.5" stroke-linecap="round" stroke-linejoin="round">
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
        <g fill="none" stroke="#33304d" stroke-width="6.5" stroke-linecap="round" stroke-linejoin="round">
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
        <g fill="none" stroke="#33304d" stroke-width="6.5" stroke-linecap="round" stroke-linejoin="round">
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
        <g fill="none" stroke="#33304d" stroke-width="6.5" stroke-linecap="round" stroke-linejoin="round">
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
        <g fill="none" stroke="#33304d" stroke-width="6.5" stroke-linecap="round" stroke-linejoin="round">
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
