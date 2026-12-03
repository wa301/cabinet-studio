// Illustrated Bilingual Beginner User Guide Modal (Pictures + Text)
// Explains Basics & Reset, 3D Controls & Doors, Construction Calculator, and Cut Guide / Export.

const GUIDE_DATA = {
  en: {
    title: 'Beginner Guide',
    subtitle: 'Visual step-by-step manual for Cabinet Studio',
    close: 'Close',
    tabs: [
      {
        id: 'basics',
        label: '1. Basics & Reset',
        icon: 'fa-sliders',
        heading: 'Cabinet Settings, In/Out Panel & Reset',
        lead: 'Adjust width, height, depth, doors, drawers, and materials cleanly without endless scrolling.',
        steps: [
          'Click any section header or tab (Doors, Materials, Construction, Hardware) to jump straight to what you need.',
          'On laptop/desktop, click the arrow « button at the top of Settings to slide Settings in and out so the 3D view expands.',
          'Use Reset to restore defaults or choose "Empty Box (0 extras)" to start from a plain cabinet shell without deleting your project.',
          'Under Door layout, you can also pick "0 doors (open)" for open shelving cabinets.',
        ],
        svg: `
          <svg viewBox="0 0 360 175" class="guide-svg" role="img" aria-label="Settings layout and cabinet dimensions diagram">
            <rect x="8" y="8" width="120" height="159" rx="10" fill="var(--surface-inset)" stroke="var(--line-strong)" />
            <rect x="18" y="18" width="100" height="22" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" />
            <text x="68" y="33" text-anchor="middle" font-size="10" font-weight="700" fill="var(--text-strong)">Tabs · Collapsible</text>
            <rect x="18" y="48" width="76" height="18" rx="5" fill="var(--panel-strong)" stroke="var(--line-strong)" />
            <rect x="98" y="48" width="20" height="18" rx="5" fill="var(--accent)" />
            <text x="108" y="61" text-anchor="middle" font-size="10" font-weight="700" fill="#fff">Calc</text>
            <text x="24" y="61" font-size="9" fill="var(--text)">Width 800</text>
            <rect x="18" y="74" width="100" height="24" rx="6" fill="var(--panel-strong)" stroke="var(--line)" />
            <text x="68" y="90" text-anchor="middle" font-size="9" fill="var(--muted)">Materials summary v</text>
            <rect x="18" y="106" width="100" height="24" rx="6" fill="var(--panel-strong)" stroke="var(--line)" />
            <text x="68" y="122" text-anchor="middle" font-size="9" fill="var(--text)">0 Doors / Empty Box</text>
            <rect x="18" y="138" width="48" height="20" rx="5" fill="var(--surface-raised)" stroke="var(--line-strong)" />
            <text x="42" y="152" text-anchor="middle" font-size="9" font-weight="700" fill="var(--text)">Reset</text>
            <rect x="70" y="138" width="48" height="20" rx="5" fill="var(--surface-raised)" stroke="var(--line-strong)" />
            <text x="94" y="152" text-anchor="middle" font-size="9" font-weight="700" fill="var(--accent-text)">« Hide</text>

            <g transform="translate(152,18)">
              <polygon points="35,28 145,10 185,35 185,125 75,143 35,118" fill="rgba(217,124,70,0.14)" stroke="var(--accent)" stroke-width="2" />
              <line x1="75" y1="53" x2="75" y2="143" stroke="var(--accent)" stroke-width="1.5" />
              <line x1="35" y1="28" x2="75" y2="53" stroke="var(--accent)" stroke-width="1.5" />
              <line x1="75" y1="53" x2="185" y2="35" stroke="var(--accent)" stroke-width="1.5" />
              <text x="128" y="148" text-anchor="middle" font-size="10" font-weight="700" fill="var(--text-strong)">W (Width)</text>
              <text x="195" y="85" font-size="10" font-weight="700" fill="var(--text-strong)">H</text>
              <text x="18" y="138" font-size="10" font-weight="700" fill="var(--accent-text)">D</text>
            </g>
          </svg>
        `,
      },
      {
        id: 'viewport',
        label: '2. 3D & Doors',
        icon: 'fa-cube',
        heading: 'Opening Doors, Camera Cube & Quick Size',
        lead: 'Interact directly with doors and drawers in the 3D workshop view.',
        steps: [
          'Tap or click any door or drawer front in the 3D view to smoothly swing or slide it open and closed.',
          'Drag anywhere on the background to rotate the 3D cabinet; pinch or scroll to zoom in and check hardware bores.',
          'Use the bottom-right View Cube or Home button to snap cleanly to Front, Left, Right, Top, or 3D Home angles.',
          'Tap Size on top-left for instant − / + steps, View on top-right for Exploded View / Opacity, or Full for full-screen inspection.',
        ],
        svg: `
          <svg viewBox="0 0 360 175" class="guide-svg" role="img" aria-label="Interactive 3D door opening and view cube diagram">
            <rect x="8" y="8" width="344" height="159" rx="10" fill="var(--surface-inset)" stroke="var(--line-strong)" />
            <rect x="18" y="18" width="54" height="22" rx="6" fill="var(--panel-strong)" stroke="var(--line-strong)" />
            <text x="45" y="33" text-anchor="middle" font-size="9" font-weight="700" fill="var(--text)">Size</text>
            <rect x="218" y="18" width="58" height="22" rx="6" fill="var(--panel-strong)" stroke="var(--line-strong)" />
            <text x="247" y="33" text-anchor="middle" font-size="9" font-weight="700" fill="var(--text)">Full</text>
            <rect x="282" y="18" width="58" height="22" rx="6" fill="var(--panel-strong)" stroke="var(--line-strong)" />
            <text x="311" y="33" text-anchor="middle" font-size="9" font-weight="700" fill="var(--text)">View</text>

            <rect x="95" y="52" width="110" height="92" rx="3" fill="rgba(217,124,70,0.12)" stroke="var(--line-strong)" stroke-width="1.5" />
            <polygon points="95,52 54,70 54,158 95,144" fill="rgba(217,124,70,0.45)" stroke="var(--accent)" stroke-width="2" />
            <rect x="150" y="52" width="55" height="92" fill="rgba(217,124,70,0.28)" stroke="var(--accent)" stroke-width="1.5" />
            <circle cx="72" cy="108" r="14" fill="none" stroke="var(--gold)" stroke-width="2" stroke-dasharray="3 2" />
            <text x="72" y="111" text-anchor="middle" font-size="8" font-weight="700" fill="var(--text-strong)">TAP</text>
            <path d="M 88,152 Q 66,158 58,150" fill="none" stroke="var(--gold)" stroke-width="2" />

            <g transform="translate(274,84)">
              <rect x="0" y="0" width="42" height="42" rx="6" fill="var(--panel-strong)" stroke="var(--accent)" stroke-width="1.5" />
              <text x="21" y="25" text-anchor="middle" font-size="10" font-weight="700" fill="var(--text-strong)">Front</text>
              <rect x="-12" y="48" width="24" height="20" rx="5" fill="var(--surface-raised)" stroke="var(--line-strong)" />
              <text x="0" y="61" text-anchor="middle" font-size="8" font-weight="700" fill="var(--text)">Home</text>
              <rect x="16" y="48" width="52" height="20" rx="5" fill="var(--input-bg)" stroke="var(--line-strong)" />
              <text x="42" y="61" text-anchor="middle" font-size="8" fill="var(--accent-text)">mm / ft-in</text>
            </g>
          </svg>
        `,
      },
      {
        id: 'calculator',
        label: '3. Calculator',
        icon: 'fa-calculator',
        heading: 'Using the Construction Calculator',
        lead: 'Every dimension box has a calculator icon that converts inches, feet-fractions, and millimetres automatically.',
        steps: [
          'Tap any number field (Width, Height, Drawer height, Sheet size) or its calculator icon to open the calculator pre-loaded with that field.',
          'In Guided mode: type measurements directly with unit chips (e.g. tap 2 → Feet → 7 → Inch → 1 / 2) and see live ft-in + mm conversion.',
          'Use Solutions for instant cabinet Equal Dividers, Diagonal square checks, Stair risers, Arch radii, and Sheet area.',
          'In Classic mode: press the yellow Conv button to shift keys to secondary functions (cm, mm, m, Volume, Sq, Tape).',
          'Tap "Apply to [Field]" to send the calculated number straight into your cabinet and see the 3D model update live.',
        ],
        svg: `
          <svg viewBox="0 0 360 175" class="guide-svg" role="img" aria-label="Construction calculator guided and classic workflow">
            <rect x="14" y="12" width="144" height="150" rx="10" fill="#181f2e" stroke="#44506a" />
            <rect x="24" y="22" width="124" height="36" rx="6" fill="#0f141f" stroke="#2f3b52" />
            <text x="140" y="41" text-anchor="end" font-size="13" font-weight="700" fill="#ffffff">2' 7 1/2"</text>
            <text x="140" y="53" text-anchor="end" font-size="8" fill="#90b4f8">800.1 mm · 80.01 cm</text>
            <rect x="24" y="64" width="38" height="16" rx="4" fill="#233758" />
            <text x="43" y="75" text-anchor="middle" font-size="8" font-weight="700" fill="#dbeafe">Feet</text>
            <rect x="67" y="64" width="38" height="16" rx="4" fill="#233758" />
            <text x="86" y="75" text-anchor="middle" font-size="8" font-weight="700" fill="#dbeafe">Inch</text>
            <rect x="110" y="64" width="38" height="16" rx="4" fill="#eab308" />
            <text x="129" y="75" text-anchor="middle" font-size="8" font-weight="800" fill="#111">Conv</text>
            <rect x="24" y="88" width="124" height="44" rx="6" fill="#252c3d" />
            <text x="86" y="108" text-anchor="middle" font-size="9" font-weight="700" fill="#e5e7eb">Solutions: Equal Dividers</text>
            <text x="86" y="122" text-anchor="middle" font-size="8" fill="#9ca3af">Pitch · Rise · Run · Diag</text>
            <rect x="24" y="138" width="124" height="18" rx="5" fill="#d97c46" />
            <text x="86" y="150" text-anchor="middle" font-size="9" font-weight="700" fill="#fff">Apply to Field ✓</text>

            <path d="M 166,95 L 210,95" stroke="var(--accent)" stroke-width="2.5" />
            <polygon points="210,90 220,95 210,100" fill="var(--accent)" />

            <rect x="228" y="48" width="118" height="90" rx="8" fill="var(--surface-inset)" stroke="var(--line-strong)" />
            <text x="287" y="70" text-anchor="middle" font-size="10" font-weight="700" fill="var(--text-strong)">Cabinet Width</text>
            <rect x="240" y="82" width="66" height="24" rx="5" fill="var(--input-bg)" stroke="var(--accent)" />
            <text x="273" y="98" text-anchor="middle" font-size="10" font-weight="700" fill="var(--text-strong)">800.1</text>
            <rect x="310" y="82" width="24" height="24" rx="5" fill="var(--accent)" />
            <text x="322" y="98" text-anchor="middle" font-size="10" font-weight="700" fill="#fff">🧮</text>
            <text x="287" y="126" text-anchor="middle" font-size="8.5" fill="var(--muted)">Updates 3D immediately</text>
          </svg>
        `,
      },
      {
        id: 'export',
        label: '4. Materials & Cut',
        icon: 'fa-scissors',
        heading: 'Materials, Cut Guide & Workshop Export',
        lead: 'Check sheet materials, follow the step-by-step mm cutting guide, or export DXF/ZIP/STEP.',
        steps: [
          'Open the Materials tab in Settings (or click "Edit" on Materials in use) to choose Plywood, Melamine, colour, and thickness per group.',
          'Switch to the Parts view to inspect every panel with hole patterns, edge banding, and full-sheet Nesting layouts.',
          'Tap "Cut guide" in Parts for a plain step-by-step tape & square cutting list with checkboxes.',
          'Export a full Manufacturing ZIP (DXF, CSV, hardware manifest, nesting), individual DXF sheets, or 3D STEP solids.',
        ],
        svg: `
          <svg viewBox="0 0 360 175" class="guide-svg" role="img" aria-label="Sheet nesting, cut guide and workshop export diagram">
            <rect x="14" y="16" width="196" height="142" rx="8" fill="#f7f5ef" stroke="#888" stroke-width="1.5" />
            <rect x="24" y="26" width="84" height="122" rx="2" fill="#e8d8c3" stroke="#9a4114" stroke-width="1.5" />
            <text x="66" y="86" text-anchor="middle" font-size="9" font-weight="700" fill="#332211">Side 720×560</text>
            <rect x="114" y="26" width="84" height="58" rx="2" fill="#e8d8c3" stroke="#9a4114" stroke-width="1.5" />
            <text x="156" y="58" text-anchor="middle" font-size="9" font-weight="700" fill="#332211">Door 714×396</text>
            <rect x="114" y="90" width="84" height="58" rx="2" fill="#efe4d4" stroke="#9a4114" stroke-width="1.5" />
            <text x="156" y="122" text-anchor="middle" font-size="9" font-weight="700" fill="#332211">Bottom / Shelf</text>

            <rect x="224" y="16" width="122" height="66" rx="8" fill="var(--surface-inset)" stroke="var(--line-strong)" />
            <text x="285" y="38" text-anchor="middle" font-size="10" font-weight="700" fill="var(--text-strong)">Cut Guide ✓</text>
            <text x="285" y="54" text-anchor="middle" font-size="8.5" fill="var(--muted)">Whole mm · Tape &amp; Square</text>
            <text x="285" y="68" text-anchor="middle" font-size="8.5" fill="var(--accent-text)">Check off parts as you cut</text>

            <rect x="224" y="92" width="122" height="66" rx="8" fill="var(--accent-soft)" stroke="var(--accent)" />
            <text x="285" y="114" text-anchor="middle" font-size="10" font-weight="700" fill="var(--text-strong)">Export Ready</text>
            <text x="285" y="132" text-anchor="middle" font-size="9" font-weight="700" fill="var(--accent-text)">DXF · ZIP · STEP</text>
            <text x="285" y="147" text-anchor="middle" font-size="8" fill="var(--muted)">Save &amp; Import JSON</text>
          </svg>
        `,
      },
    ],
  },
  my: {
    title: 'အသုံးပြုနည်း လမ်းညွှန်',
    subtitle: 'ပုံနှင့် စာဖြင့် ဗီရိုဒီဇိုင်းဆွဲနည်း အဆင့်ဆင့်',
    close: 'ပိတ်ရန်',
    tabs: [
      {
        id: 'basics',
        label: '၁. အခြေခံနှင့် Reset',
        icon: 'fa-sliders',
        heading: 'ဆက်တင် အဝင်/အထွက်၊ အရွယ်ပြင်ခြင်း နှင့် Reset',
        lead: 'အောက်ကြီးဆွဲချစရာမလိုဘဲ လိုချင်တဲ့ အပိုင်းကို တန်းပြီး ခေါက်/ဖွင့် ပြင်ဆင်နိုင်ပါတယ်။',
        steps: [
          'တံခါး၊ ပစ္စည်းများ၊ တည်ဆောက်ပုံ၊ ဟာ့ဒ်ဝဲ tab ခလုတ်များကို နှိပ်၍ ချက်ချင်းပြောင်းပါ။ ခေါင်းစဉ်ဘားကို နှိပ်ပြီးလည်း အဝင်/အထွက် ခေါက်သိမ်းနိုင်သည်။',
          'ကွန်ပျူတာ (Laptop) တွင် ဆက်တင်ဘေးရှိ « ခလုတ်ကို နှိပ်ပြီး ဆက်တင်ဘားကို အဝင်အထွက် ခေါက်သိမ်း၍ 3D မြင်ကွင်းကို အကျယ်ကြီးကြည့်နိုင်သည်။',
          'Reset ခလုတ်မှ "မူလအတိုင်း ပြန်ထား" သို့မဟုတ် "အားလုံးရှင်း — ဗီရိုခွံချည်း" ကို ရွေးနိုင်ပြီး မတော်တဆနှိပ်မိပါက Undo ဖြင့် ပြန်ယူနိုင်သည်။',
          'တံခါးပုံစံတွင် တံခါးမပါသော စင်ဗီရိုအတွက် "တံခါး 0 ချပ် (အဖွင့်)" ကိုလည်း ရွေးချယ်နိုင်သည်။',
        ],
        svg: `
          <svg viewBox="0 0 360 175" class="guide-svg" role="img" aria-label="Settings layout and dimensions diagram">
            <rect x="8" y="8" width="124" height="159" rx="10" fill="var(--surface-inset)" stroke="var(--line-strong)" />
            <rect x="18" y="18" width="104" height="22" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" />
            <text x="70" y="33" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--text-strong)">Tab · ခေါက်သိမ်းနိုင်</text>
            <rect x="18" y="48" width="76" height="18" rx="5" fill="var(--panel-strong)" stroke="var(--line-strong)" />
            <rect x="98" y="48" width="24" height="18" rx="5" fill="var(--accent)" />
            <text x="110" y="61" text-anchor="middle" font-size="9" font-weight="700" fill="#fff">တွက်</text>
            <text x="23" y="61" font-size="9" fill="var(--text)">အကျယ် 800</text>
            <rect x="18" y="74" width="104" height="24" rx="6" fill="var(--panel-strong)" stroke="var(--line)" />
            <text x="70" y="90" text-anchor="middle" font-size="9" fill="var(--muted)">သုံးနေသော ပစ္စည်းများ v</text>
            <rect x="18" y="106" width="104" height="24" rx="6" fill="var(--panel-strong)" stroke="var(--line)" />
            <text x="70" y="122" text-anchor="middle" font-size="9" fill="var(--text)">ဗီရိုခွံချည်း / တံခါး 0</text>
            <rect x="18" y="138" width="50" height="20" rx="5" fill="var(--surface-raised)" stroke="var(--line-strong)" />
            <text x="43" y="152" text-anchor="middle" font-size="9" font-weight="700" fill="var(--text)">Reset</text>
            <rect x="72" y="138" width="50" height="20" rx="5" fill="var(--surface-raised)" stroke="var(--line-strong)" />
            <text x="97" y="152" text-anchor="middle" font-size="9" font-weight="700" fill="var(--accent-text)">« သိမ်း</text>

            <g transform="translate(154,18)">
              <polygon points="35,28 145,10 185,35 185,125 75,143 35,118" fill="rgba(217,124,70,0.14)" stroke="var(--accent)" stroke-width="2" />
              <line x1="75" y1="53" x2="75" y2="143" stroke="var(--accent)" stroke-width="1.5" />
              <line x1="35" y1="28" x2="75" y2="53" stroke="var(--accent)" stroke-width="1.5" />
              <line x1="75" y1="53" x2="185" y2="35" stroke="var(--accent)" stroke-width="1.5" />
              <text x="128" y="148" text-anchor="middle" font-size="10" font-weight="700" fill="var(--text-strong)">အကျယ် (Width)</text>
              <text x="193" y="85" font-size="10" font-weight="700" fill="var(--text-strong)">မြင့်</text>
              <text x="14" y="138" font-size="10" font-weight="700" fill="var(--accent-text)">အနက်</text>
            </g>
          </svg>
        `,
      },
      {
        id: 'viewport',
        label: '၂. 3D နှင့် တံခါးဖွင့်',
        icon: 'fa-cube',
        heading: 'တံခါး/အံဆွဲ နှိပ်ဖွင့်ခြင်း နှင့် 3D မြင်ကွင်း',
        lead: '3D ပုံပေါ်ရှိ တံခါးနှင့် အံဆွဲများကို တိုက်ရိုက်နှိပ်ပြီး ဖွင့်/ပိတ် စစ်ဆေးနိုင်ပါတယ်။',
        steps: [
          '3D ဗီရိုပေါ်မှ တံခါး သို့မဟုတ် အံဆွဲကို နှိပ်လိုက်တာနဲ့ နေရာမှန်မှန် ချက်ချင်း ဖွင့်/ပိတ် ပေးပါလိမ့်မည်။',
          'နောက်ခံကို လက်/မောက်စ်ဖြင့် ဆွဲ၍ လှည့်ကြည့်နိုင်ပြီး လက်နှစ်ချောင်းဆွဲချဲ့၍ အပေါက်အသေးစိတ် ကြည့်နိုင်သည်။',
          'ညာဘက်အောက်ခြေရှိ View Cube သို့မဟုတ် အိမ်ပုံ (Home) ခလုတ်ကို နှိပ်၍ ရှေ့/ဘေး/အပေါ် မြင်ကွင်း ပြန်ချိန်ပါ။',
          'ဘယ်ဘက်အပေါ်မှ "အရွယ်" ဖြင့် − / + ချိန်နိုင်ပြီး "အပြည့်" ဖြင့် မျက်နှာပြင်အပြည့် ကြည့်နိုင်သည်။',
        ],
        svg: `
          <svg viewBox="0 0 360 175" class="guide-svg" role="img" aria-label="3D door tap and view cube diagram">
            <rect x="8" y="8" width="344" height="159" rx="10" fill="var(--surface-inset)" stroke="var(--line-strong)" />
            <rect x="18" y="18" width="56" height="22" rx="6" fill="var(--panel-strong)" stroke="var(--line-strong)" />
            <text x="46" y="33" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--text)">အရွယ်</text>
            <rect x="216" y="18" width="58" height="22" rx="6" fill="var(--panel-strong)" stroke="var(--line-strong)" />
            <text x="245" y="33" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--text)">အပြည့်</text>
            <rect x="280" y="18" width="60" height="22" rx="6" fill="var(--panel-strong)" stroke="var(--line-strong)" />
            <text x="310" y="33" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--text)">မြင်ကွင်း</text>

            <rect x="95" y="52" width="110" height="92" rx="3" fill="rgba(217,124,70,0.12)" stroke="var(--line-strong)" stroke-width="1.5" />
            <polygon points="95,52 54,70 54,158 95,144" fill="rgba(217,124,70,0.45)" stroke="var(--accent)" stroke-width="2" />
            <rect x="150" y="52" width="55" height="92" fill="rgba(217,124,70,0.28)" stroke="var(--accent)" stroke-width="1.5" />
            <circle cx="72" cy="108" r="14" fill="none" stroke="var(--gold)" stroke-width="2" stroke-dasharray="3 2" />
            <text x="72" y="111" text-anchor="middle" font-size="8.5" font-weight="700" fill="var(--text-strong)">နှိပ်</text>
            <path d="M 88,152 Q 66,158 58,150" fill="none" stroke="var(--gold)" stroke-width="2" />

            <g transform="translate(274,84)">
              <rect x="0" y="0" width="42" height="42" rx="6" fill="var(--panel-strong)" stroke="var(--accent)" stroke-width="1.5" />
              <text x="21" y="25" text-anchor="middle" font-size="10" font-weight="700" fill="var(--text-strong)">ရှေ့</text>
              <rect x="-12" y="48" width="24" height="20" rx="5" fill="var(--surface-raised)" stroke="var(--line-strong)" />
              <text x="0" y="61" text-anchor="middle" font-size="8" font-weight="700" fill="var(--text)">မူလ</text>
              <rect x="16" y="48" width="56" height="20" rx="5" fill="var(--input-bg)" stroke="var(--line-strong)" />
              <text x="44" y="61" text-anchor="middle" font-size="8" fill="var(--accent-text)">mm / ft-in</text>
            </g>
          </svg>
        `,
      },
      {
        id: 'calculator',
        label: '၃. ဂဏန်းပေါင်းစက်',
        icon: 'fa-calculator',
        heading: 'လက်သမား ဂဏန်းပေါင်းစက် သုံးနည်း',
        lead: 'နံပါတ်ထည့်တဲ့ အကွက်တိုင်းဘေးမှာ ဂဏန်းပေါင်းစက် ခလုတ် ပါရှိပြီး ပေ/လက်မ/mm ချက်ချင်းပြောင်း ထည့်နိုင်ပါတယ်။',
        steps: [
          'အကျယ်၊ အမြင့်၊ အံဆွဲအမြင့် သို့မဟုတ် ပြားအရွယ်အကွက် (သို့မဟုတ် 🧮 ခလုတ်) ကို တိုက်ရိုက်နှိပ်လိုက်တာနဲ့ ဂဏန်းပေါင်းစက် အလိုအလျောက် ပွင့်လာပါမည်။',
          'Guided (လွယ်ကူ) ပုံစံတွင် 2 → Feet → 7 → Inch → 1 / 2 စသဖြင့် တိုက်ရိုက်နှိပ်ပြီး ပေ-လက်မ နှင့် mm အဖြေကို တစ်ပြိုင်နက် ကြည့်နိုင်သည်။',
          '"အသင့်တွက်နည်း" တွင် ဗီရိုအကန့် ညီမျှခွဲခြင်း၊ ထောင့်ဖြတ်တိုင်း (3-4-5)၊ လှေကားထစ် နှင့် ပြားဧရိယာ တွက်နိုင်သည်။',
          'Classic ပုံစံတွင် အဝါရောင် Conv ခလုတ်ကို နှိပ်၍ ဒုတိယလုပ်ဆောင်ချက် (cm, mm, Vol, √x, Tape) များကို သုံးနိုင်သည်။',
          '"ထည့်မည် →" ခလုတ်ကို နှိပ်လိုက်ပါက တွက်ထားသော တန်ဖိုး ဗီရိုအကွက်ထဲ ဝင်သွားပြီး 3D ပုံ ချက်ချင်း ပြောင်းလဲပါမည်။',
        ],
        svg: `
          <svg viewBox="0 0 360 175" class="guide-svg" role="img" aria-label="Construction calculator guide diagram">
            <rect x="14" y="12" width="144" height="150" rx="10" fill="#181f2e" stroke="#44506a" />
            <rect x="24" y="22" width="124" height="36" rx="6" fill="#0f141f" stroke="#2f3b52" />
            <text x="140" y="41" text-anchor="end" font-size="13" font-weight="700" fill="#ffffff">2' 7 1/2"</text>
            <text x="140" y="53" text-anchor="end" font-size="8" fill="#90b4f8">800.1 mm · 80.01 cm</text>
            <rect x="24" y="64" width="38" height="16" rx="4" fill="#233758" />
            <text x="43" y="75" text-anchor="middle" font-size="8" font-weight="700" fill="#dbeafe">Feet</text>
            <rect x="67" y="64" width="38" height="16" rx="4" fill="#233758" />
            <text x="86" y="75" text-anchor="middle" font-size="8" font-weight="700" fill="#dbeafe">Inch</text>
            <rect x="110" y="64" width="38" height="16" rx="4" fill="#eab308" />
            <text x="129" y="75" text-anchor="middle" font-size="8" font-weight="800" fill="#111">Conv</text>
            <rect x="24" y="88" width="124" height="44" rx="6" fill="#252c3d" />
            <text x="86" y="108" text-anchor="middle" font-size="9" font-weight="700" fill="#e5e7eb">အကန့်ညီမျှခွဲ · ထောင့်ဖြတ်</text>
            <text x="86" y="122" text-anchor="middle" font-size="8" fill="#9ca3af">Pitch · Rise · Run · Diag</text>
            <rect x="24" y="138" width="124" height="18" rx="5" fill="#d97c46" />
            <text x="86" y="150" text-anchor="middle" font-size="9" font-weight="700" fill="#fff">တန်ဖိုး ထည့်မည် ✓</text>

            <path d="M 166,95 L 210,95" stroke="var(--accent)" stroke-width="2.5" />
            <polygon points="210,90 220,95 210,100" fill="var(--accent)" />

            <rect x="228" y="48" width="118" height="90" rx="8" fill="var(--surface-inset)" stroke="var(--line-strong)" />
            <text x="287" y="70" text-anchor="middle" font-size="10" font-weight="700" fill="var(--text-strong)">ဗီရို အကျယ်</text>
            <rect x="240" y="82" width="66" height="24" rx="5" fill="var(--input-bg)" stroke="var(--accent)" />
            <text x="273" y="98" text-anchor="middle" font-size="10" font-weight="700" fill="var(--text-strong)">800.1</text>
            <rect x="310" y="82" width="24" height="24" rx="5" fill="var(--accent)" />
            <text x="322" y="98" text-anchor="middle" font-size="10" font-weight="700" fill="#fff">🧮</text>
            <text x="287" y="126" text-anchor="middle" font-size="8.5" fill="var(--muted)">3D ချက်ချင်းပြောင်း</text>
          </svg>
        `,
      },
      {
        id: 'export',
        label: '၄. ပစ္စည်းနှင့် ဖြတ်နည်း',
        icon: 'fa-scissors',
        heading: 'ပစ္စည်းရွေးခြင်း၊ ဖြတ်နည်းလမ်းညွှန် နှင့် ထုတ်ယူခြင်း',
        lead: 'ကိုယ်ထည်/တံခါး/နောက်ကျော ပစ္စည်းများကို စစ်ပြီး ဖြတ်စာရင်းနှင့် DXF/ZIP ထုတ်ယူပါ။',
        steps: [
          'ပစ္စည်းများ (Materials) tab တွင် အထပ်သား၊ မယ်လမင်း၊ အရောင် နှင့် အထူကို အပိုင်းလိုက် ပြင်နိုင်သည်။',
          'အစိတ်အပိုင်း (Parts) ဘက်တွင် ပြားတစ်ချပ်ချင်းစီ၏ အရွယ်၊ အပေါက်နေရာ နှင့် ပြားပေါ် နေရာချပုံ (Nesting) ကို ကြည့်နိုင်သည်။',
          '"ဖြတ်နည်း" ခလုတ်ကို နှိပ်ပါက လက်သမားပေကြိုး/ထောင့်မှန်ဖြင့် ဖြတ်ရန် mm စာရင်းအတိအကျနှင့် ပြီးကြောင်း ✓ ခြစ်စရာ ရမည်။',
          'အပေါ်မှ "ZIP ထုတ်" ဖြင့် စက်ဖြတ် DXF၊ ပစ္စည်းစာရင်း နှင့် 3D STEP ဖိုင်များကို သိမ်းဆည်းနိုင်သည်။',
        ],
        svg: `
          <svg viewBox="0 0 360 175" class="guide-svg" role="img" aria-label="Sheet layout and cut guide diagram">
            <rect x="14" y="16" width="196" height="142" rx="8" fill="#f7f5ef" stroke="#888" stroke-width="1.5" />
            <rect x="24" y="26" width="84" height="122" rx="2" fill="#e8d8c3" stroke="#9a4114" stroke-width="1.5" />
            <text x="66" y="86" text-anchor="middle" font-size="9" font-weight="700" fill="#332211">ဘေး 720×560</text>
            <rect x="114" y="26" width="84" height="58" rx="2" fill="#e8d8c3" stroke="#9a4114" stroke-width="1.5" />
            <text x="156" y="58" text-anchor="middle" font-size="9" font-weight="700" fill="#332211">တံခါး 714×396</text>
            <rect x="114" y="90" width="84" height="58" rx="2" fill="#efe4d4" stroke="#9a4114" stroke-width="1.5" />
            <text x="156" y="122" text-anchor="middle" font-size="9" font-weight="700" fill="#332211">အောက်ခြေ/စင်</text>

            <rect x="224" y="16" width="122" height="66" rx="8" fill="var(--surface-inset)" stroke="var(--line-strong)" />
            <text x="285" y="38" text-anchor="middle" font-size="10" font-weight="700" fill="var(--text-strong)">ဖြတ်နည်း ✓</text>
            <text x="285" y="54" text-anchor="middle" font-size="8.5" fill="var(--muted)">mm အတိအကျ · ပေကြိုး</text>
            <text x="285" y="68" text-anchor="middle" font-size="8.5" fill="var(--accent-text)">ဖြတ်ပြီး ✓ ခြစ်ထားနိုင်</text>

            <rect x="224" y="92" width="122" height="66" rx="8" fill="var(--accent-soft)" stroke="var(--accent)" />
            <text x="285" y="114" text-anchor="middle" font-size="10" font-weight="700" fill="var(--text-strong)">ဖိုင်ထုတ်ရန်</text>
            <text x="285" y="132" text-anchor="middle" font-size="9" font-weight="700" fill="var(--accent-text)">DXF · ZIP · STEP</text>
            <text x="285" y="147" text-anchor="middle" font-size="8" fill="var(--muted)">JSON သိမ်း/ပြန်ဖွင့်</text>
          </svg>
        `,
      },
    ],
  },
};

