/*
 * One object per recognition. Add new records by stage; university entries also use
 * category: programming | project. Each `media` item is a linked display image.
 * Add group/event photos to the same record's media array when they become available.
 * stage: high-school | university | graduate
 */
window.awardsData = [
  {
    id: 'high-school-principals-award', stage: 'high-school', year: '2019',
    title: { zh: '校長獎畢業', en: 'Graduated with the Principal’s Award' },
    result: { zh: '臺中市立沙鹿工業高級中等學校', en: 'Taichung Municipal Shalu Industrial High School' },
    media: [
      { image: 'assets/images/shalu-high-school-photo.webp', original: 'assets/images/shalu-high-school-photo.webp', kind: 'photo', alt: { zh: '沙鹿高工畢業典禮合照', en: 'Graduation ceremony group photo at Shalu Industrial High School' }, openLabel: { zh: '開啟高中畢業合照原圖', en: 'Open the original high-school graduation photo' } }
    ]
  },
  {
    id: 'icpc-asia-taipei-2021', stage: 'university', category: 'programming', year: '2021',
    title: { zh: 'ICPC Asia Taipei Regional', en: 'ICPC Asia Taipei Regional' },
    result: { zh: '銅牌', en: 'Bronze Medal' },
    media: [
      { image: 'assets/awards/大學/程式競賽/ICPC/icpc銅牌獎.jpg', original: 'assets/awards/大學/程式競賽/ICPC/icpc銅牌獎.jpg', kind: 'certificate', alt: { zh: 'ICPC Asia Taipei Regional 銅牌獎狀', en: 'ICPC Asia Taipei Regional Bronze Medal certificate' }, openLabel: { zh: '開啟 ICPC 銅牌獎狀原圖', en: 'Open the original ICPC Bronze Medal certificate' } },
      // Add future team/venue photos here; multiple items display together in the card.
    ]
  },
  {
    id: 'campus-innovation-2022', stage: 'university', category: 'project', year: '2022',
    title: { zh: '校園創意發想提案競賽', en: 'Campus Innovation Proposal Competition' },
    result: { zh: '特優獎', en: 'Special Excellence Award' },
    media: [
      { image: 'assets/awards/previews/university-campus-innovation.jpg', original: 'assets/awards/大學/專題競賽/校園創意發想提案競賽特優獎狀.pdf', kind: 'certificate', alt: { zh: '國立高雄科技大學校園創意發想提案競賽特優獎狀', en: 'Special Excellence certificate, NKUST Campus Innovation Proposal Competition' }, openLabel: { zh: '開啟校園創意發想競賽獎狀 PDF 原件', en: 'Open the original campus innovation award certificate PDF' } }
    ]
  },
  {
    id: 'college-project-2022', stage: 'university', category: 'project', year: '2022',
    title: { zh: '電資學院專題競賽', en: 'College of Electrical Engineering and Computer Science Project Competition' },
    result: { zh: '資通訊組佳作', en: 'Honorable Mention · ICT Group' },
    media: [
      { image: 'assets/awards/previews/university-college-project.jpg', original: 'assets/awards/大學/專題競賽/榮譽 (競賽)_20220617_手術時間預測系統_110-2電資學院專題競賽-資通訊組佳作.pdf', kind: 'certificate', alt: { zh: '國立高雄科技大學電資學院專題競賽資通訊組佳作獎狀', en: 'Honorable Mention certificate, NKUST EECS Project Competition, ICT Group' }, openLabel: { zh: '開啟電資學院專題競賽獎狀 PDF 原件', en: 'Open the original college project award certificate PDF' } }
    ]
  },
  {
    id: 'ict-innovation-2022', stage: 'university', category: 'project', year: '2022',
    title: { zh: '第 27 屆大專校院資訊應用服務創新競賽', en: '27th International ICT Innovative Services Awards' },
    result: { zh: '佳作', en: 'Excellent Work' },
    media: [
      { image: 'assets/awards/previews/university-ict-innovation.jpg', original: 'assets/awards/大學/專題競賽/第27屆大專校院資訊應用服務創新競賽佳作.pdf', kind: 'certificate', alt: { zh: '第 27 屆大專校院資訊應用服務創新競賽佳作獎狀', en: 'Excellent Work certificate, 27th International ICT Innovative Services Awards' }, openLabel: { zh: '開啟資訊應用服務創新競賽獎狀 PDF 原件', en: 'Open the original ICT Innovative Services award certificate PDF' } }
    ]
  },
  {
    id: 'department-project-2022', stage: 'university', category: 'project', year: '2022',
    title: { zh: '電腦與通訊工程系專題競賽', en: 'Department of Computer and Communication Engineering Project Competition' },
    result: { zh: '第二名', en: 'Second Place' },
    media: [
      { image: 'assets/awards/previews/university-department-project.jpg', original: 'assets/awards/大學/專題競賽/系專題第二名獎狀.pdf', kind: 'certificate', alt: { zh: '國立高雄科技大學電腦與通訊工程系專題競賽第二名獎狀', en: 'Second Place certificate, NKUST Department Project Competition' }, openLabel: { zh: '開啟系專題競賽獎狀 PDF 原件', en: 'Open the original department project award certificate PDF' } }
    ]
  },
  {
    id: 'interdisciplinary-competition-2022', stage: 'university', category: 'project', year: '2022',
    title: { zh: '全國大專校院智慧創新暨跨域整合創作競賽', en: 'National Intelligent Innovation and Interdisciplinary Creation Contest' },
    result: { zh: '值得注目獎', en: 'Noteworthy Award' },
    media: [
      { image: 'assets/awards/previews/university-interdisciplinary.jpg', original: 'assets/awards/大學/專題競賽/跨域整合競賽_40292_值得注目獎.PDF', kind: 'certificate', alt: { zh: '全國大專校院智慧創新暨跨域整合創作競賽值得注目獎獎狀', en: 'Noteworthy Award certificate, National Intelligent Innovation and Interdisciplinary Creation Contest' }, openLabel: { zh: '開啟跨域整合競賽獎狀 PDF 原件', en: 'Open the original interdisciplinary contest award certificate PDF' } }
    ]
  },
  {
    id: 'aicup-model-bronze-2024', stage: 'graduate', year: '2024',
    title: { zh: '教育部 2024 AI CUP', en: 'Ministry of Education · 2024 AI CUP' },
    result: { zh: '模型組・銅牌／第三名', en: 'Model Development Session · Bronze / Third Place' },
    media: [
      { image: 'assets/awards/previews/graduate-aicup-bronze.jpg', original: 'assets/awards/academic/aicup-bronze-certificate-public.jpg', kind: 'award-photo', alt: { zh: '教育部 2024 AI CUP 跨相機多目標車輛追蹤競賽模型組銅牌獎狀', en: 'Ministry of Education 2024 AI CUP cross-camera multi-target vehicle tracking Bronze certificate, Model Development Session' }, openLabel: { zh: '開啟已遮蔽識別字號的 AI CUP 銅牌獎狀', en: 'Open the AI CUP Bronze certificate with its identifier redacted' } }
    ]
  }
];
