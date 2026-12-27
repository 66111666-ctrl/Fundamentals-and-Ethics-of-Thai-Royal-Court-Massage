import type {
  BilingualText,
  BreathCountItem,
  EtiquetteCardData,
  LineSequenceStep,
  NavItem,
  PreparationPose,
  PressureLevel,
  RhythmPhase,
  SafetyItem,
} from '../types';

export const DEMO_VIDEO_SOURCE_URL = 'https://youtu.be/rHFNLhg4-1s?si=80zR6EIURAuSv_dx';

export const SITE_TEXT = {
  brandShort: {
    th: 'นวดไทยราชสำนัก',
    en: 'Royal Court Massage',
  },
  title: {
    th: 'ความรู้พื้นฐานและจรรยาบรรณผู้นวดตามระเบียบแบบแผนในราชสำนัก',
    en: 'Fundamentals and Ethics of Thai Royal Court Massage',
  },
  heroKicker: {
    th: 'สื่อการเรียนรู้ 2 ภาษา · ไทย / อังกฤษ',
    en: 'Bilingual Learning Guide · Thai / English',
  },
  heroDescription: {
    th: 'รวบรวมเนื้อหาสำคัญตามเอกสาร “เรื่องระเบียบ และวิธีการนวดในราชสำนัก” ตั้งแต่จรรยาบรรณผู้นวด ข้อห้าม ข้อควรระวัง การจัดท่าทาง หลักการใช้แรงและระยะเวลา ตลอดจนลำดับการนวดแนวเส้นพื้นฐาน 8 ขั้นตอน และวิดีโอสาธิต',
    en: 'Compiled from the reference text on Thai Royal Court massage rules and methods, covering therapist etiquette, contraindications and precautions, posture preparation, pressure and timing, the 8-step basic line sequence, and a demonstration video.',
  },
  startButton: {
    th: 'เริ่มเรียนรู้',
    en: 'Start learning',
  },
  heroPortraitLabel: {
    th: 'ภาพที่ 1 · อาจารย์หมอณรงค์สักข์ บุญรัตนหิรัญ',
    en: 'Figure 1 · Ajarn Narongsak Boonratanahiran',
  },
  heroSecondaryImageLabel: {
    th: 'ภาพที่ 5 · ท่าหนุมานถวายแหวน',
    en: 'Figure 5 · Hanuman offering the ring',
  },
  heroSummaryItems: [
    {
      label: { th: '6 หัวข้อหลัก', en: '6 Core Topics' },
      sub: { th: 'เรียนรู้ตามลำดับแบบแผน', en: 'Structured reference sequence' },
    },
    {
      label: { th: '18 ภาพประกอบ', en: '18 Reference Figures' },
      sub: { th: 'จากเอกสารต้นฉบับครบถ้วน', en: 'Complete from original document' },
    },
    {
      label: { th: '8 ขั้นตอนพื้นฐาน', en: '8 Basic Line Steps' },
      sub: { th: 'ท่านอนหงาย และท่าตะแคง', en: 'Supine and side-lying' },
    },
  ],
  menuToggleOpen: { th: 'เปิดเมนูนำทาง', en: 'Open navigation menu' },
  menuToggleClose: { th: 'ปิดเมนูนำทาง', en: 'Close navigation menu' },
  backToTop: { th: 'กลับขึ้นด้านบน', en: 'Back to top' },
  footerNote: {
    th: 'อ้างอิงเนื้อหาและภาพประกอบจากเอกสาร “ความรู้พื้นฐาน และจรรยาบรรณผู้นวดตามระเบียบแบบแผนในราชสำนัก”',
    en: 'Content and figures referenced from the document “Fundamentals and Ethics of Thai Royal Court Massage”.',
  },
  footerScopeNote: {
    th: 'สื่อการเรียนรู้เพื่อการศึกษาเท่านั้น',
    en: 'Educational learning resource only',
  },
} satisfies Record<string, unknown>;

export const NAV_ITEMS: NavItem[] = [
  { id: 'etiquette', label: { th: 'มารยาทผู้นวด', en: 'Etiquette' } },
  { id: 'safety', label: { th: 'ข้อห้าม/ระวัง', en: 'Safety' } },
  { id: 'preparation', label: { th: 'เตรียมพร้อม', en: 'Preparation' } },
  { id: 'pressure', label: { th: 'แรง/เวลา', en: 'Pressure' } },
  { id: 'sequence', label: { th: 'ลำดับเส้น', en: 'Sequence' } },
  { id: 'video', label: { th: 'วิดีโอสาธิต', en: 'Video' } },
];

export const SECTION_HEADERS: Record<
  'etiquette' | 'safety' | 'preparation' | 'pressure' | 'sequence' | 'video',
  { number: string; title: BilingualText; subtitle: BilingualText }
> = {
  etiquette: {
    number: '01',
    title: { th: 'มารยาทของผู้นวด', en: 'Therapist Etiquette' },
    subtitle: {
      th: 'คลิกที่การ์ดแต่ละใบเพื่อพลิกอ่านรายละเอียดตามระเบียบแบบแผนในราชสำนัก',
      en: 'Select each card to flip and read the details according to Royal Court tradition.',
    },
  },
  safety: {
    number: '02',
    title: { th: 'ข้อห้ามและข้อควรระวัง', en: 'Contraindications and Precautions' },
    subtitle: {
      th: 'สลับแท็บเพื่อศึกษาภาวะที่เป็นข้อห้ามและข้อควรระวังในการทำหัตถบำบัด',
      en: 'Switch between tabs to review contraindications and precautions for treatment.',
    },
  },
  preparation: {
    number: '03',
    title: { th: 'การเตรียมความพร้อม', en: 'Preparation' },
    subtitle: {
      th: 'เลือกชมแกลเลอรีภาพการจัดท่าทางสำหรับผู้นวดและผู้รับการนวด',
      en: 'Browse the interactive gallery of positions for both the therapist and the receiver.',
    },
  },
  pressure: {
    number: '04',
    title: { th: 'การใช้แรงและระยะเวลา', en: 'Pressure and Timing' },
    subtitle: {
      th: 'อินโฟกราฟิกสรุปหลักการจัดองศาการวางมือ การแต่งรสมือ จังหวะ ระดับแรง และคาบการกด',
      en: 'Infographic summarizing posture alignment, "Tang rot mue", rhythm, pressure levels, and breath counts.',
    },
  },
  sequence: {
    number: '05',
    title: { th: 'ลำดับการนวดแนวเส้นพื้นฐาน', en: 'Basic Line Sequence' },
    subtitle: {
      th: 'กดเลือกขั้นตอนที่ 1–8 เพื่อศึกษาภาพแนวเส้นและลำดับการนวดท่านอนหงายและท่าตะแคง',
      en: 'Step through stages 1–8 to study each line diagram for supine and side-lying sequences.',
    },
  },
  video: {
    number: '06',
    title: { th: 'วิดีโอสาธิต', en: 'Demonstration Video' },
    subtitle: {
      th: 'กรอบวิดีโอขนาดใหญ่สัดส่วน 4:3 (ไม่เล่นอัตโนมัติ กดเล่นเมื่อต้องการรับชม)',
      en: 'Large 4:3 video frame (autoplay disabled; press play when ready to watch).',
    },
  },
};