class BeginnerGuideModal {
  constructor() {
    this.activeTab = 'basics';
    this.guideLang = null;
    this._modal = null;
    this._returnFocus = null;
    this._onKey = this._handleKey.bind(this);
  }

  open(tabId = 'basics') {
    this.activeTab = tabId || 'basics';
    this.guideLang = window.CabinetI18n?.lang === 'my' ? 'my' : 'en';
    this._returnFocus = document.activeElement;
    this._render();
  }

  close() {
    if (!this._modal) return;
    document.removeEventListener('keydown', this._onKey);
    this._modal.remove();
    this._modal = null;
    this._returnFocus?.focus?.({ preventScroll: true });
  }

  _handleKey(e) {
    if (e.key === 'Escape') {
      e.preventDefault();
      this.close();
    }
  }

  _render() {
    if (this._modal) this._modal.remove();
    const modal = document.createElement('div');
    modal.id = 'guide-modal-backdrop';
    modal.className = 'modal-backdrop';
    modal.setAttribute('data-i18n-skip', '');

    const card = document.createElement('div');
    card.className = 'modal-card guide-card';
    card.setAttribute('role', 'dialog');
    card.setAttribute('aria-modal', 'true');

    modal.appendChild(card);
    modal.addEventListener('click', (e) => {
      if (e.target === modal) this.close();
    });
    document.body.appendChild(modal);
    this._modal = modal;
    document.addEventListener('keydown', this._onKey);
    this._updateCard(card);
    card.querySelector('.modal-close')?.focus();
  }

