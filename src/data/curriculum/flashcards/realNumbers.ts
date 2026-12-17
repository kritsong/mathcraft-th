import type { Flashcard } from '../../../types';

/** 9 Active-Recall KaTeX Flashcards for Grade 10 (ม.4) Real Numbers (3 per subtopic). */
export const REAL_NUMBERS_FLASHCARDS: readonly Flashcard[] = [
  // Subtopic 1: real-polynomial-factoring (3 cards)
  {
    id: 'fc-real-01',
    topicId: 'real-numbers',
    subtopicId: 'real-polynomial-factoring',
    examTrack: 'term1',
    frontTh: 'จำนวนตรรกยะ ($\\mathbb{Q}$) ต่างจากจำนวนอตรรกยะ ($\\mathbb{Q}\'$) อย่างไร และกลุ่มใดมีสมบัติปิดต่อการบวกและคูณ?',
    frontLatex: '\\mathbb{R} = \\mathbb{Q} \\cup \\mathbb{Q}\',\\qquad \\mathbb{Q} \\cap \\mathbb{Q}\' = \\;?',
    backLatex: '\\mathbb{Q} = \\left\\{\\frac{a}{b} \\;\\middle|\\; a, b \\in \\mathbb{Z},\\; b \\neq 0\\right\\},\\qquad \\mathbb{Q} \\cap \\mathbb{Q}\' = \\varnothing',
    backExplanationTh:
      'จำนวนตรรกยะเขียนเป็นเศษส่วนจำนวนเต็มได้ (รวมทศนิยมรู้จบและทศนิยมซ้ำ) และมีสมบัติปิดต่อ $+, -, \\times, \\div$ (ตัวหารไม่เป็น $0$) ส่วนจำนวนอตรรกยะเป็นทศนิยมไม่รู้จบและไม่ซ้ำ และไม่มีสมบัติปิด',
    exampleTh: 'ทศนิยมซ้ำ $0.\\overline{3} = \\frac{1}{3} \\in \\mathbb{Q}$ แต่ $\\sqrt{2} \\cdot \\sqrt{8} = 4 \\in \\mathbb{Q}$ แสดงว่า $\\mathbb{Q}\'$ ไม่ปิดต่อการคูณ',
  },
  {
    id: 'fc-real-02',
    topicId: 'real-numbers',
    subtopicId: 'real-polynomial-factoring',
    examTrack: 'term1',
    frontTh: 'ทฤษฎีบทเศษเหลือ (Remainder Theorem) กล่าวว่าเศษจากการหารพหุนาม $P(x)$ ด้วย $x - c$ และ $ax - b$ เท่ากับเท่าใด?',
    frontLatex: 'P(x) = (x - c)Q(x) + R \\implies R = \\;?',
    backLatex: 'R = P(c),\\qquad \\text{dividing by } (ax - b) \\implies R = P\\left(\\frac{b}{a}\\right)',
    backExplanationTh:
      'หาเศษได้ทันทีโดยจับตัวหารเท่ากับ $0$ แล้วนำค่า $x$ ที่ได้ไปแทนลงในพหุนาม $P(x)$ โดยไม่ต้องตั้งหารยาว',
    exampleTh: 'เศษเมื่อหาร $P(x) = x^3 - 3x + 4$ ด้วย $x + 2$ คือ $P(-2) = (-2)^3 - 3(-2) + 4 = 2$',
  },
  {
    id: 'fc-real-03',
    topicId: 'real-numbers',
    subtopicId: 'real-polynomial-factoring',
    examTrack: 'term1',
    frontTh: 'ทฤษฎีบทตัวประกอบ (Factor Theorem) และเงื่อนไขของทฤษฎีบทตัวประกอบตรรกยะสำหรับพหุนาม $a_n x^n + \\dots + a_0$ คืออะไร?',
    frontLatex: '(x - c) \\mid P(x) \\iff \\;?',
    backLatex: '(x - c) \\mid P(x) \\iff P(c) = 0,\\qquad P\\left(\\frac{k}{m}\\right) = 0 \\implies k \\mid a_0 \\;\\land\\; m \\mid a_n',
    backExplanationTh:
      'พหุนาม $x - c$ หาร $P(x)$ ลงตัวก็ต่อเมื่อ $P(c) = 0$ และในการหาตัวประกอบตรรกยะ $\\frac{k}{m}$ อย่างต่ำ ตัวเศษ $k$ ต้องหารพจน์คงตัว $a_0$ ลงตัว ส่วนตัวส่วน $m$ ต้องหารสัมประสิทธิ์นำ $a_n$ ลงตัว',
    exampleTh: 'สำหรับ $P(x) = x^3 - 2x^2 - 5x + 6$ ลอง $c = 1$ ได้ $P(1) = 0$ จึงได้ $(x - 1)$ เป็นตัวประกอบแล้วหารสังเคราะห์ต่อได้ทันที',
  },

  // Subtopic 2: real-inequalities-sign-chart (3 cards)
  {
    id: 'fc-real-04',
    topicId: 'real-numbers',
    subtopicId: 'real-inequalities-sign-chart',
    examTrack: 'term1',
    frontTh: 'การแก้อสมการเศษส่วนพหุนาม $\\frac{P(x)}{Q(x)} \\ge 0$ เปลี่ยนให้อยู่ในรูปผลคูณพร้อมเงื่อนไขใด?',
    frontLatex: '\\frac{P(x)}{Q(x)} \\ge 0 \\iff \\;?',
    backLatex: 'P(x)Q(x) \\ge 0 \\;\\land\\; Q(x) \\neq 0',
    backExplanationTh:
      'ห้ามคูณไขว้ $Q(x)$ ข้ามฝั่งอสมการ แต่ให้ย้ายทุกพจน์มาฝั่งซ้ายให้ฝั่งขวาเป็น $0$ แล้วใช้เส้นจำนวนร่วมกันระหว่างตัวเศษและตัวส่วน โดยจุดวิกฤตจากตัวส่วน $Q(x) = 0$ ต้องเป็นจุดโปร่งเสมอ',
    exampleTh: 'อสมการ $\\frac{x - 3}{x + 1} \\ge 0$ มีจุดวิกฤต $-1$ (โปร่ง) และ $3$ (ทึบ) คำตอบคือ $(-\\infty, -1) \\cup [3, \\infty)$',
  },
  {
    id: 'fc-real-05',
    topicId: 'real-numbers',
    subtopicId: 'real-inequalities-sign-chart',
    examTrack: 'term1',
    frontTh: 'บนเส้นจำนวนแก้อสมการ เมื่อไล่เครื่องหมายจากขวาไปซ้ายผ่านจุดวิกฤตกำลังคี่กับกำลังคู่ $(x - c)^m$ แตกต่างกันอย่างไร?',
    frontLatex: '(x - c)^{2k+1} \\;\\text{vs}\\; (x - c)^{2k}',
    backLatex: '\\text{odd } m: + \\leftrightarrow -,\\qquad \\text{even } m: + \\to + \\;\\lor\\; - \\to -',
    backExplanationTh:
      'เมื่อจัดสัมประสิทธิ์หน้า $x$ ทุกวงเล็บเป็นบวกแล้ว เริ่มด้วย $+$ ทางขวาสุด: ผ่านจุดวิกฤตกำลังคี่ให้สลับเครื่องหมาย แต่ผ่านจุดวิกฤตกำลังคู่ให้คงเครื่องหมายเดิม และหากเป็น $\\le, \\ge$ อย่าลืมเช็กว่าจุดกำลังคู่ที่ตัวเศษเป็นจุดเดี่ยวในคำตอบหรือไม่',
    exampleTh: 'อสมการ $(x - 2)^2(x - 5) < 0$ มีเครื่องหมายเป็น $+, -, -$ จึงได้ $(-\\infty, 2) \\cup (2, 5)$ (ตัด $x = 2$ ออก)',
  },
  {
    id: 'fc-real-06',
    topicId: 'real-numbers',
    subtopicId: 'real-inequalities-sign-chart',
    examTrack: 'term1',
    frontTh: 'หากในอสมการพหุนามมีตัวประกอบกำลังสองที่ $a > 0$ และ $b^2 - 4ac < 0$ เช่น $(x^2 + 4)(x - 3) \\le 0$ สามารถจัดการได้อย่างไร?',
    frontLatex: 'ax^2 + bx + c > 0 \\;(\\forall x \\in \\mathbb{R}) \\iff \\;?',
    backLatex: 'a > 0 \\;\\land\\; b^2 - 4ac < 0',
    backExplanationTh:
      'พหุนามกำลังสองที่ $a > 0$ และดิสคริมิแนนต์ติดลบจะมีค่าเป็นบวกเสมอทุกจำนวนจริง $x$ จึงสามารถหารตัดออกทั้งสองข้างของอสมการได้ทันทีโดยไม่ต้องกลับเครื่องหมาย',
    exampleTh: 'จาก $(x^2 + 4)(x - 3) \\le 0$ เนื่องจาก $x^2 + 4 > 0$ เสมอ จึงลดรูปเหลือ $x - 3 \\le 0$ หรือ $(-\\infty, 3]$ ทันที',
  },

  // Subtopic 3: real-absolute-value (3 cards)
  {
    id: 'fc-real-07',
    topicId: 'real-numbers',
    subtopicId: 'real-absolute-value',
    examTrack: 'term1',
    frontTh: 'นิยามของค่าสัมบูรณ์ $|x|$ และค่าของ $\\sqrt{x^2}$ สำหรับจำนวนจริง $x$ ใดๆ คืออะไร?',
    frontLatex: '\\sqrt{x^2} = \\;?',
    backLatex: '|x| = \\begin{cases} x, & x \\ge 0 \\\\ -x, & x < 0 \\end{cases},\\qquad \\sqrt{x^2} = |x|',
    backExplanationTh:
      'ค่าสัมบูรณ์ $|x|$ คือระยะห่างจาก $0$ ถึง $x$ จึงไม่ติดลบเสมอ และ $\\sqrt{x^2}$ เท่ากับ $|x|$ ไม่ใช่ $x$ (เช่น เมื่อ $x = -4$ จะได้ $\\sqrt{(-4)^2} = \\sqrt{16} = 4 = |-4|$)',
    exampleTh: 'ระยะห่างระหว่าง $x$ กับ $5$ เขียนแทนด้วย $|x - 5|$ ซึ่งมีค่า $\\ge 0$ เสมอ',
  },
  {
    id: 'fc-real-08',
    topicId: 'real-numbers',
    subtopicId: 'real-absolute-value',
    examTrack: 'term1',
    frontTh: 'เมื่อ $k > 0$ รูปสมมูลหลังปลดค่าสัมบูรณ์ของ $|A| < k$ และ $|A| > k$ คือข้อใด?',
    frontLatex: '|A| < k,\\qquad |A| > k \\quad (k > 0)',
    backLatex: '|A| < k \\iff -k < A < k,\\qquad |A| > k \\iff A < -k \\;\\lor\\; A > k',
    backExplanationTh:
      'เครื่องหมายน้อยกว่า ($<, \\le$) คั่นกลางระหว่าง $-k$ กับ $k$ ส่วนเครื่องหมายมากกว่า ($>, \\ge$) แยกออกสองฝั่ง (และหาก $k < 0$ จะได้ $|A| < k$ ไม่มีคำตอบ ส่วน $|A| > k$ เป็นจริงทุก $x$ ในโดเมนของ $A$)',
    exampleTh: '$|x - 3| \\le 2 \\iff -2 \\le x - 3 \\le 2 \\iff 1 \\le x \\le 5$',
  },
  {
    id: 'fc-real-09',
    topicId: 'real-numbers',
    subtopicId: 'real-absolute-value',
    examTrack: 'term1',
    frontTh: 'วิธีแก้อสมการ $|A| < |B|$ และรูปแบบของอสมการสามเหลี่ยม (Triangle Inequality) คืออะไร?',
    frontLatex: '|A| < |B| \\iff \\;?,\\qquad |x + y| \\le \\;?',
    backLatex: '|A| < |B| \\iff (A - B)(A + B) < 0,\\qquad \\bigl||x| - |y|\\bigr| \\le |x + y| \\le |x| + |y|',
    backExplanationTh:
      'เมื่อทั้งสองข้างเป็นค่าสัมบูรณ์สามารถยกกำลังสองแล้วแยกผลต่างกำลังสองได้ทันที ส่วนอสมการสามเหลี่ยม $|x + y| \\le |x| + |y|$ จะเกิดเครื่องหมายเท่ากับก็ต่อเมื่อ $xy \\ge 0$',
    exampleTh: '$|x + 1| \\le |x - 5| \\iff (x + 1)^2 \\le (x - 5)^2 \\iff 12x \\le 24 \\iff x \\le 2$',
  },
];