export const ETIQUETTE_PORTRAIT = {
  src: '/images/fig01-ajarn-narongsak.jpg',
  name: {
    th: 'อาจารย์หมอณรงค์สักข์ บุญรัตนหิรัญ',
    en: 'Ajarn Narongsak Boonratanahiran',
  },
  caption: {
    th: 'ภาพที่ 1 อาจารย์ณรงค์สักข์ บุญรัตนหิรัญ',
    en: 'Figure 1 Ajarn Narongsak Boonratanahiran',
  },
  intro: {
    th: 'ท่านอาจารย์ณรงค์สักข์ บุญรัตนหิรัญ ได้เขียน “เรื่องระเบียบ และวิธีการนวดในราชสำนัก” อันเป็นเอกลักษณ์เฉพาะตัวของการนวดไทยแบบราชสำนัก ไว้ 6 ประการ',
    en: 'Ajarn Narongsak Boonratanahiran documented “Rules and Methods of Royal Court Massage,” outlining six defining principles of Thai Royal Court massage.',
  },
};

export const ETIQUETTE_UI = {
  flipToDetail: { th: 'แตะเพื่ออ่านรายละเอียด', en: 'Select to read detail' },
  flipToFront: { th: 'แตะเพื่อกลับด้านหน้า', en: 'Select to return' },
  principleLabel: { th: 'ข้อที่', en: 'Principle' },
};

export const ETIQUETTE_CARDS: EtiquetteCardData[] = [
  {
    id: 1,
    number: '1',
    shortTitle: {
      th: 'กิริยาเรียบร้อย เดินเข่าเข้าหาผู้รับ',
      en: 'Polite manner and knee approach',
    },
    summary: {
      th: 'กิริยาเรียบร้อย เดินเข่าเข้าหาผู้รับ หน้าตรง ไม่หายใจรด',
      en: 'Polite manner; approach on the knees; face straight; never breathe onto the receiver',
    },
    detail: {
      th: 'หมอนวดไทยราชสำนัก ต้องมีกิริยามารยาทเรียบร้อย เดินเข่าเข้าหาผู้รับการนวด ไม่หายใจรดขณะทำการนวด จึงต้องหันหน้าตรงไม่ก้มหน้าจนหายใจรดผู้รับการนวด และไม่เงยหน้าจนเป็นการไม่สุภาพ ส่วนหมอนวดไทยแบบทั่วไป ก็ได้เพ่งเล็งถึงเรื่องเหล่านี้แต่มีลักษณะเป็นกันเองกับผู้รับการนวดมากกว่า บางคราวจึงดูไม่สำรวม และไม่ระมัดระวังตัวมากนัก',
      en: 'A Royal Court therapist must maintain polite manners, approach the receiver on the knees, and never breathe onto them during treatment—facing straight forward without bowing too close or tilting the head upward disrespectfully.',
    },
  },
  {
    id: 2,
    number: '2',
    shortTitle: {
      th: 'ไม่เริ่มนวดจากฝ่าเท้าถ้าไม่จำเป็น',
      en: 'Do not start at the sole',
    },
    summary: {
      th: 'ไม่เริ่มนวดจากฝ่าเท้าถ้าไม่จำเป็น',
      en: 'Do not start at the sole unless necessary',
    },
    detail: {
      th: 'หมอนวดไทยแบบราชสำนัก จะไม่เริ่มนวดจากฝ่าเท้า นอกจากจำเป็นจริง ๆ โดยมากจะเริ่มนวดตั้งแต่ใต้เข่ามาข้อเท้า หรือจากต้นขาลงมาข้อเท้า',
      en: 'A Royal Court therapist does not begin massaging at the sole of the foot unless truly necessary. Typically, treatment begins from below the knee to the ankle, or from the thigh down to the ankle.',
    },
  },
  {
    id: 3,
    number: '3',
    shortTitle: {
      th: 'ใช้เฉพาะหัวแม่มือ ปลายนิ้ว และอุ้งมือ',
      en: 'Thumbs, fingertips and palms only',
    },
    summary: {
      th: 'ใช้เฉพาะนิ้วหัวแม่มือ ปลายนิ้ว และอุ้งมือ',
      en: 'Use only thumbs, fingertips and palms',
    },
    detail: {
      th: 'หมอนวดไทยแบบราชสำนัก จะใช้เฉพาะมือ คือ นิ้วหัวแม่มือ ปลายนิ้วอื่น และอุ้งมือในการนวดเท่านั้น ผสมกับท่าทาง องศา จังหวะในการลงน้ำหนัก',
      en: 'Only the hands are used—specifically the thumbs, fingertips, and palms—combined with proper posture, angle, and rhythm when applying pressure.',
    },
  },
  {
    id: 4,
    number: '4',
    shortTitle: {
      th: 'ผู้รับนั่ง นอนหงาย หรือตะแคง ไม่นอนคว่ำ',
      en: 'Receiver postures; never prone',
    },
    summary: {
      th: 'ผู้รับนั่ง นอนหงาย หรือตะแคง ไม่นอนคว่ำ',
      en: 'Sitting, supine or side-lying; never prone',
    },
    detail: {
      th: 'หมอนวดไทยแบบราชสำนัก ทำการนวดผู้รับการนวดซึ่งอยู่ในท่านั่ง นอนหงาย หรือนอนตะแคงเท่านั้น ไม่ให้ผู้ป่วยนอนคว่ำ',
      en: 'Royal Court massage is performed only while the receiver is sitting, lying supine (on the back), or side-lying. The receiver is never placed face down (prone).',
    },
  },
  {
    id: 5,
    number: '5',
    shortTitle: {
      th: 'ไม่ดัดงอข้อรุนแรง ไม่ใช้เท้า เข่า ศอก',
      en: 'No forceful bending or limbs',
    },
    summary: {
      th: 'ไม่ดัดงอข้อรุนแรง ไม่ใช้เท้า เข่า ศอก',
      en: 'No forceful joint bending; no feet, knees or elbows',
    },
    detail: {
      th: 'หมอนวดไทยแบบราชสำนัก ไม่ใช้การดัดงอข้อ หรือส่วนหนึ่งส่วนใดของร่างกายผู้ป่วยด้วยกำลังที่รุนแรง ไม่มีการนวดโดยใช้เท้า เข่า ข้อศอก ฯลฯ',
      en: 'Forceful bending of joints or any part of the body is prohibited, and feet, knees, or elbows are never used to perform massage.',
    },
  },
  {
    id: 6,
    number: '6',
    shortTitle: {
      th: 'ต้องรู้กายวิภาค สรีรวิทยา พยาธิวิทยา',
      en: 'Anatomy, physiology and pathology',
    },
    summary: {
      th: 'ต้องรู้กายวิภาค สรีรวิทยา พยาธิวิทยา',
      en: 'Know anatomy, physiology and pathology',
    },
    detail: {
      th: 'หมอนวดไทยแบบราชสำนัก ต้องการทำให้เกิดผลต่ออวัยวะ และเนื้อเยื่อที่อยู่ลึก ๆ โดยการเพิ่มการไหลเวียนของเลือด และเพิ่มการทำงานของเส้นประสาท ดังนั้นหมอนวดจะต้องมีความรู้ทางกายวิภาคศาสตร์ สรีระศาสตร์ และพยาธิวิทยา ฯลฯ เพื่อความปลอดภัยยิ่งขึ้น',
      en: 'Because Royal Court massage aims to affect deeper organs and tissues by enhancing blood circulation and nerve function, therapists must know anatomy, physiology, and pathology for greater safety.',
    },
  },
];

