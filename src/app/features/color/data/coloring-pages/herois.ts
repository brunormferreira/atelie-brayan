import { ColoringPageSeed } from '../coloring-page.model';

/** Hand-authored artwork for the "Super-heróis" group. */
export const HEROIS: readonly ColoringPageSeed[] = [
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
        <g fill="none" stroke="#33304d" stroke-width="6.5" stroke-linecap="round" stroke-linejoin="round">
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
        <g fill="none" stroke="#33304d" stroke-width="6.5" stroke-linecap="round" stroke-linejoin="round">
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
          <rect data-region="cinto" x="152" y="229" width="96" height="26" rx="13" fill="#ffffff"/>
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
        <g fill="none" stroke="#33304d" stroke-width="6.5" stroke-linecap="round" stroke-linejoin="round">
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
        <g fill="none" stroke="#33304d" stroke-width="6.5" stroke-linecap="round" stroke-linejoin="round">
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
        <g fill="none" stroke="#33304d" stroke-width="6.5" stroke-linecap="round" stroke-linejoin="round">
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
        <g fill="none" stroke="#33304d" stroke-width="6.5" stroke-linecap="round" stroke-linejoin="round">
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
        <g fill="none" stroke="#33304d" stroke-width="6.5" stroke-linecap="round" stroke-linejoin="round">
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
        <g fill="none" stroke="#33304d" stroke-width="6.5" stroke-linecap="round" stroke-linejoin="round">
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
];
