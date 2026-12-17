import type { Question } from '../../../types';

export const EXP_LOG_QUESTIONS: readonly Question[] = [
  {
    id: 'q-explog-001',
    topicId: 'exp-log',
    subtopicId: 'exp-powers-graphs',
    examTrack: 'term2',
    difficulty: 'easy',
    type: 'mcq5',
    points: 3,
    stemTh: 'ค่าของ $\\dfrac{16^{\\frac{3}{4}} \\cdot 27^{\\frac{2}{3}}}{6^2}$ เท่ากับข้อใด',
    options: [
      { id: '1', content: '$1$', distractorNoteTh: 'ตรวจสอบค่า $16^{\\frac{3}{4}} = 8$ และ $27^{\\frac{2}{3}} = 9$ อีกครั้ง' },
      { id: '2', content: '$2$' },
      { id: '3', content: '$4$', distractorNoteTh: 'คำนวณตัวส่วน $6^2$ คลาดเคลื่อน' },
      { id: '4', content: '$6$', distractorNoteTh: 'นำตัวส่วนไปหารเพียง $6$ แทนที่จะเป็น $6^2 = 36$' },
      { id: '5', content: '$8$', distractorNoteTh: 'ลืมคูณพจน์ $27^{\\frac{2}{3}}$ หรือหารตัวส่วนไม่ครบ' },
    ],
    correctOptionId: '2',
    hintsTh: [
      'เปลี่ยนฐาน $16 = 2^4$ และ $27 = 3^3$ เพื่อตัดทอนกับตัวส่วนของเลขชี้กำลัง',
      'เมื่อได้ $16^{\\frac{3}{4}} = 2^3 = 8$ และ $27^{\\frac{2}{3}} = 3^2 = 9$ แล้วนำไปหารด้วย $6^2 = 36$',
    ],
    markScheme: [
      {
        marks: 1,
        criterionTh: 'หาค่า $16^{\\frac{3}{4}} = (2^4)^{\\frac{3}{4}} = 8$ ได้ถูกต้อง',
        mathLatex: '16^{\\frac{3}{4}} = (2^4)^{\\frac{3}{4}} = 2^3 = 8',
      },
      {
        marks: 1,
        criterionTh: 'หาค่า $27^{\\frac{2}{3}} = (3^3)^{\\frac{2}{3}} = 9$ ได้ถูกต้อง',
        mathLatex: '27^{\\frac{2}{3}} = (3^3)^{\\frac{2}{3}} = 3^2 = 9',
      },
      {
        marks: 1,
        criterionTh: 'คำนวณผลหารสุดท้ายได้คำตอบเท่ากับ $2$',
        mathLatex: '\\frac{8 \\cdot 9}{36} = \\frac{72}{36} = 2',
      },
    ],
    workedSolutionSummaryTh:
      'แปลงเป็นฐานจำนวนเฉพาะได้ $16^{\\frac{3}{4}} = 2^3 = 8$ และ $27^{\\frac{2}{3}} = 3^2 = 9$ จึงได้ $\\frac{8 \\cdot 9}{36} = 2$',
    examinerTipTh: 'โจทย์เลขยกกำลังเศษส่วนให้แยกฐานเป็นกำลังที่ตรงกับตัวส่วนของเลขชี้กำลังก่อนเสมอ จะคิดเลขในใจได้ทันที',
    relatedLabId: 'lab-exp-log',
  },
  {
    id: 'q-explog-002',
    topicId: 'exp-log',
    subtopicId: 'exp-powers-graphs',
    examTrack: 'term2',
    difficulty: 'medium',
    type: 'mcq5',
    points: 3,
    stemTh:
      'กำหนดฟังก์ชันเอกซ์โพเนนเชียล $f(x) = \\left(\\frac{2}{3}\\right)^x$ และ $g(x) = \\left(\\frac{3}{2}\\right)^x$ จงพิจารณาข้อความต่อไปนี้ ข้อใดสรุปได้ถูกต้อง',
    statementsTh: [
      { label: 'ก.', content: 'กราฟของ $f$ และ $g$ ตัดกันที่จุด $(0, 1)$ เพียงจุดเดียว' },
      { label: 'ข.', content: 'กราฟของ $f$ เป็นฟังก์ชันลดตลอดช่วง $\\mathbb{R}$ ดังนั้น $f(-2) < f(1)$' },
      { label: 'ค.', content: 'กราฟของ $f$ และ $g$ สมมาตรกันโดยมีแกน $y$ เป็นแกนสมมาตร' },
    ],
    options: [
      { id: '1', content: 'ข้อความ ก. ถูกต้องเพียงข้อเดียว' },
      { id: '2', content: 'ข้อความ ก. และ ข. ถูกต้องเท่านั้น' },
      { id: '3', content: 'ข้อความ ก. และ ค. ถูกต้องเท่านั้น' },
      { id: '4', content: 'ข้อความ ข. และ ค. ถูกต้องเท่านั้น' },
      { id: '5', content: 'ข้อความ ก. ข. และ ค. ถูกต้องทั้งสามข้อ' },
    ],
    correctOptionId: '3',
    hintsTh: [
      'ตรวจสอบข้อความ ข. ด้วยนิยามฟังก์ชันลด: ถ้า $x_1 < x_2$ แล้ว $f(x_1)$ ต้องมากกว่าหรือน้อยกว่า $f(x_2)$',
      'ตรวจสอบข้อความ ค. โดยลองแทน $-x$ ลงใน $f(x)$ แล้วเทียบกับ $g(x)$',
    ],
    markScheme: [
      {
        marks: 1,
        criterionTh: 'ตรวจสอบ ก. เป็นจริง เพราะ $\\left(\\frac{2}{3}\\right)^x = \\left(\\frac{3}{2}\\right)^x \\iff x = 0$ ได้จุด $(0, 1)$ จุดเดียว',
      },
      {
        marks: 1,
        criterionTh: 'ตรวจสอบ ข. เป็นเท็จ เพราะ $f$ เป็นฟังก์ชันลด เมื่อ $-2 < 1$ ต้องได้ $f(-2) > f(1)$',
        mathLatex: 'f(-2) = \\frac{9}{4} > \\frac{2}{3} = f(1)',
      },
      {
        marks: 1,
        criterionTh: 'ตรวจสอบ ค. เป็นจริง เพราะ $f(-x) = \\left(\\frac{2}{3}\\right)^{-x} = \\left(\\frac{3}{2}\\right)^x = g(x)$',
      },
    ],
    workedSolutionSummaryTh:
      'ข้อความ ก. และ ค. เป็นจริง ส่วน ข. เป็นเท็จเพราะฟังก์ชันลดจะให้ $f(-2) = \\frac{9}{4} > \\frac{2}{3} = f(1)$ จึงตอบข้อ 3',
    examinerTipTh: 'จำคู่สะท้อนแกน $y$ ให้แม่น: กราฟ $y = a^x$ และ $y = \\left(\\frac{1}{a}\\right)^x$ สมมาตรกันข้ามแกน $y$ และตัดกันที่ $(0, 1)$ เสมอ',
    relatedLabId: 'lab-exp-log',
  },
  {
    id: 'q-explog-003',
    topicId: 'exp-log',
    subtopicId: 'exp-powers-graphs',
    examTrack: 'term2',
    difficulty: 'medium',
    type: 'mcq5',
    points: 3,
    stemTh: 'กำหนดฟังก์ชัน $f(x) = 2^{x - 3} + 4$ เส้นกำกับแนวนอนและเรนจ์ของฟังก์ชัน $f$ ตรงกับข้อใด',
    options: [
      { id: '1', content: 'เส้นกำกับ $y = 0$ และ $R_f = (0, \\infty)$', distractorNoteTh: 'ลืมบวกค่าเลื่อนแกนในแนวตั้ง $+4$' },
      { id: '2', content: 'เส้นกำกับ $y = 3$ และ $R_f = (3, \\infty)$', distractorNoteTh: 'สลับค่าเลื่อนแนวนอน $h = 3$ กับค่าเลื่อนแนวตั้ง $k = 4$' },
      { id: '3', content: 'เส้นกำกับ $y = 4$ และ $R_f = [4, \\infty)$', distractorNoteTh: 'ค่า $2^{x - 3}$ ไม่มีทางเป็น $0$ ดังนั้น $f(x)$ ไม่มีทางเท่ากับ $4$ จึงต้องเป็นช่วงเปิด' },
      { id: '4', content: 'เส้นกำกับ $y = 4$ และ $R_f = (4, \\infty)$' },
      { id: '5', content: 'เส้นกำกับ $x = 3$ และ $R_f = (4, \\infty)$', distractorNoteTh: 'กราฟฟังก์ชันเอกซ์โพเนนเชียลมีเส้นกำกับแนวนอน $y = k$ ไม่ใช่เส้นแนวตั้ง' },
    ],
    correctOptionId: '4',
    hintsTh: [
      'เริ่มจากความจริงที่ว่า $2^{x - 3} > 0$ สำหรับทุกจำนวนจริง $x$',
      'บวก $4$ ทั้งสองข้างของอสมการเพื่อหาขอบล่างของค่า $f(x)$ และเส้นกำกับแนวนอน',
    ],
    markScheme: [
      {
        marks: 1,
        criterionTh: 'ระบุว่า $2^{x - 3} > 0$ ทุก $x \\in \\mathbb{R}$ และเข้าใกล้ $0$ เมื่อ $x \\to -\\infty$',
      },
      {
        marks: 1,
        criterionTh: 'สรุปเส้นกำกับแนวนอนได้ถูกต้องคือ $y = 4$',
        mathLatex: 'y = 4',
      },
      {
        marks: 1,
        criterionTh: 'สรุปเรนจ์เป็นช่วงเปิด $(4, \\infty)$ ได้ถูกต้อง',
        mathLatex: 'R_f = (4, \\infty)',
      },
    ],
    workedSolutionSummaryTh:
      'เนื่องจาก $2^{x - 3} > 0$ ทุก $x \\in \\mathbb{R}$ จึงได้ $f(x) = 2^{x - 3} + 4 > 4$ ทำให้มีเส้นกำกับแนวนอนคือ $y = 4$ และเรนจ์คือ $R_f = (4, \\infty)$',
    examinerTipTh: 'ในรูป $y = a^{x - h} + k$ ค่า $h$ เลื่อนกราฟซ้าย-ขวา (ไม่เปลี่ยนเรนจ์) ส่วนค่า $k$ กำหนดเส้นกำกับ $y = k$ และเรนจ์ $(k, \\infty)$',
    relatedLabId: 'lab-exp-log',
  },
  {
    id: 'q-explog-004',
    topicId: 'exp-log',
    subtopicId: 'log-properties-graphs',
    examTrack: 'term2',
    difficulty: 'easy',
    type: 'mcq5',
    points: 3,
    stemTh: 'ค่าของ $\\log_3 81 - \\log_2\\!\\left(\\frac{1}{8}\\right) + \\log_5 1$ เท่ากับข้อใด',
    options: [
      { id: '1', content: '$1$', distractorNoteTh: 'ลืมเครื่องหมายลบซ้อนลบใน $-\\log_2(\\frac{1}{8}) = -(-3) = +3$' },
      { id: '2', content: '$2$', distractorNoteTh: 'จำค่า $\\log_5 1$ เป็น $1$ แทนที่จะเป็น $0$' },
      { id: '3', content: '$6$', distractorNoteTh: 'คำนวณ $\\log_3 81$ ผิดเป็น $3$ แทนที่จะเป็น $4$' },
      { id: '4', content: '$7$' },
      { id: '5', content: '$8$', distractorNoteTh: 'บวก $\\log_5 1$ เป็น $1$ แทนที่จะเป็น $0$' },
    ],
    correctOptionId: '4',
    hintsTh: [
      'เขียนตัวเลขหลังลอกแต่ละพจน์ในรูปเลขยกกำลังของฐานเดียวกัน: $81 = 3^4$ และ $\\frac{1}{8} = 2^{-3}$',
      'ระวังเครื่องหมายลบหน้าพจน์ที่สอง และจำไว้ว่า $\\log_a 1 = 0$ ทุกฐาน $a > 0, a \\neq 1$',
    ],
    markScheme: [
      {
        marks: 1,
        criterionTh: 'คำนวณ $\\log_3 81 = 4$ และ $\\log_5 1 = 0$ ได้ถูกต้อง',
        mathLatex: '\\log_3(3^4) = 4,\\qquad \\log_5 1 = 0',
      },
      {
        marks: 1,
        criterionTh: 'คำนวณ $\\log_2\\left(\\frac{1}{8}\\right) = \\log_2(2^{-3}) = -3$ ได้ถูกต้อง',
        mathLatex: '\\log_2(2^{-3}) = -3',
      },
      {
        marks: 1,
        criterionTh: 'รวมผลลัพธ์อย่างถูกต้องโดยไม่พลาดเครื่องหมายลบซ้อนลบ',
        mathLatex: '4 - (-3) + 0 = 7',
      },
    ],
    workedSolutionSummaryTh:
      'ได้ $\\log_3 81 = 4$, $\\log_2\\left(\\frac{1}{8}\\right) = -3$ และ $\\log_5 1 = 0$ ดังนั้น $4 - (-3) + 0 = 7$',
    relatedLabId: 'lab-exp-log',
  },
  {
    id: 'q-explog-005',
    topicId: 'exp-log',
    subtopicId: 'log-properties-graphs',
    examTrack: 'term2',
    difficulty: 'medium',
    type: 'mcq5',
    points: 3,
    stemTh: 'ค่าของ $\\log_4 27 \\cdot \\log_9 25 \\cdot \\log_5 16$ เท่ากับข้อใด',
    options: [
      { id: '1', content: '$3$', distractorNoteTh: 'ลืมดึงเลขชี้กำลังของ $16 = 2^4$ หรือหารด้วยเลขชี้กำลังที่ฐานผิด' },
      { id: '2', content: '$4$', distractorNoteTh: 'ดึงเลขชี้กำลังจากฐาน $4 = 2^2$ และ $9 = 3^2$ ไม่ครบถ้วน' },
      { id: '3', content: '$6$' },
      { id: '4', content: '$8$', distractorNoteTh: 'คำนวณพจน์ $\\log_9 25 = \\log_{3^2}(5^2) = \\log_3 5$ เกินมา $2$ เท่า' },
      { id: '5', content: '$12$', distractorNoteTh: 'ลืมหารด้วยเลขชี้กำลัง $2$ ของฐาน $4 = 2^2$' },
    ],
    correctOptionId: '3',
    hintsTh: [
      'ใช้สมบัติ $\\log_{a^n}(b^k) = \\frac{k}{n}\\log_a b$ แปลงฐาน $4, 9$ และค่าหลังลอก $27, 25, 16$ ให้เป็นฐานจำนวนเฉพาะ $2, 3, 5$',
      'ใช้สูตรเปลี่ยนฐาน $\\log_2 3 \\cdot \\log_3 5 \\cdot \\log_5 2 = 1$ เพื่อตัดทอนผลคูณลูกโซ่',
    ],
    markScheme: [
      {
        marks: 1,
        criterionTh: 'จัดรูปแต่ละพจน์ด้วยกฎเลขชี้กำลัง $\\log_{a^n}(b^k) = \\frac{k}{n}\\log_a b$',
        mathLatex: '\\log_4 27 = \\frac{3}{2}\\log_2 3,\\quad \\log_9 25 = \\log_3 5,\\quad \\log_5 16 = 4\\log_5 2',
      },
      {
        marks: 1,
        criterionTh: 'ใช้สูตรเปลี่ยนฐานลดรูปผลคูณ $\\log_2 3 \\cdot \\log_3 5 \\cdot \\log_5 2 = 1$',
        mathLatex: '\\frac{\\log 3}{\\log 2} \\cdot \\frac{\\log 5}{\\log 3} \\cdot \\frac{\\log 2}{\\log 5} = 1',
      },
      {
        marks: 1,
        criterionTh: 'คูณสัมประสิทธิ์ทั้งหมดได้ผลลัพธ์เท่ากับ $6$',
        mathLatex: '\\frac{3}{2} \\cdot 1 \\cdot 4 = 6',
      },
    ],
    workedSolutionSummaryTh:
      'แปลงทุกพจน์ด้วยสูตรเปลี่ยนฐานได้ $\\frac{3\\log 3}{2\\log 2} \\cdot \\frac{2\\log 5}{2\\log 3} \\cdot \\frac{4\\log 2}{\\log 5} = \\frac{3 \\cdot 2 \\cdot 4}{2 \\cdot 2} = 6$',
    examinerTipTh: 'เมื่อเห็นลอการิทึมคูณกันหลายพจน์ ให้รีบแยกตัวเลขเป็นกำลังของจำนวนเฉพาะแล้วใช้สูตรเปลี่ยนฐานตัดทอนทีเดียว',
    relatedLabId: 'lab-exp-log',
  },
  {
    id: 'q-explog-006',
    topicId: 'exp-log',
    subtopicId: 'log-properties-graphs',
    examTrack: 'term2',
    difficulty: 'hard',
    type: 'mcq5',
    points: 3,
    stemTh:
      'กำหนดให้ $a > 0, a \\neq 1$ และ $x, y > 0$ จงพิจารณาข้อความต่อไปนี้ ข้อใดสรุปได้ถูกต้อง',
    statementsTh: [
      {
        label: 'ก.',
        content: 'กราฟของ $y = \\log_a x$ เป็นภาพสะท้อนของกราฟ $y = a^x$ ข้ามเส้นตรง $y = x$ และตัดแกน $x$ ที่จุด $(1, 0)$ เสมอ',
      },
      {
        label: 'ข.',
        content: 'สำหรับทุกจำนวนจริงบวก $x, y$ จะได้ว่า $\\log_a(x + y) = \\log_a x + \\log_a y$',
      },
      {
        label: 'ค.',
        content: 'ถ้า $h(x) = \\log_{x - 1}(7 - x)$ แล้วโดเมนของฟังก์ชัน $h$ คือ $(1, 2) \\cup (2, 7)$',
      },
    ],
    options: [
      { id: '1', content: 'ข้อความ ก. ถูกต้องเพียงข้อเดียว' },
      { id: '2', content: 'ข้อความ ก. และ ข. ถูกต้องเท่านั้น' },
      { id: '3', content: 'ข้อความ ข. และ ค. ถูกต้องเท่านั้น' },
      { id: '4', content: 'ข้อความ ก. และ ค. ถูกต้องเท่านั้น' },
      { id: '5', content: 'ข้อความ ก. ข. และ ค. ถูกต้องทั้งสามข้อ' },
    ],
    correctOptionId: '4',
    hintsTh: [
      'ลองแทน $x = 1, y = 1$ ลงในข้อความ ข. เพื่อตรวจสอบว่าเป็นเอกลักษณ์จริงหรือไม่',
      'ในข้อความ ค. ต้องตั้งเงื่อนไขครบทั้ง $3$ ข้อ: ฐาน $x - 1 > 0$, ฐาน $x - 1 \\neq 1$ และค่าหลังลอก $7 - x > 0$',
    ],
    markScheme: [
      {
        marks: 1,
        criterionTh: 'ตรวจสอบ ก. เป็นจริง เพราะ $y = \\log_a x$ เป็นอินเวอร์สของ $y = a^x$ จึงสะท้อนข้าม $y = x$ และผ่าน $(1, 0)$',
      },
      {
        marks: 1,
        criterionTh: 'ตรวจสอบ ข. เป็นเท็จ เพราะกฎผลบวกใช้กับ $\\log_a(xy)$ ไม่ใช่ $\\log_a(x + y)$ (เช่น $x=y=1$ ได้ $\\log_a 2 \\neq 0$)',
      },
      {
        marks: 1,
        criterionTh: 'ตรวจสอบ ค. เป็นจริง จาก $x - 1 > 0$, $x - 1 \\neq 1$ และ $7 - x > 0$ ได้ $D_h = (1, 2) \\cup (2, 7)$',
        mathLatex: 'x > 1,\\; x \\neq 2,\\; x < 7 \\implies D_h = (1, 2) \\cup (2, 7)',
      },
    ],
    workedSolutionSummaryTh:
      'ข้อความ ก. และ ค. เป็นจริง ส่วน ข. เป็นเท็จ (ลอกไม่สามารถกระจายเข้าผลบวกได้) จึงตอบข้อ 4',
    examinerTipTh: 'เมื่อตัวแปร $x$ อยู่ที่ฐานของลอการิทึม อย่าลืมหักจุดที่ทำให้ฐานเท่ากับ $1$ ออกเสมอ มิฉะนั้นจะได้ช่วง $(1, 7)$ ซึ่งผิด',
    relatedLabId: 'lab-exp-log',
  },
  {
    id: 'q-explog-007',
    topicId: 'exp-log',
    subtopicId: 'exp-log-equations-inequalities',
    examTrack: 'term2',
    difficulty: 'medium',
    type: 'mcq5',
    points: 3,
    stemTh: 'เซตคำตอบของอสมการ $\\left(\\frac{1}{3}\\right)^{2x - 1} \\ge \\frac{1}{27}$ ตรงกับข้อใด',
    options: [
      { id: '1', content: '$(-\\infty, 2]$' },
      { id: '2', content: '$[2, \\infty)$', distractorNoteTh: 'ลืมกลับเครื่องหมายอสมการเมื่อปลดฐาน $a = \\frac{1}{3} \\in (0, 1)$' },
      { id: '3', content: '$(-\\infty, -1]$', distractorNoteTh: 'แปลง $\\frac{1}{27}$ เป็น $\\left(\\frac{1}{3}\\right)^{-3}$ ซึ่งผิดเครื่องหมายเลขชี้กำลัง' },
      { id: '4', content: '$[-1, \\infty)$', distractorNoteTh: 'แปลงเลขชี้กำลังของ $\\frac{1}{27}$ ผิดและไม่กลับเครื่องหมาย' },
      { id: '5', content: '$(-\\infty, 2)$', distractorNoteTh: 'โจทย์เป็นเครื่องหมาย $\\ge$ จึงต้องรวมจุดปลาย $x = 2$ ด้วย' },
    ],
    correctOptionId: '1',
    hintsTh: [
      'เขียนด้านขวาให้อยู่ในฐาน $\\frac{1}{3}$ เดียวกับด้านซ้าย: $\\frac{1}{27} = \\left(\\frac{1}{3}\\right)^3$',
      'เนื่องจากฐาน $\\frac{1}{3}$ อยู่ระหว่าง $0$ กับ $1$ (ฟังก์ชันลด) ต้องกลับเครื่องหมายจาก $\\ge$ เป็น $\\le$',
    ],
    markScheme: [
      {
        marks: 1,
        criterionTh: 'ทำฐานทั้งสองข้างให้เท่ากันเป็นฐาน $\\frac{1}{3}$',
        mathLatex: '\\left(\\frac{1}{3}\\right)^{2x - 1} \\ge \\left(\\frac{1}{3}\\right)^3',
      },
      {
        marks: 1,
        criterionTh: 'ปลดฐานพร้อมกลับเครื่องหมายอสมการเพราะ $0 < \\frac{1}{3} < 1$',
        mathLatex: '2x - 1 \\le 3',
      },
      {
        marks: 1,
        criterionTh: 'แก้อสมการเชิงเส้นและเขียนเซตคำตอบได้ถูกต้อง',
        mathLatex: '2x \\le 4 \\implies x \\le 2 \\implies (-\\infty, 2]',
      },
    ],
    workedSolutionSummaryTh:
      'จัดรูปเป็น $\\left(\\frac{1}{3}\\right)^{2x - 1} \\ge \\left(\\frac{1}{3}\\right)^3$ เพราะฐาน $\\frac{1}{3} \\in (0, 1)$ จึงกลับเครื่องหมายเป็น $2x - 1 \\le 3$ ได้ $x \\le 2$ หรือ $(-\\infty, 2]$',
    examinerTipTh: 'หากไม่อยากจำเรื่องกลับเครื่องหมาย สามารถเปลี่ยนทั้งสองข้างเป็นฐาน $3 > 1$ ได้เช่นกัน: $3^{-(2x - 1)} \\ge 3^{-3} \\iff -2x + 1 \\ge -3 \\iff x \\le 2$',
    relatedLabId: 'lab-exp-log',
  },
  {
    id: 'q-explog-008',
    topicId: 'exp-log',
    subtopicId: 'exp-log-equations-inequalities',
    examTrack: 'term2',
    difficulty: 'hard',
    type: 'mcq5',
    points: 3,
    stemTh: 'เซตคำตอบของอสมการ $\\log_{\\frac{1}{2}}(x - 3) > -3$ ตรงกับข้อใด',
    options: [
      { id: '1', content: '$(-\\infty, 11)$', distractorNoteTh: 'ลืมอินเตอร์เซกต์กับเงื่อนไขโดเมนหลังลอก $x - 3 > 0$' },
      { id: '2', content: '$(11, \\infty)$', distractorNoteTh: 'ลืมกลับเครื่องหมายอสมการเมื่อปลดลอกฐาน $\\frac{1}{2} \\in (0, 1)$' },
      { id: '3', content: '$(3, 11)$' },
      { id: '4', content: '$[3, 11]$', distractorNoteTh: 'ที่ $x = 3$ ค่าหลังลอกเป็น $0$ ไม่นิยาม และโจทย์เป็นอสมการเคร่งครัด $>$' },
      { id: '5', content: '$(3, 9)$', distractorNoteTh: 'คำนวณ $\\left(\\frac{1}{2}\\right)^{-3}$ ผิดเป็น $6$ แทนที่จะเป็น $8$' },
    ],
    correctOptionId: '3',
    hintsTh: [
      'ตั้งเงื่อนไขโดเมนหลังลอกก่อนเสมอ: $x - 3 > 0 \\implies x > 3$',
      'ปลดลอการิทึมฐาน $\\frac{1}{2} \\in (0, 1)$ โดยกลับเครื่องหมาย $>$ เป็น $<$ แล้วคำนวณ $\\left(\\frac{1}{2}\\right)^{-3} = 2^3 = 8$',
    ],
    markScheme: [
      {
        marks: 1,
        criterionTh: 'กำหนดเงื่อนไขโดเมนของลอการิทึมได้ถูกต้องคือ $x - 3 > 0 \\implies x > 3$',
        mathLatex: 'x - 3 > 0 \\implies x > 3',
      },
      {
        marks: 1,
        criterionTh: 'ปลดลอการิทึมฐาน $\\frac{1}{2}$ พร้อมกลับเครื่องหมายอสมการได้ $x < 11$',
        mathLatex: 'x - 3 < \\left(\\frac{1}{2}\\right)^{-3} = 8 \\implies x < 11',
      },
      {
        marks: 1,
        criterionTh: 'อินเตอร์เซกต์ทั้งสองเงื่อนไขได้ช่วงคำตอบ $(3, 11)$',
        mathLatex: '(3, \\infty) \\cap (-\\infty, 11) = (3, 11)',
      },
    ],
    workedSolutionSummaryTh:
      'เงื่อนไขโดเมนให้ $x > 3$ และจากการปลดลอกฐาน $\\frac{1}{2}$ (กลับเครื่องหมาย) ได้ $x - 3 < 8 \\implies x < 11$ อินเตอร์เซกต์กันจึงได้ $(3, 11)$',
    examinerTipTh: 'ทุกครั้งที่เจอโจทย์อสมการลอการิทึม ให้เขียนเงื่อนไขหลังลอก $> 0$ ไว้บนสุดของกระดาษทดก่อนเริ่มแก้อสมการเสมอ',
    relatedLabId: 'lab-exp-log',
  },
  {
    id: 'q-explog-009',
    topicId: 'exp-log',
    subtopicId: 'exp-log-equations-inequalities',
    examTrack: 'term2',
    difficulty: 'medium',
    type: 'numeric_fill',
    points: 5,
    stemTh: 'จงหาผลบวกของคำตอบที่เป็นจำนวนจริงทั้งหมดของสมการ $4^x - 12 \\cdot 2^x + 32 = 0$',
    numericSpec: {
      gradingMode: 'omr_numeric',
      expectedValue: 5,
      canonicalLatex: '5',
      canonicalDisplayTh: '5 (OMR: 0005.00)',
      nonNegativeOnly: true,
      omrPreview: true,
    },
    hintsTh: [
      'เขียน $4^x = (2^x)^2$ แล้วแทนตัวแปร $t = 2^x > 0$ เพื่อแปลงเป็นสมการกำลังสอง $t^2 - 12t + 32 = 0$',
      'เมื่อแยกตัวประกอบได้ค่า $t$ ทั้งสองตัวแล้ว อย่าลืมแปลงกลับเป็นค่า $x$ จาก $2^x = t$ ก่อนนำคำตอบ $x$ มาบวกกัน',
    ],
    markScheme: [
      {
        marks: 2,
        criterionTh: 'แทนตัวแปร $t = 2^x > 0$ เพื่อจัดรูปเป็นสมการกำลังสองและแยกตัวประกอบ',
        mathLatex: 't^2 - 12t + 32 = 0 \\implies (t - 4)(t - 8) = 0',
      },
      {
        marks: 2,
        criterionTh: 'แปลงค่า $t = 4, 8$ กลับเป็นคำตอบของตัวแปร $x$',
        mathLatex: '2^x = 4 \\implies x = 2,\\qquad 2^x = 8 \\implies x = 3',
      },
      {
        marks: 1,
        criterionTh: 'คำนวณผลบวกของคำตอบทั้งหมดได้ $2 + 3 = 5$',
        mathLatex: 'x_1 + x_2 = 2 + 3 = 5',
      },
    ],
    workedSolutionSummaryTh:
      'ให้ $t = 2^x > 0$ จะได้ $(t - 4)(t - 8) = 0$ นั่นคือ $2^x = 4$ ($x = 2$) หรือ $2^x = 8$ ($x = 3$) ดังนั้นผลบวกของคำตอบคือ $2 + 3 = 5$',
    examinerTipTh: 'วิธีลัดตรวจคำตอบ: เมื่อราก $t_1, t_2 > 0$ ทั้งคู่ ผลคูณ $t_1 t_2 = 2^{x_1 + x_2} = 32 = 2^5$ จึงได้ $x_1 + x_2 = 5$ ทันที',
    relatedLabId: 'lab-exp-log',
  },
  {
    id: 'q-explog-010',
    topicId: 'exp-log',
    subtopicId: 'exp-log-equations-inequalities',
    examTrack: 'term2',
    difficulty: 'hard',
    type: 'numeric_fill',
    points: 5,
    stemTh: 'จงหาคำตอบ $x$ ที่เป็นจำนวนจริงของสมการ $\\log_2(x - 2) + \\log_2(x - 5) = 2$',
    numericSpec: {
      gradingMode: 'omr_numeric',
      expectedValue: 6,
      canonicalLatex: '6',
      canonicalDisplayTh: '6 (OMR: 0006.00)',
      nonNegativeOnly: true,
      omrPreview: true,
    },
    hintsTh: [
      'ตั้งเงื่อนไขโดเมนก่อนรวมลอการิทึม: $x - 2 > 0$ และ $x - 5 > 0$ นั่นคือต้องได้ $x > 5$',
      'ใช้กฎผลคูณรวมเป็น $\\log_2\\bigl((x - 2)(x - 5)\\bigr) = 2$ แล้วเปลี่ยนเป็น $(x - 2)(x - 5) = 2^2 = 4$ และตัดรากปลอมที่ไม่สอดคล้องกับ $x > 5$',
    ],
    markScheme: [
      {
        marks: 1,
        criterionTh: 'ระบุเงื่อนไขโดเมนหลังลอกได้ถูกต้องคือ $x - 2 > 0$ และ $x - 5 > 0$ จึงได้ $x > 5$',
        mathLatex: 'x > 2 \\;\\land\\; x > 5 \\implies x > 5',
      },
      {
        marks: 2,
        criterionTh: 'รวมลอการิทึมและแปลงเป็นสมการกำลังสองได้ถูกต้อง',
        mathLatex: '(x - 2)(x - 5) = 2^2 \\implies x^2 - 7x + 6 = 0',
      },
      {
        marks: 2,
        criterionTh: 'แยกตัวประกอบได้ $x = 6$ หรือ $x = 1$ และตัดรากปลอม $x = 1$ ออกตามเงื่อนไข $x > 5$',
        mathLatex: '(x - 6)(x - 1) = 0 \\implies x = 6',
      },
    ],
    workedSolutionSummaryTh:
      'เงื่อนไขโดเมนคือ $x > 5$ จากสมการรวมได้ $(x - 2)(x - 5) = 4 \\implies x^2 - 7x + 6 = (x - 6)(x - 1) = 0$ เมื่อตรวจเงื่อนไข $x > 5$ ต้องตัด $x = 1$ ทิ้ง เหลือคำตอบเดียวคือ $x = 6$',
    examinerTipTh: 'แทน $x = 6$ กลับลงสมการเดิมเพื่อตรวจซ้ำ: $\\log_2(4) + \\log_2(1) = 2 + 0 = 2$ ถูกต้องแม่นยำ',
    relatedLabId: 'lab-exp-log',
  },
];