export const SAFETY_UI = {
  contraindicationsTab: { th: 'ข้อห้ามในการทำหัตถบำบัด', en: 'Contraindications' },
  precautionsTab: { th: 'ข้อควรระวังในการทำหัตถบำบัด', en: 'Precautions' },
  contraindicationsShort: { th: 'ข้อห้าม', en: 'Contraindications' },
  precautionsShort: { th: 'ข้อควรระวัง', en: 'Precautions' },
  contraindicationsIntro: {
    th: 'ภาวะที่ไม่ควรทำการนวดโดยเด็ดขาด ตามข้อห้ามในการทำหัตถบำบัด (10 ข้อ)',
    en: 'Conditions where massage must not be performed (10 contraindications).',
  },
  precautionsIntro: {
    th: 'ภาวะที่ต้องเพิ่มความระมัดระวังเป็นพิเศษในการทำหัตถบำบัด (4 ข้อ)',
    en: 'Conditions requiring extra care during treatment (4 precautions).',
  },
  itemsLabel: { th: 'รายการ', en: 'items' },
};

export const CONTRAINDICATIONS: SafetyItem[] = [
  {
    id: 'fever',
    icon: 'thermometer',
    title: { th: 'มีไข้เกิน 37°C', en: 'Fever above 37°C' },
    note: { th: 'มีไข้เกิน 37 องศาเซลเซียส', en: 'Body temperature exceeding 37°C' },
  },
  {
    id: 'infectious-fevers',
    icon: 'flame',
    title: { th: 'ไข้พิษ ไข้กาฬ อีสุกอีใส งูสวัด', en: 'Infectious fevers, chickenpox, shingles' },
    note: { th: 'เช่น อีสุกอีใส งูสวัด', en: 'Including eruptive or viral fevers' },
  },
  {
    id: 'skin-disease',
    icon: 'hand',
    title: { th: 'โรคผิวหนังติดต่อ', en: 'Contagious skin disease' },
    note: { th: 'โรคผิวหนังที่มีการติดต่อ', en: 'Transmissible skin conditions' },
  },
  {
    id: 'communicable',
    icon: 'shield-alert',
    title: { th: 'โรคติดต่อ เช่น วัณโรค', en: 'Communicable disease such as TB' },
    note: { th: 'เช่น วัณโรค', en: 'e.g. tuberculosis' },
  },
  {
    id: 'appendicitis',
    icon: 'activity',
    title: { th: 'ไส้ติ่งอักเสบ', en: 'Appendicitis' },
  },
  {
    id: 'fracture',
    icon: 'bone',
    title: { th: 'กระดูกแตกหักที่ยังไม่ติด', en: 'Unhealed fracture' },
    note: { th: 'กระดูกแตก หัก ปริ ร้าว ที่ยังไม่ติด', en: 'Unhealed bone crack or break' },
  },
  {
    id: 'hypertension',
    icon: 'heart-pulse',
    title: { th: 'ความดันเกิน 140/90 mmHg', en: 'Blood pressure above 140/90 mmHg' },
    note: { th: 'ผู้ที่มีความดันโลหิตสูงเกิน 140/90 มิลลิเมตรปรอท', en: 'High blood pressure exceeding 140/90' },
  },
  {
    id: 'inflammation',
    icon: 'alert-circle',
    title: { th: 'อักเสบทั่วร่างกาย', en: 'Systemic inflammation' },
    note: { th: 'ภาวะที่มีอาการอักเสบทั่วระบบของร่างกาย', en: 'Widespread systemic inflammatory condition' },
  },
  {
    id: 'pregnancy',
    icon: 'baby',
    title: { th: 'สตรีมีครรภ์', en: 'Pregnancy' },
  },
  {
    id: 'prosthesis',
    icon: 'wrench',
    title: { th: 'ใส่อวัยวะเทียมหลังผ่าตัดกระดูก', en: 'Prosthesis after bone surgery' },
    note: { th: 'ผู้ที่ใส่อวัยวะเทียมหลังผ่าตัดกระดูก', en: 'Surgical orthopedic implant/prosthesis' },
  },
];