  _updateCard(card) {
    const lang = this.guideLang || (window.CabinetI18n?.lang === 'my' ? 'my' : 'en');
    const L = GUIDE_DATA[lang] || GUIDE_DATA.en;
    const current = L.tabs.find(t => t.id === this.activeTab) || L.tabs[0];
    this.activeTab = current.id;
    card.setAttribute('aria-label', L.title);

    card.innerHTML = `
      <div class="modal-head guide-head">
        <div>
          <h4>${L.title}</h4>
          <p>${L.subtitle}</p>
        </div>
        <div class="guide-head-actions">
          <div class="guide-lang-switch" role="group" aria-label="Guide language">
            <button type="button" class="${lang === 'en' ? 'active' : ''}" data-guide-lang="en">EN</button>
            <button type="button" class="${lang === 'my' ? 'active' : ''}" data-guide-lang="my">မြန်မာ</button>
          </div>
          <button type="button" class="modal-close" data-guide-close aria-label="${L.close}">
            <i class="fa-solid fa-xmark" aria-hidden="true"></i>
          </button>
        </div>
      </div>

      <div class="guide-tabs" role="tablist">
        ${L.tabs.map(t => `
          <button type="button" role="tab" aria-selected="${t.id === current.id}" data-guide-tab="${t.id}">
            <i class="fa-solid ${t.icon}" aria-hidden="true"></i>
            <span>${t.label}</span>
          </button>
        `).join('')}
      </div>

      <div class="guide-body">
        <div class="guide-visual">${current.svg}</div>
        <div class="guide-copy">
          <h3>${current.heading}</h3>
          <p class="guide-lead">${current.lead}</p>
          <ol class="guide-steps">
            ${current.steps.map(step => `<li>${step}</li>`).join('')}
          </ol>
        </div>
      </div>
    `;

    card.querySelector('[data-guide-close]')?.addEventListener('click', () => this.close());
    for (const btn of card.querySelectorAll('[data-guide-tab]')) {
      btn.addEventListener('click', () => {
        this.activeTab = btn.dataset.guideTab;
        this._updateCard(card);
      });
    }
    for (const btn of card.querySelectorAll('[data-guide-lang]')) {
      btn.addEventListener('click', () => {
        this.guideLang = btn.dataset.guideLang;
        this._updateCard(card);
      });
    }
  }
}

const guide = new BeginnerGuideModal();

export function openUserGuide(tabId = 'basics') {
  guide.open(tabId);
}

if (typeof globalThis.window !== 'undefined') {
  globalThis.window.CabinetGuide = {
    open: openUserGuide,
  };
}
