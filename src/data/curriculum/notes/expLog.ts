import type { SubtopicNote } from '../../../types';

export const EXP_LOG_NOTES: readonly SubtopicNote[] = [
  {
    id: 'exp-powers-graphs',
    topicId: 'exp-log',
    order: 1,
    titleTh: 'เลขยกกำลังและกราฟฟังก์ชันเอกซ์โพเนนเชียล',
    titleEn: 'Exponents, Radicals & Exponential Function Graphs',
    readTimeMin: 8,
    examTrack: 'term2',
    examWeightBadgeTh: 'บทที่ 5 เทอม 2 · พื้นฐานสำคัญ ม.4',
    learningObjectivesTh: [
      'ใช้สมบัติของเลขยกกำลังที่มีเลขชี้กำลังเป็นจำนวนตรรกยะและรากที่ $n$ ในการลดรูปนิพจน์ได้อย่างแม่นยำ',
      'วิเคราะห์ลักษณะกราฟของฟังก์ชันเอกซ์โพเนนเชียล $y = a^x$ เมื่อ $a > 1$ (ฟังก์ชันเพิ่ม) และ $0 < a < 1$ (ฟังก์ชันลด)',
      'ระบุโดเมน เรนจ์ จุดผ่าน $(0, 1)$ และเส้นกำกับแนวนอน $y = 0$ รวมถึงผลของการเลื่อนกราฟได้',
    ],
    sections: [
      {
        id: 'exponent-radical-laws',
        headingTh: 'สมบัติของเลขยกกำลังและกรณฑ์ที่ $n$',
        blocks: [
          {
            type: 'paragraph',
            content:
              'ในระดับชั้น ม.4 เราขยายนิยามเลขยกกำลังจากเลขชี้กำลังจำนวนเต็มไปสู่จำนวนตรรกยะ $\\frac{m}{n}$ โดยเชื่อมโยงกับค่าหลักของรากที่ $n$ เพื่อให้สามารถจัดรูปนิพจน์และแปลงฐานให้เหมือนกันก่อนแก้สมการได้',
          },
          {
            type: 'display_math',
            latex:
              'a^m \\cdot a^n = a^{m+n},\\quad \\frac{a^m}{a^n} = a^{m-n},\\quad (a^m)^n = a^{mn},\\quad a^{-n} = \\frac{1}{a^n}',
            label: 'สมบัติพื้นฐานของเลขยกกำลัง (เมื่อ $a > 0$)',
          },
          {
            type: 'bullet_list',
            items: [
              '**เลขชี้กำลังศูนย์:** $a^0 = 1$ เมื่อ $a \\neq 0$ (ส่วน $0^0$ ไม่นิยามในระดับ ม.4)',
              '**เลขชี้กำลังจำนวนตรรกยะ:** $a^{\\frac{1}{n}} = \\sqrt[n]{a}$ และ $a^{\\frac{m}{n}} = (\\sqrt[n]{a})^m = \\sqrt[n]{a^m}$ เมื่อ $\\sqrt[n]{a} \\in \\mathbb{R}$',
              '**รากที่สองของกำลังสอง:** $\\sqrt{x^2} = |x|$ เสมอ ไม่ใช่ $x$ เช่น $\\sqrt{(-5)^2} = |-5| = 5$',
              '**การกระจายบนผลคูณและผลหาร:** $(ab)^n = a^n b^n$ และ $\\left(\\frac{a}{b}\\right)^n = \\frac{a^n}{b^n}$ แต่ห้ามกระจายบนผลบวก $(a + b)^n \\neq a^n + b^n$',
            ],
          },
        ],
      },
      {
        id: 'exponential-function-graph',
        headingTh: 'นิยามและกราฟของฟังก์ชันเอกซ์โพเนนเชียล $y = a^x$',
        blocks: [
          {
            type: 'paragraph',
            content:
              'ฟังก์ชันเอกซ์โพเนนเชียลนิยามในรูป $y = a^x$ โดยกำหนดเงื่อนไขฐานคือ $a > 0$ และ $a \\neq 1$ เหตุผลที่ตัด $a = 1$ ออกเพราะ $y = 1^x = 1$ เป็นเพียงฟังก์ชันคงตัว และตัด $a \\le 0$ เพราะเมื่อ $x = \\frac{1}{2}$ ค่า $a^x$ อาจไม่เป็นจำนวนจริง',
          },
          {
            type: 'comparison_table',
            headersTh: [
              'สมบัติของกราฟ $y = a^x$',
              'กรณี $a > 1$ (เช่น $y = 2^x$)',
              'กรณี $0 < a < 1$ (เช่น $y = (\\frac{1}{2})^x$)',
            ],
            rows: [
              [
                'ลักษณะฟังก์ชัน',
                'ฟังก์ชันเพิ่มตลอดช่วง ($x_1 < x_2 \\implies a^{x_1} < a^{x_2}$)',
                'ฟังก์ชันลดตลอดช่วง ($x_1 < x_2 \\implies a^{x_1} > a^{x_2}$)',
              ],
              ['จุดตัดแกน $y$', 'ผ่านจุด $(0, 1)$ เสมอ เพราะ $a^0 = 1$', 'ผ่านจุด $(0, 1)$ เสมอ เพราะ $a^0 = 1$'],
              ['โดเมนและเรนจ์', '$D_f = \\mathbb{R},\\; R_f = (0, \\infty)$', '$D_f = \\mathbb{R},\\; R_f = (0, \\infty)$'],
              [
                'เส้นกำกับแนวนอน',
                'แกน $x$ ($y = 0$) เมื่อ $x \\to -\\infty$',
                'แกน $x$ ($y = 0$) เมื่อ $x \\to \\infty$',
              ],
            ],
          },
          {
            type: 'callout',
            variant: 'examiner-tip',
            titleTh: 'ข้อควรระวัง: ค่าของ $a^x$ เป็นบวกเสมอ',
            content:
              'ไม่ว่า $x$ จะติดลบมากเพียงใด ค่าของ $a^x > 0$ ทุก $x \\in \\mathbb{R}$ กราฟของ $y = a^x$ จึงอยู่เหนือแกน $x$ ตลอดเวลาและไม่มีวันตัดแกน $x$ หากเจอสมการเช่น $2^x = -4$ หรือ $3^x = 0$ สามารถสรุปได้ทันทีว่าไม่มีคำตอบที่เป็นจำนวนจริง',
          },
        ],
      },
      {
        id: 'graph-shift-reflection',
        headingTh: 'การสะท้อนและเลื่อนกราฟ $y = a^{x - h} + k$',
        blocks: [
          {
            type: 'paragraph',
            content:
              'กราฟของ $y = a^{-x} = \\left(\\frac{1}{a}\\right)^x$ เป็นภาพสะท้อนของกราฟ $y = a^x$ โดยมีแกน $y$ เป็นแกนสมมาตร และเมื่อเลื่อนกราฟเป็นรูป $y = a^{x - h} + k$ เส้นกำกับแนวนอนจะเลื่อนจาก $y = 0$ ไปที่ $y = k$ พร้อมเรนจ์ $R_f = (k, \\infty)$ ทันที',
          },
          {
            type: 'callout',
            variant: 'curriculum-note',
            titleTh: 'เชื่อมโยงกับบทความสัมพันธ์และฟังก์ชัน ม.4',
            content:
              'เพราะเส้นตรงแนวนอนใดๆ ตัดกราฟ $y = a^x$ ได้อย่างมาก $1$ จุด ฟังก์ชันเอกซ์โพเนนเชียลจึงเป็นฟังก์ชันหนึ่งต่อหนึ่ง ($1$-$1$) เสมอ และมีฟังก์ชันอินเวอร์สซึ่งก็คือฟังก์ชันลอการิทึมในหัวข้อถัดไป',
          },
        ],
      },
    ],
    workedExamples: [
      {
        id: 'we-explog-powers-1',
        titleTh: 'ลดรูปนิพจน์เลขยกกำลังจำนวนตรรกยะและเลขชี้กำลังติดลบ',
        difficulty: 'easy',
        problemTh: 'จงหาค่าของ $\\dfrac{8^{\\frac{2}{3}} \\cdot 9^{-\\frac{1}{2}}}{12^{-1}}$',
        strategyTh: 'แยกฐานของแต่ละพจน์เป็นจำนวนเฉพาะในรูปกำลังที่ตัดกับตัวส่วนของเลขชี้กำลังได้ลงตัว แล้วเปลี่ยน $12^{-1}$ เป็นการคูณด้วย $12$',
        steps: [
          {
            stepNumber: 1,
            titleTh: 'จัดรูปเลขยกกำลังเศษส่วนแต่ละพจน์',
            explanationTh: 'เปลี่ยน $8 = 2^3$ และ $9 = 3^2$ แล้วใช้สมบัติ $(a^m)^n = a^{mn}$',
            mathLatex: '8^{\\frac{2}{3}} = (2^3)^{\\frac{2}{3}} = 2^2 = 4,\\qquad 9^{-\\frac{1}{2}} = (3^2)^{-\\frac{1}{2}} = 3^{-1} = \\frac{1}{3}',
          },
          {
            stepNumber: 2,
            titleTh: 'จัดการเลขชี้กำลังติดลบที่ตัวส่วน',
            explanationTh: 'เนื่องจาก $\\frac{1}{12^{-1}} = 12^1 = 12$ จึงย้ายขึ้นไปคูณที่ตัวเศษได้โดยตรง',
            mathLatex: '\\frac{8^{\\frac{2}{3}} \\cdot 9^{-\\frac{1}{2}}}{12^{-1}} = 4 \\cdot \\frac{1}{3} \\cdot 12',
          },
          {
            stepNumber: 3,
            titleTh: 'คำนวณผลคูณสุดท้าย',
            explanationTh: 'ตัดทอน $\\frac{12}{3} = 4$ แล้วคูณกับ $4$ จะได้คำตอบเป็นจำนวนเต็ม',
            mathLatex: '4 \\cdot 4 = 16',
          },
        ],
        finalAnswerLatex: '16',
      },
      {
        id: 'we-explog-powers-2',
        titleTh: 'วิเคราะห์จุดตัดแกน เส้นกำกับ เรนจ์ และเปรียบเทียบค่าฟังก์ชัน',
        difficulty: 'medium',
        problemTh:
          'กำหนด $f(x) = \\left(\\frac{1}{3}\\right)^{x - 1} + 2$ จงหาจุดตัดแกน $y$ เส้นกำกับแนวนอน เรนจ์ของ $f$ และเปรียบเทียบว่า $f(-1)$ กับ $f(2)$ ค่าใดมากกว่ากัน',
        strategyTh: 'แทน $x = 0$ เพื่อหาจุดตัดแกน $y$ ใช้สมบัติ $\\left(\\frac{1}{3}\\right)^{x-1} > 0$ หาเรนจ์ และดูขนาดของฐานเพื่อตัดสินว่าเป็นฟังก์ชันเพิ่มหรือลด',
        steps: [
          {
            stepNumber: 1,
            titleTh: 'หาจุดตัดแกน $y$ โดยแทน $x = 0$',
            explanationTh: 'แทน $x = 0$ ลงใน $f(x)$ จะได้พิกัด $(0, f(0))$',
            mathLatex: 'f(0) = \\left(\\frac{1}{3}\\right)^{-1} + 2 = 3 + 2 = 5 \\implies (0, 5)',
          },
          {
            stepNumber: 2,
            titleTh: 'ระบุเส้นกำกับแนวนอนและเรนจ์',
            explanationTh: 'เพราะ $\\left(\\frac{1}{3}\\right)^{x - 1} > 0$ เสมอและเข้าใกล้ $0$ เมื่อ $x \\to \\infty$ จึงได้ $f(x) > 2$',
            mathLatex: 'y = 2,\\qquad R_f = (2, \\infty)',
          },
          {
            stepNumber: 3,
            titleTh: 'เปรียบเทียบ $f(-1)$ และ $f(2)$ จากความเป็นฟังก์ชันลด',
            explanationTh: 'ฐาน $a = \\frac{1}{3}$ อยู่ในช่วง $(0, 1)$ ดังนั้น $f$ เป็นฟังก์ชันลด เมื่อ $-1 < 2$ จะได้ $f(-1) > f(2)$',
            mathLatex: '-1 < 2 \\implies f(-1) = 11 > \\frac{7}{3} = f(2)',
            tipTh: 'ถ้าต้องเปรียบเทียบเพียงว่าตัวไหนมากกว่า ไม่จำเป็นต้องคิดเลขจริงก็ได้ เพียงดูว่าฐานมากกว่า $1$ หรืออยู่ระหว่าง $0$ กับ $1$',
          },
        ],
        finalAnswerLatex: '(0, 5),\\quad y = 2,\\quad R_f = (2, \\infty),\\quad f(-1) > f(2)',
      },
    ],
    conceptChecks: [
      {
        id: 'cc-explog-powers-1',
        promptTh: 'กราฟของฟังก์ชัน $y = \\left(\\frac{2}{5}\\right)^x$ มีลักษณะตรงกับข้อใด',
        type: 'mcq',
        options: [
          { id: '1', labelTh: 'เป็นฟังก์ชันเพิ่ม ผ่านจุด $(0, 1)$ และมี $y = 0$ เป็นเส้นกำกับ' },
          { id: '2', labelTh: 'เป็นฟังก์ชันลด ผ่านจุด $(0, 1)$ และมี $y = 0$ เป็นเส้นกำกับ' },
          { id: '3', labelTh: 'เป็นฟังก์ชันลด ผ่านจุด $(1, 0)$ และมี $x = 0$ เป็นเส้นกำกับ' },
          { id: '4', labelTh: 'เป็นฟังก์ชันเพิ่ม ผ่านจุด $(0, 0)$ และมีเรนจ์เป็น $\\mathbb{R}$' },
        ],
        correctOptionId: '2',
        explanationTh:
          'เพราะฐาน $a = \\frac{2}{5}$ สอดคล้องกับ $0 < a < 1$ กราฟจึงเป็นฟังก์ชันลด ผ่านจุด $(0, 1)$ และมีแกน $x$ ($y = 0$) เป็นเส้นกำกับแนวนอน',
      },
      {
        id: 'cc-explog-powers-2',
        promptTh: 'ค่าของ $27^{\\frac{2}{3}} + 16^{\\frac{3}{4}} - 5^0$ เท่ากับข้อใด',
        type: 'mcq',
        options: [
          { id: '1', labelTh: '$12$' },
          { id: '2', labelTh: '$16$' },
          { id: '3', labelTh: '$17$' },
          { id: '4', labelTh: '$20$' },
        ],
        correctOptionId: '2',
        explanationTh:
          'ได้ $27^{\\frac{2}{3}} = 3^2 = 9$, $16^{\\frac{3}{4}} = 2^3 = 8$ และ $5^0 = 1$ ดังนั้น $9 + 8 - 1 = 16$',
      },
    ],
    formulaCards: [
      {
        id: 'explog-power-laws',
        topicId: 'exp-log',
        subtopicId: 'exp-powers-graphs',
        examTrack: 'term2',
        titleTh: 'สมบัติเลขยกกำลังจำนวนตรรกยะและกรณฑ์',
        latex: 'a^m \\cdot a^n = a^{m+n},\\quad (a^m)^n = a^{mn},\\quad a^{\\frac{m}{n}} = \\sqrt[n]{a^m}',
        variablesTh: [
          '$a$ เป็นจำนวนจริงบวก และ $m, n$ เป็นจำนวนเต็มโดยที่ $n \\ge 2$',
          'เลขชี้กำลังติดลบเปลี่ยนเป็นส่วนกลับ $a^{-n} = \\frac{1}{a^n}$',
        ],
        conditionTh: 'ใช้ได้เมื่อ $a > 0$ และ $\\sqrt[n]{a}$ เป็นจำนวนจริง',
        relatedLabId: 'lab-exp-log',
        relatedLabPresetId: 'growth-base2',
        keywords: ['เลขยกกำลัง', 'กรณฑ์', 'รากที่ n', 'exponent', 'radical'],
      },
      {
        id: 'explog-exp-graph-props',
        topicId: 'exp-log',
        subtopicId: 'exp-powers-graphs',
        examTrack: 'term2',
        titleTh: 'ลักษณะกราฟฟังก์ชันเอกซ์โพเนนเชียล',
        latex:
          '\\begin{gathered} y = a^x \\quad (a > 0,\\; a \\neq 1) \\\\[4pt] D_f = \\mathbb{R},\\; R_f = (0, \\infty),\\; (0, 1) \\in f \\end{gathered}',
        variablesTh: [
          'ถ้า $a > 1$ เป็นฟังก์ชันเพิ่ม และถ้า $0 < a < 1$ เป็นฟังก์ชันลด',
          'มีเส้นกำกับแนวนอนคือแกน $x$ ($y = 0$) และค่า $a^x > 0$ เสมอ',
        ],
        conditionTh: 'ฐานต้องเป็น $a > 0$ และ $a \\neq 1$',
        relatedLabId: 'lab-exp-log',
        relatedLabPresetId: 'decay-half',
        keywords: ['กราฟเอกซ์โพเนนเชียล', 'ฟังก์ชันเพิ่ม', 'ฟังก์ชันลด', 'เส้นกำกับ', 'exponential'],
      },
    ],
    embeddedLab: {
      labId: 'lab-exp-log',
      presetId: 'growth-base2',
      captionTh:
        'ทดลองปรับค่าฐาน $a$ บนกราฟ $y = a^x$ เพื่อสังเกตจุดผ่านร่วม $(0, 1)$ เส้นกำกับ $y = 0$ และการเปลี่ยนจากฟังก์ชันเพิ่มเป็นฟังก์ชันลด',
    },
    keywords: ['เอกซ์โพเนนเชียล', 'เลขยกกำลัง', 'กราฟ', 'ฟังก์ชันเพิ่ม', 'ฟังก์ชันลด', 'exponential', 'asymptote'],
  },
  {
    id: 'log-properties-graphs',
    topicId: 'exp-log',
    order: 2,
    titleTh: 'ฟังก์ชันลอการิทึม สมบัติลอก และกราฟสะท้อนแกน y = x',
    titleEn: 'Logarithmic Functions, Log Laws & Inverse Graphs',
    readTimeMin: 9,
    examTrack: 'term2',
    examWeightBadgeTh: 'บทที่ 5 เทอม 2 · สูตรสำคัญที่ใช้ต่อเนื่อง',
    learningObjectivesTh: [
      'แปลงสมการไปมาระหว่างรูปเอกซ์โพเนนเชียลและลอการิทึม $y = \\log_a x \\iff x = a^y$ ได้อย่างแม่นยำ',
      'ตรวจสอบเงื่อนไขความมีอยู่จริงของลอการิทึม คือฐาน $a > 0, a \\neq 1$ และค่าหลังลอก $x > 0$ ได้ทุกครั้ง',
      'ประยุกต์กฎผลคูณ ผลหาร เลขชี้กำลัง และสูตรเปลี่ยนฐาน พร้อมอ่านกราฟ $y = \\log_a x$ ที่สะท้อนกับ $y = a^x$ ข้ามเส้นตรง $y = x$',
    ],
    sections: [
      {
        id: 'log-definition-domain',
        headingTh: 'นิยามฟังก์ชันลอการิทึมและเงื่อนไขความมีอยู่จริง',
        blocks: [
          {
            type: 'paragraph',
            content:
              'ฟังก์ชันลอการิทึมคือฟังก์ชันอินเวอร์สของฟังก์ชันเอกซ์โพเนนเชียล $y = a^x$ เมื่อสลับตัวแปร $x$ และ $y$ เป็น $x = a^y$ เราเขียนแทนในรูป $y = \\log_a x$ ซึ่งหมายความว่า $y$ คือเลขชี้กำลังที่ต้องยกให้ฐาน $a$ เพื่อให้มีค่าเท่ากับ $x$',
          },
          {
            type: 'display_math',
            latex: 'y = \\log_a x \\iff x = a^y \\qquad (a > 0,\\; a \\neq 1,\\; x > 0)',
            label: 'ความหมายและเงื่อนไขของฟังก์ชันลอการิทึม',
          },
          {
            type: 'callout',
            variant: 'definition',
            titleTh: 'เงื่อนไขสำคัญ 2 ข้อของ $\\log_a x$ ที่ห้ามลืม',
            content:
              'นิพจน์ $\\log_a x$ จะมีค่าเป็นจำนวนจริงได้ก็ต่อเมื่อ (1) **ฐาน** สอดคล้องกับ $a > 0$ และ $a \\neq 1$ และ (2) **ค่าหลังลอก** ต้องเป็นบวกเสมอคือ $x > 0$ ดังนั้น $\\log_2 0$, $\\log_3(-9)$ หรือ $\\log_1 5$ จึงไม่นิยามในระบบจำนวนจริง',
          },
        ],
      },
      {
        id: 'log-properties-change-base',
        headingTh: 'สมบัติลอการิทึมและการเปลี่ยนฐาน',
        blocks: [
          {
            type: 'paragraph',
            content:
              'เมื่อ $a, b, c > 0$ โดย $a, b, c \\neq 1$ และ $M, N > 0$ สมบัติของลอการิทึมช่วยให้ลดรูปนิพจน์ที่ซับซ้อนและเปลี่ยนฐานให้ตรงกันได้อย่างรวดเร็ว (สำหรับลอการิทึมสามัญฐาน $10$ นิยมละฐานเขียนเป็น $\\log x$)',
          },
          {
            type: 'bullet_list',
            items: [
              '**ค่าพื้นฐาน:** $\\log_a 1 = 0$ และ $\\log_a a = 1$',
              '**กฎผลคูณและผลหาร:** $\\log_a(MN) = \\log_a M + \\log_a N$ และ $\\log_a\\left(\\frac{M}{N}\\right) = \\log_a M - \\log_a N$',
              '**กฎเลขชี้กำลัง:** $\\log_a(M^k) = k\\log_a M$ และ $\\log_{a^n}(M^k) = \\frac{k}{n}\\log_a M$ (เมื่อ $n \\neq 0$)',
              '**เอกลักษณ์อินเวอร์ส:** $a^{\\log_a x} = x$ (เมื่อ $x > 0$) และ $\\log_a(a^x) = x$ (ทุก $x \\in \\mathbb{R}$)',
              '**สูตรเปลี่ยนฐานและส่วนกลับ:** $\\log_a b = \\frac{\\log_c b}{\\log_c a}$ และ $\\log_a b = \\frac{1}{\\log_b a}$',
            ],
          },
          {
            type: 'callout',
            variant: 'examiner-tip',
            titleTh: 'ข้อผิดพลาดยอดนิยมในการใช้สมบัติลอก',
            content:
              'ห้ามแยกเครื่องหมายบวกหรือลบภายในวงเล็บหลังลอก! นั่นคือ $\\log_a(M + N) \\neq \\log_a M + \\log_a N$ และ $\\frac{\\log_a M}{\\log_a N} \\neq \\log_a M - \\log_a N$ เพราะสมบัติผลหารที่ใช้ลบกันได้ต้องอยู่ในรูป $\\log_a\\left(\\frac{M}{N}\\right)$ เท่านั้น',
          },
        ],
      },
      {
        id: 'log-graph-reflection',
        headingTh: 'กราฟ $y = \\log_a x$ และการสะท้อนข้ามแกน $y = x$',
        blocks: [
          {
            type: 'paragraph',
            content:
              'เพราะ $y = \\log_a x$ เป็นอินเวอร์สของ $y = a^x$ กราฟทั้งสองจึงเป็นภาพสะท้อนซึ่งกันและกันข้ามเส้นตรง $y = x$ ทุกจุด $(p, q)$ บนกราฟ $y = a^x$ จะสะท้อนไปเป็นจุด $(q, p)$ บนกราฟ $y = \\log_a x$ ทำให้จุด $(0, 1)$ เปลี่ยนเป็นจุดตัดแกน $x$ ที่ $(1, 0)$',
          },
          {
            type: 'comparison_table',
            headersTh: ['สมบัติเปรียบเทียบ', 'เอกซ์โพเนนเชียล $y = a^x$', 'ลอการิทึม $y = \\log_a x$'],
            rows: [
              ['โดเมน ($D_f$)', '$\\mathbb{R} = (-\\infty, \\infty)$', '$(0, \\infty)$ (เฉพาะ $x > 0$)'],
              ['เรนจ์ ($R_f$)', '$(0, \\infty)$', '$\\mathbb{R} = (-\\infty, \\infty)$'],
              ['จุดคงที่ที่ผ่านเสมอ', 'จุดตัดแกน $y$ ที่ $(0, 1)$', 'จุดตัดแกน $x$ ที่ $(1, 0)$'],
              ['เส้นกำกับ (Asymptote)', 'แนวนอน $y = 0$ (แกน $x$)', 'แนวตั้ง $x = 0$ (แกน $y$)'],
              ['ความเป็นฟังก์ชันเพิ่ม/ลด', '$a > 1$ เพิ่ม, $0 < a < 1$ ลด', '$a > 1$ เพิ่ม, $0 < a < 1$ ลด'],
            ],
          },
        ],
      },
    ],
    workedExamples: [
      {
        id: 'we-explog-log-1',
        titleTh: 'คำนวณค่านิพจน์ลอการิทึมด้วยกฎเลขชี้กำลังและเอกลักษณ์อินเวอร์ส',
        difficulty: 'easy',
        problemTh: 'จงหาค่าของ $\\log_2 32 + \\log_9 27 - 3^{\\log_3 5}$',
        strategyTh: 'เขียนฐานและตัวเลขหลังลอกให้อยู่ในรูปเลขยกกำลังฐานเดียวกัน แล้วใช้ $\\log_{a^n}(a^k) = \\frac{k}{n}$ และ $a^{\\log_a x} = x$',
        steps: [
          {
            stepNumber: 1,
            titleTh: 'หาค่าแต่ละพจน์แยกกัน',
            explanationTh: 'แปลง $32 = 2^5$, $9 = 3^2$, $27 = 3^3$ และใช้สมบัติ $3^{\\log_3 5} = 5$',
            mathLatex: '\\log_2(2^5) = 5,\\qquad \\log_{3^2}(3^3) = \\frac{3}{2},\\qquad 3^{\\log_3 5} = 5',
          },
          {
            stepNumber: 2,
            titleTh: 'นำค่าทั้งสามมารวมกัน',
            explanationTh: 'บวกและลบตามเครื่องหมายเดิมในโจทย์ จะเห็นว่า $5$ กับ $-5$ หักล้างกันพอดี',
            mathLatex: '5 + \\frac{3}{2} - 5 = \\frac{3}{2}',
          },
        ],
        finalAnswerLatex: '\\frac{3}{2}',
      },
      {
        id: 'we-explog-log-2',
        titleTh: 'ลดรูปผลคูณลูกโซ่ลอการิทึมด้วยสูตรเปลี่ยนฐาน',
        difficulty: 'medium',
        problemTh: 'จงหาค่าของ $\\log_2 9 \\cdot \\log_3 5 \\cdot \\log_5 8$',
        strategyTh: 'เปลี่ยนลอการิทึมทุกพจน์ให้เป็นลอกฐาน $10$ ด้วยสูตร $\\log_a b = \\frac{\\log b}{\\log a}$ แล้วดึงเลขชี้กำลังออกมาตัดทอนกัน',
        steps: [
          {
            stepNumber: 1,
            titleTh: 'ใช้สูตรเปลี่ยนฐานกับทุกพจน์',
            explanationTh: 'แปลงแต่ละพจน์เป็นเศษส่วนของลอการิทึมสามัญ (ฐาน $10$)',
            mathLatex: '\\frac{\\log 9}{\\log 2} \\cdot \\frac{\\log 5}{\\log 3} \\cdot \\frac{\\log 8}{\\log 5}',
          },
          {
            stepNumber: 2,
            titleTh: 'เขียน $9 = 3^2$ และ $8 = 2^3$ แล้วดึงเลขชี้กำลังออกด้านหน้า',
            explanationTh: 'ใช้กฎ $\\log(M^k) = k\\log M$ เพื่อให้พจน์ $\\log 2$, $\\log 3$ และ $\\log 5$ ตัดทอนกันได้หมด',
            mathLatex: '\\frac{2\\log 3}{\\log 2} \\cdot \\frac{\\log 5}{\\log 3} \\cdot \\frac{3\\log 2}{\\log 5} = 2 \\cdot 3 = 6',
            tipTh: 'สูตรลูกโซ่ลัด: $\\log_a b \\cdot \\log_b c = \\log_a c$ ใช้ตัดฐานที่ต่อกันเป็นห่วงโซ่ได้ทันที',
          },
        ],
        finalAnswerLatex: '6',
      },
    ],
    conceptChecks: [
      {
        id: 'cc-explog-log-1',
        promptTh: 'ค่าของ $\\log_4 8 + \\log_2 \\frac{1}{4}$ เท่ากับข้อใด',
        type: 'mcq',
        options: [
          { id: '1', labelTh: '$\\frac{1}{2}$' },
          { id: '2', labelTh: '$-\\frac{1}{2}$' },
          { id: '3', labelTh: '$\\frac{7}{2}$' },
          { id: '4', labelTh: '$-\\frac{3}{2}$' },
        ],
        correctOptionId: '2',
        explanationTh:
          'ได้ $\\log_4 8 = \\log_{2^2}(2^3) = \\frac{3}{2}$ และ $\\log_2\\left(\\frac{1}{4}\\right) = \\log_2(2^{-2}) = -2$ ดังนั้น $\\frac{3}{2} + (-2) = -\\frac{1}{2}$',
      },
      {
        id: 'cc-explog-log-2',
        promptTh: 'กำหนดฟังก์ชัน $g(x) = \\log_3(x - 4)$ โดเมนและเส้นกำกับแนวตั้งของกราฟ $g$ ตรงกับข้อใด',
        type: 'mcq',
        options: [
          { id: '1', labelTh: '$D_g = (4, \\infty)$ และเส้นกำกับ $x = 4$' },
          { id: '2', labelTh: '$D_g = [4, \\infty)$ และเส้นกำกับ $x = 4$' },
          { id: '3', labelTh: '$D_g = (-4, \\infty)$ และเส้นกำกับ $x = -4$' },
          { id: '4', labelTh: '$D_g = \\mathbb{R}$ และเส้นกำกับ $y = 4$' },
        ],
        correctOptionId: '1',
        explanationTh:
          'ค่าหลังลอกต้องมากกว่า $0$ เสมอ จึงได้ $x - 4 > 0 \\implies x > 4$ นั่นคือ $D_g = (4, \\infty)$ และมีเส้นกำกับแนวตั้งที่ $x = 4$',
      },
    ],
    formulaCards: [
      {
        id: 'explog-log-laws',
        topicId: 'exp-log',
        subtopicId: 'log-properties-graphs',
        examTrack: 'term2',
        titleTh: 'สมบัติพื้นฐานของลอการิทึม',
        latex:
          '\\begin{gathered} \\log_a(MN) = \\log_a M + \\log_a N \\\\[4pt] \\log_a\\!\\left(\\frac{M}{N}\\right) = \\log_a M - \\log_a N \\\\[4pt] \\log_{a^n}(M^k) = \\frac{k}{n}\\log_a M \\end{gathered}',
        variablesTh: [
          '$M, N > 0$ เป็นจำนวนจริงบวกหลังลอก',
          '$a > 0, a \\neq 1$ เป็นฐาน และ $n \\neq 0$',
        ],
        conditionTh: 'ต้องตรวจเงื่อนไข $a > 0, a \\neq 1$ และ $M, N > 0$ ทุกครั้ง',
        relatedLabId: 'lab-exp-log',
        relatedLabPresetId: 'mirror-inverse',
        keywords: ['สมบัติลอการิทึม', 'กฎผลคูณ', 'กฎผลหาร', 'logarithm', 'log laws'],
      },
      {
        id: 'explog-change-base',
        topicId: 'exp-log',
        subtopicId: 'log-properties-graphs',
        examTrack: 'term2',
        titleTh: 'สูตรเปลี่ยนฐานและเอกลักษณ์อินเวอร์สของลอก',
        latex: '\\log_a b = \\frac{\\log_c b}{\\log_c a} = \\frac{1}{\\log_b a},\\qquad a^{\\log_a x} = x',
        variablesTh: [
          '$a, b, c > 0$ และ $a, b, c \\neq 1$',
          '$x > 0$ ทำให้ $a^{\\log_a x} = x$ และ $y = \\log_a x$ สะท้อนกับ $y = a^x$ ข้ามเส้น $y = x$',
        ],
        conditionTh: 'ใช้เปลี่ยนฐานให้ตรงกันก่อนคูณหรือแก้สมการ',
        relatedLabId: 'lab-exp-log',
        relatedLabPresetId: 'mirror-inverse',
        keywords: ['เปลี่ยนฐาน', 'อินเวอร์ส', 'สะท้อนแกน', 'change of base', 'inverse'],
      },
    ],
    embeddedLab: {
      labId: 'lab-exp-log',
      presetId: 'mirror-inverse',
      captionTh:
        'สังเกตภาพสะท้อนของกราฟ $y = a^x$ และ $y = \\log_a x$ ข้ามเส้นตรง $y = x$ พร้อมคู่พิกัด $(0, 1) \\leftrightarrow (1, 0)$',
    },
    keywords: ['ลอการิทึม', 'สมบัติลอก', 'เปลี่ยนฐาน', 'อินเวอร์ส', 'กราฟลอก', 'logarithm', 'inverse'],
  },
  {
    id: 'exp-log-equations-inequalities',
    topicId: 'exp-log',
    order: 3,
    titleTh: 'สมการและอสมการเอกซ์โพเนนเชียล-ลอการิทึม',
    titleEn: 'Exponential & Logarithmic Equations and Inequalities',
    readTimeMin: 9,
    examTrack: 'term2',
    examWeightBadgeTh: 'บทที่ 5 เทอม 2 · แนวข้อสอบปลายภาค ม.4',
    learningObjectivesTh: [
      'แก้สมการเอกซ์โพเนนเชียลด้วยการทำฐานให้เท่ากันและการแทนตัวแปร $t = a^x > 0$ เพื่อแปลงเป็นสมการกำลังสองได้',
      'แก้สมการลอการิทึมด้วยนิยามและสมบัติลอก พร้อมตรวจสอบเงื่อนไขค่าหลังลอก $> 0$ และฐาน $> 0, \\neq 1$ เพื่อตัดรากปลอมทุกครั้ง',
      'แก้อสมการเอกซ์โพเนนเชียลและลอการิทึม โดยคงเครื่องหมายเมื่อ $a > 1$ และกลับเครื่องหมายเมื่อ $0 < a < 1$',
    ],
    sections: [
      {
        id: 'exp-equations-substitution',
        headingTh: 'เทคนิคแก้สมการเอกซ์โพเนนเชียล: ทำฐานเท่ากันและแทนตัวแปร $t = a^x$',
        blocks: [
          {
            type: 'paragraph',
            content:
              'เพราะ $y = a^x$ เป็นฟังก์ชันหนึ่งต่อหนึ่ง เมื่อเราจัดรูปสมการให้สองข้างมีฐานเดียวกันได้ จึงสรุปได้ทันทีว่าเลขชี้กำลังต้องเท่ากัน ส่วนสมการที่มีพจน์ $a^{2x}$ และ $a^x$ ปนกัน ให้แทนตัวแปร $t = a^x$ โดยกำกับเงื่อนไข $t > 0$ เสมอ',
          },
          {
            type: 'display_math',
            latex: 'a^{f(x)} = a^{g(x)} \\iff f(x) = g(x) \\qquad (a > 0,\\; a \\neq 1)',
            label: 'หลักการเทียบเลขชี้กำลังเมื่อฐานเท่ากัน',
          },
          {
            type: 'bullet_list',
            items: [
              '**ทำฐานให้เท่ากัน:** แปลงตัวเลขเช่น $4 = 2^2$, $\\frac{1}{8} = 2^{-3}$, $\\sqrt{3} = 3^{\\frac{1}{2}}$ ให้อยู่ในฐานเดียวกันแล้วจับเลขชี้กำลังเท่ากัน',
              '**แทนตัวแปรกำลังสอง:** เช่น $4^x - 5 \\cdot 2^x + 4 = 0$ ให้แทน $t = 2^x > 0$ จะได้ $t^2 - 5t + 4 = 0$ แล้วเลือกเฉพาะค่า $t > 0$',
              '**ใส่ลอกทั้งสองข้าง:** เมื่อทำฐานให้เท่ากันไม่ได้ เช่น $2^x = 5$ ให้ใส่ลอการิทึมทั้งสองข้างจะได้ $x = \\log_2 5 = \\frac{\\log 5}{\\log 2}$',
            ],
          },
        ],
      },
      {
        id: 'log-equations-domain-check',
        headingTh: 'การแก้สมการลอการิทึมและการตัดรากปลอม',
        blocks: [
          {
            type: 'paragraph',
            content:
              'เมื่อรวมพจน์ลอการิทึมด้วยกฎ $\\log_a A + \\log_a B = \\log_a(AB)$ โดเมนของสมการใหม่อาจกว้างขึ้นกว่าสมการเดิม (เพราะกรณี $A < 0$ และ $B < 0$ คูณกันได้ $AB > 0$) ดังนั้นทุกคำตอบที่แก้ได้ต้องนำกลับไปตรวจเงื่อนไข **ค่าหลังลอกทุกตัวต้องเป็นบวก** (มากกว่า $0$) เสมอ',
          },
          {
            type: 'display_math',
            latex: '\\log_a f(x) = \\log_a g(x) \\iff \\bigl(f(x) = g(x),\\; f(x) > 0,\\; g(x) > 0\\bigr)',
            label: 'หลักการแก้สมการลอการิทึมฐานเดียวกัน',
          },
          {
            type: 'callout',
            variant: 'examiner-tip',
            titleTh: 'กับดักรากปลอมที่พบบ่อยในข้อสอบ ม.4',
            content:
              'ตัวอย่างเช่น $\\log_2(x - 1) + \\log_2(x - 3) = 3$ เมื่อรวมเป็น $(x - 1)(x - 3) = 8$ จะได้ $x^2 - 4x - 5 = 0$ ซึ่งมีราก $x = 5$ และ $x = -1$ แต่เงื่อนไขเดิมบังคับ $x - 1 > 0$ และ $x - 3 > 0$ นั่นคือ $x > 3$ จึงต้องตัด $x = -1$ ทิ้ง เหลือคำตอบเดียวคือ $x = 5$',
          },
        ],
      },
      {
        id: 'exp-log-inequalities',
        headingTh: 'อสมการเอกซ์โพเนนเชียลและลอการิทึม: คงหรือกลับเครื่องหมาย',
        blocks: [
          {
            type: 'paragraph',
            content:
              'หลักการสำคัญที่สุดของการแก้อสมการทั้งสองประเภทคือดูขนาดของฐาน $a$ ถ้า $a > 1$ เป็นฟังก์ชันเพิ่มจึงคงเครื่องหมายเดิม แต่ถ้า $0 < a < 1$ เป็นฟังก์ชันลดจึงต้อง **กลับเครื่องหมายอสมการ** ทันทีที่ปลดฐานหรือปลดลอกออก',
          },
          {
            type: 'comparison_table',
            headersTh: [
              'ช่วงของฐาน $a$',
              'อสมการเอกซ์โพเนนเชียล',
              'อสมการลอการิทึม (รวมโดเมนหลังลอก $> 0$)',
            ],
            rows: [
              [
                '$a > 1$ (ฟังก์ชันเพิ่ม)',
                '$a^{f(x)} < a^{g(x)} \\iff f(x) < g(x)$ (คงเครื่องหมาย)',
                '$\\log_a f(x) < \\log_a g(x) \\iff 0 < f(x) < g(x)$',
              ],
              [
                '$0 < a < 1$ (ฟังก์ชันลด)',
                '$a^{f(x)} < a^{g(x)} \\iff f(x) > g(x)$ (กลับเครื่องหมาย)',
                '$\\log_a f(x) < \\log_a g(x) \\iff f(x) > g(x) > 0$',
              ],
            ],
          },
          {
            type: 'callout',
            variant: 'curriculum-note',
            titleTh: 'อย่าลืมอินเตอร์เซกต์กับโดเมนในอสมการลอก',
            content:
              'พิจารณา $\\log_{\\frac{1}{2}}(x - 2) > -2$ เมื่อปลดลอกฐาน $\\frac{1}{2}$ ต้องกลับเครื่องหมายเป็น $x - 2 < \\left(\\frac{1}{2}\\right)^{-2} = 4$ ได้ $x < 6$ แต่ต้องอินเตอร์เซกต์กับเงื่อนไขหลังลอก $x - 2 > 0$ ($x > 2$) ด้วย เซตคำตอบที่ถูกต้องจึงเป็น $(2, 6)$',
          },
        ],
      },
    ],
    workedExamples: [
      {
        id: 'we-explog-eq-1',
        titleTh: 'แก้สมการเอกซ์โพเนนเชียลด้วยการแทนตัวแปร $t = a^x$',
        difficulty: 'medium',
        problemTh: 'จงหาเซตคำตอบของสมการ $9^x - 4 \\cdot 3^x + 3 = 0$',
        strategyTh: 'สังเกตว่า $9^x = (3^2)^x = (3^x)^2$ แล้วแทนตัวแปร $t = 3^x > 0$ เพื่อแยกตัวประกอบสมการกำลังสอง',
        steps: [
          {
            stepNumber: 1,
            titleTh: 'กำหนดตัวแปรแทนพร้อมเงื่อนไขเป็นบวก',
            explanationTh: 'ให้ $t = 3^x$ โดยที่ $t > 0$ จะเปลี่ยนสมการเดิมเป็นสมการพหุนามกำลังสองของ $t$',
            mathLatex: 't^2 - 4t + 3 = 0 \\qquad (t = 3^x > 0)',
          },
          {
            stepNumber: 2,
            titleTh: 'แยกตัวประกอบหาค่า $t$',
            explanationTh: 'แยกตัวประกอบได้ $(t - 1)(t - 3) = 0$ ได้ $t = 1$ หรือ $t = 3$ ซึ่งทั้งสองค่ามากกว่า $0$ จึงใช้ได้ทั้งคู่',
            mathLatex: '(t - 1)(t - 3) = 0 \\implies t = 1 \\;\\text{or}\\; t = 3',
          },
          {
            stepNumber: 3,
            titleTh: 'แทนกลับเพื่อหาค่า $x$',
            explanationTh: 'เทียบเลขชี้กำลังฐาน $3$ ของทั้งสองกรณีเพื่อสรุปเซตคำตอบ',
            mathLatex: '3^x = 1 = 3^0 \\implies x = 0,\\qquad 3^x = 3 = 3^1 \\implies x = 1',
          },
        ],
        finalAnswerLatex: 'x \\in \\{0, 1\\}',
      },
      {
        id: 'we-explog-eq-2',
        titleTh: 'แก้อสมการลอการิทึมที่มีฐานอยู่ระหว่าง $0$ และ $1$',
        difficulty: 'hard',
        problemTh: 'จงหาเซตคำตอบของอสมการ $\\log_{\\frac{1}{3}}(2x - 5) \\ge -2$',
        strategyTh: 'ตั้งเงื่อนไขโดเมนหลังลอก $> 0$ ไว้ก่อนเสมอ แล้วจึงปลดลอกฐาน $\\frac{1}{3}$ พร้อมกลับเครื่องหมายอสมการ ก่อนนำสองช่วงมาอินเตอร์เซกต์กัน',
        steps: [
          {
            stepNumber: 1,
            titleTh: 'ตรวจสอบเงื่อนไขโดเมนของลอการิทึม',
            explanationTh: 'ค่าหลังลอกต้องมากกว่า $0$ เสมอ',
            mathLatex: '2x - 5 > 0 \\implies x > \\frac{5}{2}',
          },
          {
            stepNumber: 2,
            titleTh: 'ปลดลอการิทึมและกลับเครื่องหมายอสมการ',
            explanationTh: 'เนื่องจากฐาน $a = \\frac{1}{3} \\in (0, 1)$ เป็นฟังก์ชันลด จึงเปลี่ยน $\\ge$ เป็น $\\le$',
            mathLatex: '2x - 5 \\le \\left(\\frac{1}{3}\\right)^{-2} = 9 \\implies 2x \\le 14 \\implies x \\le 7',
          },
          {
            stepNumber: 3,
            titleTh: 'อินเตอร์เซกต์ผลลัพธ์กับเงื่อนไขโดเมน',
            explanationTh: 'นำ $x > \\frac{5}{2}$ และ $x \\le 7$ มาซ้อนทับกันบนเส้นจำนวน',
            mathLatex: '\\frac{5}{2} < x \\le 7 \\implies x \\in \\left(\\frac{5}{2}, 7\\right]',
            tipTh: 'หากเป็นอสมการลอการิทึม คำตอบจะไม่เปิดไปถึง $-\\infty$ เสมอเพราะถูกจำกัดขอบล่างด้วยโดเมนหลังลอก $> 0$',
          },
        ],
        finalAnswerLatex: 'x \\in \\left(\\frac{5}{2}, 7\\right]',
      },
    ],
    conceptChecks: [
      {
        id: 'cc-explog-eq-1',
        promptTh: 'เซตคำตอบของสมการ $4^x - 10 \\cdot 2^x + 16 = 0$ ตรงกับข้อใด',
        type: 'mcq',
        options: [
          { id: '1', labelTh: '$\\{2, 8\\}$' },
          { id: '2', labelTh: '$\\{1, 3\\}$' },
          { id: '3', labelTh: '$\\{1, 4\\}$' },
          { id: '4', labelTh: '$\\{0, 3\\}$' },
        ],
        correctOptionId: '2',
        explanationTh:
          'ให้ $t = 2^x > 0$ จะได้ $t^2 - 10t + 16 = (t - 2)(t - 8) = 0$ จึงได้ $2^x = 2 \\implies x = 1$ และ $2^x = 8 \\implies x = 3$',
      },
      {
        id: 'cc-explog-eq-2',
        promptTh: 'เซตคำตอบของอสมการ $\\left(\\frac{1}{2}\\right)^{x - 3} > 8$ ตรงกับข้อใด',
        type: 'mcq',
        options: [
          { id: '1', labelTh: '$(-\\infty, 0)$' },
          { id: '2', labelTh: '$(0, \\infty)$' },
          { id: '3', labelTh: '$(6, \\infty)$' },
          { id: '4', labelTh: '$(-\\infty, 6)$' },
        ],
        correctOptionId: '1',
        explanationTh:
          'แปลง $8 = 2^3 = \\left(\\frac{1}{2}\\right)^{-3}$ เพราะฐาน $\\frac{1}{2} \\in (0, 1)$ ต้องกลับเครื่องหมายเป็น $x - 3 < -3 \\implies x < 0$',
      },
    ],
    formulaCards: [
      {
        id: 'explog-inequality-rules',
        topicId: 'exp-log',
        subtopicId: 'exp-log-equations-inequalities',
        examTrack: 'term2',
        titleTh: 'หลักการคงและกลับเครื่องหมายอสมการเอกซ์โพเนนเชียล-ลอก',
        latex:
          '\\begin{gathered} a > 1:\\; a^u < a^v \\iff u < v \\\\[3pt] \\log_a u < \\log_a v \\iff 0 < u < v \\\\[6pt] 0 < a < 1:\\; a^u < a^v \\iff u > v \\\\[3pt] \\log_a u < \\log_a v \\iff u > v > 0 \\end{gathered}',
        variablesTh: [
          'เมื่อฐาน $a > 1$ (ฟังก์ชันเพิ่ม) ให้คงทิศทางอสมการเดิม',
          'เมื่อฐาน $0 < a < 1$ (ฟังก์ชันลด) ให้กลับทิศทางอสมการและตรวจโดเมน $u, v > 0$ เสมอ',
        ],
        conditionTh: 'สำหรับอสมการลอการิทึมต้องอินเตอร์เซกต์กับเงื่อนไขค่าหลังลอก $> 0$ ทุกครั้ง',
        relatedLabId: 'lab-exp-log',
        relatedLabPresetId: 'decay-half',
        keywords: ['สมการเอกซ์โพเนนเชียล', 'อสมการลอการิทึม', 'กลับเครื่องหมาย', 'รากปลอม', 'inequality'],
      },
    ],
    embeddedLab: {
      labId: 'lab-exp-log',
      presetId: 'decay-half',
      captionTh:
        'สังเกตกราฟฐานลดลง $y = (\\frac{1}{2})^x$ เพื่อเห็นภาพชัดเจนว่าเมื่อ $x$ เพิ่มขึ้น ค่า $y$ จะลดลง จึงต้องกลับเครื่องหมายเมื่อปลดฐาน $0 < a < 1$',
    },
    keywords: [
      'สมการเอกซ์โพเนนเชียล',
      'สมการลอการิทึม',
      'อสมการ',
      'กลับเครื่องหมาย',
      'รากปลอม',
      'exponential equations',
      'logarithmic inequalities',
    ],
  },
];