export const PRECAUTIONS: SafetyItem[] = [
  {
    id: 'loose-joints',
    icon: 'move',
    title: { th: 'ข้อต่อหลวม', en: 'Loose joints' },
    note: { th: 'ผู้ที่มีภาวะข้อต่อหลวม', en: 'Individuals with joint laxity' },
  },
  {
    id: 'elderly-chronic',
    icon: 'user-round',
    title: { th: 'ผู้สูงอายุมีโรคประจำตัว', en: 'Older people with chronic disease' },
    note: { th: 'เช่น เบาหวาน ความดันโลหิตสูง เป็นต้น', en: 'e.g. diabetes, high blood pressure' },
  },
  {
    id: 'full-meal',
    icon: 'utensils',
    title: { th: 'ไม่นวดเมื่อเพิ่งอิ่ม', en: 'Not right after a full meal' },
    note: { th: 'ไม่ควรนวดผู้ที่รับประทานอาหารอิ่มใหม่ ๆ', en: 'Avoid massaging right after eating' },
  },
  {
    id: 'bruise-inflammation',
    icon: 'alert-triangle',
    title: { th: 'ไม่ให้ฟกช้ำเพิ่มหรืออักเสบซ้ำ', en: 'Avoid worsening bruises or re-inflammation' },
    note: { th: 'ไม่ควรให้เกิดการฟกช้ำมากขึ้น หรือมีอาการอักเสบซ้ำซ้อน', en: 'Prevent additional bruising or recurrent inflammation' },
  },
];

export const PREPARATION_UI = {
  principleHeading: { th: 'หลักการจัดท่าทางระหว่างการนวด', en: 'Core Positioning Principle' },
  principleText: {
    th: 'ท่าเหมาะสม ผ่อนคลาย ตรงกับบริเวณที่นวด',
    en: 'Suitable, relaxed positions matched to the area being treated',
  },
  principleBullets: {
    th: [
      'ผู้รับการนวดและผู้นวดต้องอยู่ในท่าที่เหมาะสม',
      'ผ่อนคลาย ไม่เกร็ง',
      'จัดตำแหน่งให้สอดคล้องกับบริเวณที่ต้องการนวด',
      'ตัวอย่างการจัดท่านวดขา ผู้ป่วยอยู่ในท่านั่งห้อยขา ส่วนผู้นวดอยู่ในท่าหกสูง หกกลาง หกต่ำ',
    ],
    en: [
      'Both receiver and therapist must be in suitable positions',
      'Relaxed and free of tension',
      'Positioned to match the specific area being treated',
      'Example for leg massage: receiver sits with legs down while therapist uses high, middle, or low standing lunge',
    ],
  },
  therapistTab: { th: 'ท่าผู้นวด', en: 'Therapist' },
  receiverTab: { th: 'ท่าผู้รับ', en: 'Receiver' },
  selectPoseHint: { th: 'เลือกท่าทางเพื่อชมภาพขยาย', en: 'Select a posture to inspect' },
};

