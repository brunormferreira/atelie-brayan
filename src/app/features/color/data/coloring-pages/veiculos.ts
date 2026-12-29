import { ColoringPageSeed } from '../coloring-page.model';

/** Hand-authored artwork for the "Veículos" group. */
export const VEICULOS: readonly ColoringPageSeed[] = [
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
        <g fill="none" stroke="#33304d" stroke-width="6.5" stroke-linecap="round" stroke-linejoin="round">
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
        <g fill="none" stroke="#33304d" stroke-width="6.5" stroke-linecap="round" stroke-linejoin="round">
          <g transform="translate(-6 -8)">
            <circle data-region="sol" cx="58" cy="64" r="30" fill="#ffffff"/>
            <g pointer-events="none" stroke-width="4">
              <path d="M58 20v-8M58 116v-8M14 64h-8M110 64h-8M27 33l-6-6M93 101l-6-6M89 33l6-6M23 101l6-6"/>
            </g>
          </g>
          <g pointer-events="none">
            <rect x="0" y="332" width="400" height="68" fill="#fff5df" stroke="none"/>
            <path d="M0 332h400" stroke-width="5"/>
            <path d="M40 372h34M116 372h34M192 372h34M268 372h34M344 372h34" stroke-width="4" opacity=".35"/>
          </g>
          <rect data-region="escapamento" x="318" y="146" width="26" height="86" rx="13" fill="#ffffff"/>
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
        <g fill="none" stroke="#33304d" stroke-width="6.5" stroke-linecap="round" stroke-linejoin="round">
          <g transform="translate(62 0)">
            <circle data-region="sol" cx="58" cy="64" r="30" fill="#ffffff"/>
            <g pointer-events="none" stroke-width="4">
              <path d="M58 20v-8M58 116v-8M14 64h-8M110 64h-8M27 33l-6-6M93 101l-6-6M89 33l6-6M23 101l6-6"/>
            </g>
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
        <g fill="none" stroke="#33304d" stroke-width="6.5" stroke-linecap="round" stroke-linejoin="round">
          <g transform="translate(182 0)">
            <circle data-region="sol" cx="58" cy="64" r="30" fill="#ffffff"/>
            <g pointer-events="none" stroke-width="4">
              <path d="M58 20v-8M58 116v-8M14 64h-8M110 64h-8M27 33l-6-6M93 101l-6-6M89 33l6-6M23 101l6-6"/>
            </g>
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
        <g fill="none" stroke="#33304d" stroke-width="6.5" stroke-linecap="round" stroke-linejoin="round">
          <g transform="translate(282 -8)">
            <circle data-region="sol" cx="58" cy="64" r="30" fill="#ffffff"/>
            <g pointer-events="none" stroke-width="4">
              <path d="M58 20v-8M58 116v-8M14 64h-8M110 64h-8M27 33l-6-6M93 101l-6-6M89 33l6-6M23 101l6-6"/>
            </g>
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
          <rect data-region="faixa" x="52" y="225" width="296" height="28" rx="14" fill="#ffffff"/>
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
        <g fill="none" stroke="#33304d" stroke-width="6.5" stroke-linecap="round" stroke-linejoin="round">
          <g transform="translate(142 40)">
            <circle data-region="sol" cx="58" cy="64" r="30" fill="#ffffff"/>
            <g pointer-events="none" stroke-width="4">
              <path d="M58 20v-8M58 116v-8M14 64h-8M110 64h-8M27 33l-6-6M93 101l-6-6M89 33l6-6M23 101l6-6"/>
            </g>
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
        <g fill="none" stroke="#33304d" stroke-width="6.5" stroke-linecap="round" stroke-linejoin="round">
          <g transform="translate(-66 2)">
            <circle data-region="sol" cx="186" cy="62" r="28" fill="#ffffff"/>
            <g pointer-events="none" stroke-width="4">
              <path d="M186 22v-8M186 102v-8M146 62h-8M226 62h-8M158 34l-6-6M214 90l-6-6M214 34l6-6M158 90l6-6"/>
            </g>
          </g>
          <path data-region="cauda" d="M104 180 46 100c-4-6 2-16 10-12 36 16 68 46 92 92Z" fill="#ffffff"/>
          <path data-region="asa" d="M176 252c46 8 90 28 124 58-50 10-110-2-152-38Z" fill="#ffffff"/>
          <rect data-region="fuselagem" x="66" y="162" width="294" height="108" rx="54" fill="#ffffff"/>
          <circle data-region="janela-1" cx="152" cy="210" r="20" fill="#ffffff"/>
          <circle data-region="janela-2" cx="206" cy="210" r="20" fill="#ffffff"/>
          <circle data-region="janela-3" cx="260" cy="210" r="20" fill="#ffffff"/>
          <rect data-region="faixa" x="98" y="238" width="224" height="24" rx="12" fill="#ffffff"/>
          <ellipse data-region="helice" cx="372" cy="216" rx="14" ry="60" fill="#ffffff"/>
          <circle data-region="nariz" cx="364" cy="216" r="17" fill="#ffffff"/>
          <circle cx="364" cy="216" r="6" fill="#33304d" stroke="none" pointer-events="none"/>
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
        <g fill="none" stroke="#33304d" stroke-width="6.5" stroke-linecap="round" stroke-linejoin="round">
          <g transform="translate(8 -14)">
            <circle data-region="sol" cx="76" cy="78" r="34" fill="#ffffff"/>
            <g pointer-events="none" stroke-width="4">
              <path d="M76 30v-8M76 126v8M28 78h-8M124 78h8M42 44l-6-6M110 112l6 6M110 44l6-6M42 112l-6 6"/>
            </g>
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