export const PREPARATION_POSES: PreparationPose[] = [
  {
    id: 'side-sitting',
    category: 'therapist',
    figureNumber: 2,
    name: { th: 'พับเพียบ', en: 'Side-sitting' },
    caption: {
      th: 'ภาพที่ 2 แสดงภาพตัวอย่างการนวดในท่านั่งพับเพียบ',
      en: 'Figure 2 Example of massage in the side-sitting posture',
    },
    images: [
      {
        src: '/images/fig02-side-sitting.jpg',
        alt: {
          th: 'ตัวอย่างการนวดในท่านั่งพับเพียบ',
          en: 'Therapist seated in side-sitting posture beside a supine receiver',
        },
      },
    ],
  },
  {
    id: 'double-kneeling',
    category: 'therapist',
    figureNumber: 3,
    name: { th: 'คุกเข่าคู่', en: 'Double kneeling' },
    caption: {
      th: 'ภาพที่ 3 แสดงภาพตัวอย่างการนวดในท่านั่งคุกเข่าคู่',
      en: 'Figure 3 Example of massage in the double kneeling posture',
    },
    images: [
      {
        src: '/images/fig03-double-kneeling.jpg',
        alt: {
          th: 'ตัวอย่างการนวดในท่านั่งคุกเข่าคู่',
          en: 'Therapist in double kneeling posture beside a side-lying receiver',
        },
      },
    ],
  },
  {
    id: 'phrom-si-na',
    category: 'therapist',
    figureNumber: 4,
    name: { th: 'พรหมสี่หน้า', en: 'Phrom Si Na (four-faced Brahma)' },
    caption: {
      th: 'ภาพที่ 4 แสดงภาพตัวอย่างการนวดในท่าพรหมสี่หน้า',
      en: 'Figure 4 Example of massage in the Phrom Si Na (four-faced Brahma) posture',
    },
    images: [
      {
        src: '/images/fig04-phrom-si-na.jpg',
        alt: {
          th: 'ตัวอย่างการนวดในท่าพรหมสี่หน้า',
          en: 'Therapist demonstrating the Phrom Si Na posture',
        },
      },
    ],
  },
  {
    id: 'hanuman',
    category: 'therapist',
    figureNumber: 5,
    name: { th: 'หนุมานถวายแหวน', en: 'Hanuman offering the ring' },
    caption: {
      th: 'ภาพที่ 5 แสดงภาพตัวอย่างการนวดในท่าหนุมานถวายแหวน',
      en: 'Figure 5 Example of massage in the Hanuman offering the ring posture',
    },
    images: [
      {
        src: '/images/fig05-hanuman-1.jpg',
        subLabel: { th: 'ระดับต่ำ', en: 'Lower reach' },
        alt: {
          th: 'ท่าหนุมานถวายแหวน ระดับต่ำ',
          en: 'Hanuman offering the ring posture, lower position',
        },
      },
      {
        src: '/images/fig05-hanuman-2.jpg',
        subLabel: { th: 'ระดับกลาง', en: 'Middle reach' },
        alt: {
          th: 'ท่าหนุมานถวายแหวน ระดับกลาง',
          en: 'Hanuman offering the ring posture, middle position',
        },
      },
      {
        src: '/images/fig05-hanuman-3.jpg',
        subLabel: { th: 'ระดับสูง', en: 'Upper reach' },
        alt: {
          th: 'ท่าหนุมานถวายแหวน ระดับสูง',
          en: 'Hanuman offering the ring posture, upper position',
        },
      },
    ],
  },
  {
    id: 'standing-lunge',
    category: 'therapist',
    figureNumber: 6,
    name: { th: 'หกสูง หกกลาง หกต่ำ', en: 'High, middle and low standing lunge' },
    caption: {
      th: 'ภาพที่ 6 แสดงภาพตัวอย่างการนวดในท่าหกสูง หกกลาง หกต่ำ',
      en: 'Figure 6 Example of massage in high, middle and low standing lunge postures',
    },
    images: [
      {
        src: '/images/fig06-lunge-high.jpg',
        subLabel: { th: '1. หกสูง', en: '1. High lunge' },
        alt: {
          th: 'ท่าหกสูง',
          en: 'High standing lunge posture',
        },
      },
      {
        src: '/images/fig06-lunge-middle.jpg',
        subLabel: { th: '2. หกกลาง', en: '2. Middle lunge' },
        alt: {
          th: 'ท่าหกกลาง',
          en: 'Middle standing lunge posture',
        },
      },
      {
        src: '/images/fig06-lunge-low.jpg',
        subLabel: { th: '3. หกต่ำ', en: '3. Low lunge' },
        alt: {
          th: 'ท่าหกต่ำ',
          en: 'Low standing lunge posture',
        },
      },
    ],
  },
  {
    id: 'supine',
    category: 'receiver',
    figureNumber: 7,
    name: { th: 'นอนหงาย', en: 'Supine' },
    caption: {
      th: 'ภาพที่ 7 แสดงภาพตัวอย่างท่านอนหงาย',
      en: 'Figure 7 Example of the supine position',
    },
    images: [
      {
        src: '/images/fig07-supine.jpg',
        alt: {
          th: 'ตัวอย่างท่านอนหงายของผู้รับการนวด',
          en: 'Receiver lying in the supine position',
        },
      },
    ],
  },
  {
    id: 'side-lying-90',
    category: 'receiver',
    figureNumber: 8,
    name: { th: 'ตะแคงงอเข่า 90°', en: 'Side-lying, knee bent 90°' },
    caption: {
      th: 'ภาพที่ 8 แสดงภาพตัวอย่างท่านอนตะแคงงอเข่า 90 องศา',
      en: 'Figure 8 Example of side-lying position with knee bent 90° (both left and right)',
    },
    images: [
      {
        src: '/images/fig08-side-lying-90.jpg',
        alt: {
          th: 'ตัวอย่างท่านอนตะแคงงอเข่า 90 องศา',
          en: 'Receiver in side-lying posture with upper knee bent at 90 degrees',
        },
      },
    ],
  },
  {
    id: 'cross-legged',
    category: 'receiver',
    figureNumber: 9,
    name: { th: 'ขัดสมาธิ', en: 'Cross-legged' },
    caption: {
      th: 'ภาพที่ 9 แสดงภาพตัวอย่างท่านั่งขัดสมาธิ',
      en: 'Figure 9 Example of the cross-legged sitting position',
    },
    images: [
      {
        src: '/images/fig09-cross-legged.jpg',
        alt: {
          th: 'ตัวอย่างท่านั่งขัดสมาธิของผู้รับการนวด',
          en: 'Receiver seated cross-legged',
        },
      },
    ],
  },
  {
    id: 'sitting-legs-down',
    category: 'receiver',
    figureNumber: 10,
    name: { th: 'นั่งห้อยเท้า', en: 'Sitting with legs down' },
    caption: {
      th: 'ภาพที่ 10 แสดงภาพตัวอย่างท่านั่งห้อยเท้า',
      en: 'Figure 10 Example of sitting with legs down',
    },
    images: [
      {
        src: '/images/fig10-sitting-legs-down.jpg',
        alt: {
          th: 'ตัวอย่างท่านั่งห้อยเท้าของผู้รับการนวด',
          en: 'Receiver seated with legs hanging down',
        },
      },
    ],
  },
];

export const PRESSURE_UI = {
  postureLabel: { th: 'การจัดวางท่าทางและองศา', en: 'Alignment & Angle' },
  postureHeadline: { th: 'แขนตึง หน้าตรง องศาได้', en: 'Straight arms, face forward, correct angle' },
  postureDesc: {
    th: 'การจัดท่านวดของผู้นวดให้เหมาะกับตำแหน่งและองศาของผู้ถูกนวด เพื่อให้ตำแหน่งกดลงตรงตามจุด และมีน้ำหนักเพียงพอ',
    en: 'Position the therapist to match the receiver’s angle so pressure presses directly onto the point with adequate weight.',
  },
  tangRotMueLabel: { th: 'หลักขนาดแรงและระยะเวลา', en: 'Force & Duration Principle' },
  tangRotMueHeadline: {
    th: 'แต่งรสมือ: เริ่มเบาแล้วค่อยเพิ่ม สม่ำเสมอ',
    en: '"Tang rot mue": adjust to each person; start gently, increase gradually, keep even',
  },
  tangRotMueDesc: {
    th: 'พิจารณาให้เหมาะสมกับผู้รับการนวดเป็นราย ๆ ไป โดยเริ่มนวดจากเบา ๆ ในตอนแรกก่อน แล้วจึงค่อยเพิ่มแรงขึ้นเป็นลำดับ และต้องนวดด้วยแรงสม่ำเสมอเท่ากันในแต่ละจุดโดยตลอด',
    en: 'Adapt pressure individually for each receiver: begin lightly, gradually increase force, and maintain even pressure throughout every point.',
  },
  rhythmHeading: { th: 'จังหวะการลงน้ำหนัก 3 ขั้นตอน', en: '3-Phase Pressure Rhythm' },
  pressureHeading: { th: 'ขนาดแรงที่ใช้กด 3 ระดับ', en: '3 Pressure Levels' },
  timingHeading: { th: 'ระยะเวลาในการกด (คาบ)', en: 'Breath Count Duration' },
  timingSubnote: {
    th: 'การกำหนดลมหายใจ สั้น หรือยาว ในขณะที่กดจุด',
    en: 'Controlling short or long breath counts while holding each point',
  },
};

export const RHYTHM_PHASES: RhythmPhase[] = [
  {
    id: 'ease',
    title: { th: 'หน่วง', en: 'Ease in (light)' },
    subtitle: { th: 'ขั้นตอนที่ 1', en: 'Phase 1' },
    description: {
      th: 'การลงน้ำหนักเบา เพื่อกระตุ้นให้กล้ามเนื้อรู้ตัวไม่เกร็งกับการนวด',
      en: 'Apply light weight so the muscle senses contact and stays relaxed without tensing.',
    },
    relativeDepth: 32,
  },
  {
    id: 'emphasize',
    title: { th: 'เน้น', en: 'Emphasize (add weight)' },
    subtitle: { th: 'ขั้นตอนที่ 2', en: 'Phase 2' },
    description: {
      th: 'การลงน้ำหนักเพิ่มขึ้นบนตำแหน่งที่ต้องการกด',
      en: 'Gradually add weight onto the exact target point.',
    },
    relativeDepth: 68,
  },
  {
    id: 'hold',
    title: { th: 'นิ่ง', en: 'Hold (firm and still)' },
    subtitle: { th: 'ขั้นตอนที่ 3', en: 'Phase 3' },
    description: {
      th: 'การลงน้ำหนักมาก และกดนิ่งไว้พร้อมกำหนดลมหายใจ สั้น–ยาว ตามต้องการ',
      en: 'Maintain firm, steady pressure while holding a short or long breath count as needed.',
    },
    relativeDepth: 100,
  },
];

export const PRESSURE_LEVELS: PressureLevel[] = [
  {
    id: 'light',
    percent: 50,
    label: { th: 'ขนาดเบา · 50%', en: 'Light · 50%' },
    detail: {
      th: 'เทียบได้เท่ากับแรง 50% ของผู้นวด',
      en: 'Equivalent to 50% of the therapist’s force',
    },
  },
  {
    id: 'medium',
    percent: 70,
    label: { th: 'ขนาดกลาง · 70%', en: 'Medium · 70%' },
    detail: {
      th: 'เทียบได้เท่ากับแรง 70% ของผู้นวด',
      en: 'Equivalent to 70% of the therapist’s force',
    },
  },
  {
    id: 'heavy',
    percent: 90,
    label: { th: 'ขนาดหนัก · 90%', en: 'Heavy · 90%' },
    detail: {
      th: 'เทียบได้เท่ากับแรง 90% ของผู้นวด',
      en: 'Equivalent to 90% of the therapist’s force',
    },
  },
];

export const BREATH_COUNTS: BreathCountItem[] = [
  {
    id: 'short',
    name: { th: 'คาบน้อย', en: 'Short breath count' },
    seconds: '10–15',
    unit: { th: 'วินาที', en: 'seconds' },
    usage: { th: 'ใช้นวดพื้นฐาน', en: 'Basic lines' },
    description: {
      th: 'ระยะเวลาในการกด โดยกำหนดลมหายใจระยะสั้นของผู้นวด ใช้กับการนวดพื้นฐานต่าง ๆ',
      en: 'A short breath count held while pressing basic massage lines.',
    },
    maxBarPercent: 34,
  },
  {
    id: 'long',
    name: { th: 'คาบใหญ่', en: 'Long breath count' },
    seconds: '30–45',
    unit: { th: 'วินาที', en: 'seconds' },
    usage: { th: 'ใช้เปิดประตูลม', en: 'Opening the wind gate' },
    description: {
      th: 'ระยะเวลาในการกด โดยกำหนดลมหายใจระยะยาวของผู้นวด ใช้กับการเปิดประตูลม',
      en: 'A long breath count held while opening the wind gate.',
    },
    maxBarPercent: 100,
  },
];

export const SEQUENCE_UI = {
  supineLabel: {
    th: 'ท่านอนหงาย · เริ่มข้างซ้าย: ขา → แขนใน → แขนนอก แล้วเปลี่ยนข้าง',
    en: 'Supine · left side first: leg → inner arm → outer arm, then switch sides',
  },
  sidelyingLabel: {
    th: 'ท่าตะแคง · หันทางขวาก่อน: ขานอก → ขาใน → หลัง → บ่า → โค้งคอ',
    en: 'Side-lying · turn to the right first: outer leg → inner leg → back → shoulder → neck',
  },
  supineShort: { th: 'ท่านอนหงาย (เริ่มข้างซ้าย)', en: 'Supine (left side first)' },
  sidelyingShort: { th: 'ท่าตะแคง (หันทางขวาก่อน)', en: 'Side-lying (right first)' },
  stepLabel: { th: 'ขั้นตอนที่', en: 'Step' },
  ofLabel: { th: 'จาก', en: 'of' },
  prevButton: { th: 'ขั้นตอนก่อนหน้า', en: 'Previous step' },
  nextButton: { th: 'ขั้นตอนถัดไป', en: 'Next step' },
  methodHeading: { th: 'ขั้นตอนและวิธีการนวด', en: 'Method & Sequence' },
};

export const LINE_SEQUENCE_STEPS: LineSequenceStep[] = [
  {
    step: 1,
    group: 'supine',
    figureNumber: 11,
    image: '/images/fig11-step1-leg.jpg',
    title: { th: 'ขา', en: 'Leg' },
    summary: {
      th: 'ขา: จุด 1–2, แนวขาบนและล่าง, หลังเท้า, เปิดประตูลม (คาบใหญ่)',
      en: 'Leg: points 1–2, upper and lower leg lines, top of foot, wind gate (long)',
    },
    details: {
      th: [
        '1. การนวดจุดที่ 1 และจุดที่ 2',
        '2. การนวดแนวเส้นขาท่อนบน และท่อนล่าง',
        '3. การนวดแนวเส้นหลังเท้า',
        '4. การนวดเปิดประตูลม ใช้คาบใหญ่ (30–45 วินาที)',
      ],
      en: [
        '1. Press points 1 and 2',
        '2. Massage upper and lower leg lines',
        '3. Massage the top of the foot line',
        '4. Open the wind gate using a long breath count (30–45 seconds)',
      ],
    },
    caption: {
      th: 'ภาพที่ 11 แสดงแนวเส้นการนวดพื้นฐานขา และการเปิดประตูลมขา',
      en: 'Figure 11 Basic leg line sequence and leg wind gate',
    },
    timingNote: { th: 'เปิดประตูลม: คาบใหญ่ (30–45 วินาที)', en: 'Wind gate: long count (30–45 s)' },
  },
  {
    step: 2,
    group: 'supine',
    figureNumber: 12,
    image: '/images/fig12-step2-inner-arm.jpg',
    title: { th: 'แขนใน', en: 'Inner arm' },
    summary: {
      th: 'แขนใน: ส้นมือกดประตูลมกลางต้นแขน (คาบใหญ่) แล้วนิ้วโป้งคู่จากข้อพับถึงเหนือข้อมือ (คาบน้อย)',
      en: 'Inner arm: heel of hand on the mid-upper-arm wind gate, then paired thumbs from elbow crease to above wrist',
    },
    details: {
      th: [
        '1. การนวดเปิดประตูลมแขน วางส้นมือลงในจุดที่ 1 กดในลักษณะคว่ำมือ ใช้คาบใหญ่ (30–45 วินาที)',
        '2. ใช้นิ้วโป้งคู่นวดลงบนจุดที่ 2 ในลักษณะให้หัวแม่มือชี้ขึ้น นวดไล่เรียงไปตามแนวเส้นจนถึงจุดที่ 3 ใช้คาบน้อย (10–15 วินาที)',
      ],
      en: [
        '1. Open the arm wind gate: place the heel of the hand on point 1, palm facing down, using a long breath count (30–45 seconds)',
        '2. Place paired thumbs at point 2 (thumbs pointing upward) and press along the line to point 3 using a short breath count (10–15 seconds)',
      ],
    },
    caption: {
      th: 'ภาพที่ 12 แสดงแนวเส้นการนวดพื้นฐานแขนด้านใน และการเปิดประตูลมแขน',
      en: 'Figure 12 Basic inner arm line sequence and arm wind gate',
    },
    timingNote: {
      th: 'จุดที่ 1: คาบใหญ่ (30–45 วินาที) · จุดที่ 2→3: คาบน้อย (10–15 วินาที)',
      en: 'Point 1: long count (30–45 s) · Points 2→3: short count (10–15 s)',
    },
  },
  {
    step: 3,
    group: 'supine',
    figureNumber: 13,
    image: '/images/fig13-step3-outer-arm.jpg',
    title: { th: 'แขนนอก', en: 'Outer arm' },
    summary: {
      th: 'แขนนอก: จุด 1→2 คว่ำหัวแม่มือ จุด 3→4 หงายมือ (คาบน้อย)',
      en: 'Outer arm: points 1→2 thumb down, 3→4 palm up',
    },
    details: {
      th: [
        '1. วางนิ้วหัวแม่มือลงในจุดที่ 1 กดนวดในลักษณะคว่ำหัวแม่มือชี้ลง นวดไล่เรียงไปตามแนวเส้นจนถึงจุดที่ 2 ใช้คาบน้อย (10–15 วินาที)',
        '2. ใช้นิ้วโป้งคู่นวดลงในจุดที่ 3 กดนวดในลักษณะหงายมือ นิ้วหัวแม่มือชี้ขึ้น นวดไล่เรียงตามแนวเส้นจนถึงจุดที่ 4 ใช้คาบน้อย (10–15 วินาที)',
      ],
      en: [
        '1. Place the thumb at point 1 pointing downward and press along the line to point 2 using a short breath count (10–15 seconds)',
        '2. Place paired thumbs at point 3 with palms up (thumbs pointing upward) and press along the line to point 4 using a short breath count (10–15 seconds)',
      ],
    },
    caption: {
      th: 'ภาพที่ 13 แสดงแนวเส้นการนวดพื้นฐานแขนด้านนอก',
      en: 'Figure 13 Basic outer arm line sequence',
    },
    timingNote: { th: 'ใช้คาบน้อย (10–15 วินาที)', en: 'Short breath count (10–15 s)' },
  },
  {
    step: 4,
    group: 'sidelying',
    figureNumber: 14,
    image: '/images/fig14-step4-outer-leg.jpg',
    title: { th: 'ขานอก', en: 'Outer leg' },
    summary: {
      th: 'ขานอก: สะโพก 3 จุด, ต้นขา, ข้อเท้าถึงใต้เข่า',
      en: 'Outer leg: 3 hip points, thigh, ankle to below knee',
    },
    details: {
      th: [
        '1. การนวดจุดบริเวณสะโพก จุดที่ 1, 2 และ 3',
        '2. การนวดบริเวณขาท่อนบนด้านนอก จากบริเวณใต้สะโพกไปจนถึงบนเข่า',
        '3. การนวดบริเวณขาท่อนล่างด้านนอก เริ่มจากข้อเท้าจนถึงบริเวณใต้เข่า',
      ],
      en: [
        '1. Press hip points 1, 2, and 3',
        '2. Massage the outer upper thigh from below the hip to above the knee',
        '3. Massage the outer lower leg from the ankle up to below the knee',
      ],
    },
    caption: {
      th: 'ภาพที่ 14 แสดงแนวเส้นการนวดพื้นฐานขาด้านนอก',
      en: 'Figure 14 Basic outer leg line sequence',
    },
  },
  {
    step: 5,
    group: 'sidelying',
    figureNumber: 15,
    image: '/images/fig15-step5-inner-leg.jpg',
    title: { th: 'ขาใน', en: 'Inner leg' },
    summary: {
      th: 'ขาใน: นิ้วโป้งคู่จากใต้ก้นย้อยถึงตาตุ่มใน',
      en: 'Inner leg: paired thumbs from below the buttock fold to the inner ankle',
    },
    details: {
      th: [
        'การนวดขาด้านในใช้นิ้วโป้งคู่ เริ่มจากใต้ก้นย้อยประมาณ 2 นิ้วมือ ลงไปจนถึงบริเวณตาตุ่มด้านใน',
      ],
      en: [
        'Use paired thumbs along the inner leg starting about two finger-widths below the buttock fold down to the inner ankle.',
      ],
    },
    caption: {
      th: 'ภาพที่ 15 แสดงแนวเส้นการนวดพื้นฐานขาด้านใน',
      en: 'Figure 15 Basic inner leg line sequence',
    },
  },
  {
    step: 6,
    group: 'sidelying',
    figureNumber: 16,
    image: '/images/fig16-step6-back.jpg',
    title: { th: 'หลัง', en: 'Back' },
    summary: {
      th: 'หลัง: แนว L5 ถึง C7 ขึ้น 50% ลง 70% ขึ้น 90%',
      en: 'Back: L5 to C7, up 50%, down 70%, up 90%',
    },
    details: {
      th: [
        '1. เริ่มจากจุดที่ 1 (ข้างสันกระดูกสันหลังส่วนเอว L5) คว่ำมือให้นิ้วหัวแม่มือชี้ลง นวดไล่ขึ้นไปยังจุดที่ 2 (C7) ใช้แรง 50% คาบน้อย (10–15 วินาที)',
        '2. ถอยห่างจากตำแหน่งเดิมเล็กน้อยเพื่อเพิ่มน้ำหนัก กดนวดไล่ลงจากจุดที่ 2 ไปถึงจุดที่ 1 ใช้แรง 70% คาบน้อย (10–15 วินาที)',
        '3. นวดไล่ขึ้นไปยังจุดที่ 2 อีกรอบ ใช้แรง 90% คาบน้อย (10–15 วินาที)',
      ],
      en: [
        '1. Start at point 1 (beside lumbar vertebra L5) with thumbs pointing down and press upward to point 2 (C7) at 50% force, short breath count (10–15 s)',
        '2. Step slightly back to add body weight and press downward from point 2 to point 1 at 70% force, short breath count (10–15 s)',
        '3. Press upward to point 2 again at 90% force, short breath count (10–15 s)',
      ],
    },
    caption: {
      th: 'ภาพที่ 16 แสดงแนวเส้นการนวดพื้นฐานหลัง',
      en: 'Figure 16 Basic back line sequence',
    },
    timingNote: {
      th: 'ขึ้น 50% → ลง 70% → ขึ้น 90% (คาบน้อย 10–15 วินาที)',
      en: 'Up 50% → down 70% → up 90% (short count 10–15 s)',
    },
  },
  {
    step: 7,
    group: 'sidelying',
    figureNumber: 17,
    image: '/images/fig17-step7-shoulder.jpg',
    title: { th: 'บ่า', en: 'Shoulder' },
    summary: {
      th: 'บ่า: แอ่งเหนือสะบักถึง C7 ไป 50% กลับ 70% ไป 90%',
      en: 'Shoulder: above the scapular spine to C7, same three passes',
    },
    details: {
      th: [
        '1. จากจุดที่ 1 (แอ่งเหนือสันกระดูกสะบัก) ไปยังจุดที่ 2 (ชิดปุ่มกระดูกคอ C7) ใช้น้ำหนัก 50% คาบน้อย',
        '2. จากจุดที่ 2 ไปยังจุดที่ 1 ใช้น้ำหนัก 70% คาบน้อย',
        '3. จากจุดที่ 1 ไปยังจุดที่ 2 ใช้น้ำหนัก 90% คาบน้อย',
      ],
      en: [
        '1. From point 1 (above the scapular spine) to point 2 (beside C7) at 50% force, short breath count',
        '2. From point 2 back to point 1 at 70% force, short breath count',
        '3. From point 1 to point 2 at 90% force, short breath count',
      ],
    },
    caption: {
      th: 'ภาพที่ 17 แสดงแนวเส้นการนวดพื้นฐานบ่า',
      en: 'Figure 17 Basic shoulder line sequence',
    },
    timingNote: {
      th: 'ไป 50% → กลับ 70% → ไป 90% (คาบน้อย)',
      en: 'Pass 50% → return 70% → pass 90% (short count)',
    },
  },
  {
    step: 8,
    group: 'sidelying',
    figureNumber: 18,
    image: '/images/fig18-step8-neck.jpg',
    title: { th: 'โค้งคอ', en: 'Neck' },
    summary: {
      th: 'โค้งคอ: C7 ถึงใต้ฐานกะโหลก',
      en: 'Neck: C7 to the base of the skull',
    },
    details: {
      th: [
        'เริ่มต้นจากจุดที่ 1 บริเวณต้นคอส่วนนูนจากสันกระดูกสันหลังส่วนคอชิ้นที่ 7 (C7) แนวเส้นไล่ตามแนวโค้งคอขนานขึ้นไปกับแนวกระดูกสันหลังส่วนคอ จนถึงจุดที่ 2 บริเวณรอบบุ๋มใต้ฐานกะโหลก',
      ],
      en: [
        'Begin at point 1 beside the prominent cervical vertebra C7, following the neck curve parallel to the cervical spine up to point 2 in the hollow at the base of the skull.',
      ],
    },
    caption: {
      th: 'ภาพที่ 18 แสดงแนวเส้นการนวดพื้นฐานโค้งคอ',
      en: 'Figure 18 Basic neck curve line sequence',
    },
  },
];

export const VIDEO_UI = {
  frameTitle: {
    th: 'วิดีโอสาธิตการนวดไทยแบบราชสำนัก',
    en: 'Thai Royal Court Massage Demonstration Video',
  },
  note: {
    th: 'วิดีโอจะไม่เล่นโดยอัตโนมัติ กรุณากดปุ่มเล่นเพื่อรับชม',
    en: 'This video does not autoplay. Press play to begin watching.',
  },
  openExternal: {
    th: 'เปิดดูบน YouTube',
    en: 'Watch on YouTube',
  },
};
