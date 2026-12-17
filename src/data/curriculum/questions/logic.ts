import type { Question } from '../../../types';

export const LOGIC_QUESTIONS: readonly Question[] = [
  {
    id: 'q-logic-001',
    topicId: 'logic',
    subtopicId: 'logic-propositions-tables',
    examTrack: 'term1',
    difficulty: 'easy',
    type: 'mcq5',
    points: 3,
    stemTh:
      'กำหนดให้ $p$ และ $r$ มีค่าความจริงเป็น $T$ ส่วน $q$ มีค่าความจริงเป็น $F$ ประพจน์ในข้อใดต่อไปนี้มีค่าความจริงเป็น $F$',
    options: [
      { id: '1', content: '$(p \\land q) \\to r$', distractorNoteTh: 'ได้ $(T \\land F) \\to T \\equiv F \\to T \\equiv T$' },
      { id: '2', content: '$(p \\to \\sim q) \\lor q$', distractorNoteTh: 'ได้ $(T \\to T) \\lor F \\equiv T \\lor F \\equiv T$' },
      { id: '3', content: '$(q \\leftrightarrow \\sim p) \\land r$', distractorNoteTh: 'ได้ $(F \\leftrightarrow F) \\land T \\equiv T \\land T \\equiv T$' },
      { id: '4', content: '$(p \\land r) \\to (q \\lor \\sim r)$' },
      { id: '5', content: '$\\sim(p \\land q) \\leftrightarrow r$', distractorNoteTh: 'ได้ $\\sim F \\leftrightarrow T \\equiv T \\leftrightarrow T \\equiv T$' },
    ],
    correctOptionId: '4',
    hintsTh: [
      'แทนค่า $p \\equiv T$, $q \\equiv F$, $r \\equiv T$ และ $\\sim p \\equiv F$, $\\sim q \\equiv T$, $\\sim r \\equiv F$ ลงในวงเล็บย่อยก่อน',
      'มองหาตัวเชื่อม $\\to$ ที่ส่วนหน้าเป็น $T$ และส่วนหลังเป็น $F$',
    ],
    markScheme: [
      { marks: 1, criterionTh: 'หาค่าความจริงของวงเล็บหน้าในข้อ 4 ได้ $p \\land r \\equiv T \\land T \\equiv T$' },
      { marks: 1, criterionTh: 'หาค่าความจริงของวงเล็บหลังในข้อ 4 ได้ $q \\lor \\sim r \\equiv F \\lor F \\equiv F$' },
      {
        marks: 1,
        criterionTh: 'เชื่อมด้วยตัวเชื่อมถ้า...แล้ว...ได้ $T \\to F \\equiv F$',
        mathLatex: '(p \\land r) \\to (q \\lor \\sim r) \\equiv T \\to F \\equiv F',
      },
    ],
    workedSolutionSummaryTh:
      'ในตัวเลือก 4 ได้ $p \\land r \\equiv T$ และ $q \\lor \\sim r \\equiv F \\lor F \\equiv F$ ดังนั้น $T \\to F \\equiv F$ ส่วนตัวเลือกอื่นมีค่าความจริงเป็น $T$ ทั้งหมด',
    examinerTipTh: 'หากเห็นตัวเชื่อม $\\to$ และส่วนหน้าเป็น $F$ เช่นในข้อ 1 สามารถสรุปเป็น $T$ ได้ทันทีโดยไม่ต้องคิดส่วนหลัง',
    relatedLabId: 'lab-logic',
  },
  {
    id: 'q-logic-002',
    topicId: 'logic',
    subtopicId: 'logic-propositions-tables',
    examTrack: 'term1',
    difficulty: 'easy',
    type: 'mcq5',
    points: 3,
    stemTh:
      'กำหนดให้ประพจน์ $(p \\land \\sim q) \\to (r \\lor \\sim s)$ มีค่าความจริงเป็น $F$ ข้อใดระบุค่าความจริงของ $p, q, r, s$ ตามลำดับได้ถูกต้อง',
    options: [
      { id: '1', content: '$T, T, F, T$', distractorNoteTh: 'ลืมกลับค่าความจริงจาก $\\sim q \\equiv T$ เป็น $q \\equiv F$' },
      { id: '2', content: '$T, F, F, T$' },
      { id: '3', content: '$T, F, F, F$', distractorNoteTh: 'ลืมกลับค่าความจริงจาก $\\sim s \\equiv F$ เป็น $s \\equiv T$' },
      { id: '4', content: '$F, T, T, F$', distractorNoteTh: 'กลับค่าความจริงของทั้ง $4$ ตัวแปรตรงข้ามทั้งหมด' },
      { id: '5', content: '$T, F, T, F$', distractorNoteTh: 'ถ้า $r \\equiv T$ จะได้ $r \\lor \\sim s \\equiv T$ ทำให้ทั้งประโยคเป็น $T$' },
    ],
    correctOptionId: '2',
    hintsTh: [
      'ประพจน์รูป $A \\to B$ เป็นเท็จกรณีเดียวเมื่อ $A \\equiv T$ และ $B \\equiv F$',
      'จาก $p \\land \\sim q \\equiv T$ และ $r \\lor \\sim s \\equiv F$ อย่าลืมกลับค่าความจริงของตัวที่มีนิเสธ $\\sim$',
    ],
    markScheme: [
      {
        marks: 1,
        criterionTh: 'แยกเงื่อนไขจาก $\\to$ เป็นเท็จได้ $p \\land \\sim q \\equiv T$ และ $r \\lor \\sim s \\equiv F$',
      },
      { marks: 1, criterionTh: 'หา $p \\equiv T$ และ $q \\equiv F$ จาก $p \\land \\sim q \\equiv T$' },
      {
        marks: 1,
        criterionTh: 'หา $r \\equiv F$ และ $s \\equiv T$ จาก $r \\lor \\sim s \\equiv F$',
        mathLatex: '(p, q, r, s) = (T, F, F, T)',
      },
    ],
    workedSolutionSummaryTh:
      'จาก $(p \\land \\sim q) \\to (r \\lor \\sim s) \\equiv F$ บังคับให้ $p \\equiv T, \\sim q \\equiv T$ (ได้ $q \\equiv F$) และ $r \\equiv F, \\sim s \\equiv F$ (ได้ $s \\equiv T$) จึงตอบ $T, F, F, T$',
    examinerTipTh: 'ทุกครั้งที่เจอ $\\sim q \\equiv T$ หรือ $\\sim s \\equiv F$ ให้เขียนค่าของ $q$ และ $s$ แยกออกมาชัดเจนก่อนเลือกคำตอบ',
    relatedLabId: 'lab-logic',
  },
  {
    id: 'q-logic-003',
    topicId: 'logic',
    subtopicId: 'logic-propositions-tables',
    examTrack: 'term1',
    difficulty: 'medium',
    type: 'mcq5',
    points: 3,
    stemTh:
      'กำหนดให้ $p, q, r$ เป็นประพจน์ โดยที่ $(p \\to q) \\lor (r \\to q)$ มีค่าความจริงเป็น $F$ จงพิจารณาข้อความต่อไปนี้ ข้อใดสรุปได้ถูกต้อง',
    statementsTh: [
      { label: 'ก.', content: '$p \\land r$ มีค่าความจริงเป็น $T$' },
      { label: 'ข.', content: '$(p \\leftrightarrow r) \\to q$ มีค่าความจริงเป็น $T$' },
      { label: 'ค.', content: '$(q \\to p) \\land (\\sim q \\lor r)$ มีค่าความจริงเป็น $T$' },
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
      'ตัวเชื่อมหลักคือ $\\lor$ ที่เป็น $F$ แสดงว่าทั้ง $p \\to q$ และ $r \\to q$ ต้องเป็น $F$ พร้อมกัน',
      'เมื่อได้ $(p, q, r) = (T, F, T)$ แล้ว ให้นำไปแทนใน ก. ข. ค. ทีละข้อ',
    ],
    markScheme: [
      {
        marks: 1,
        criterionTh: 'หาค่าความจริงได้ $p \\equiv T, q \\equiv F, r \\equiv T$ และยืนยันว่า ก. ถูกต้อง ($T \\land T \\equiv T$)',
      },
      {
        marks: 1,
        criterionTh: 'ตรวจสอบ ข. ได้ $(T \\leftrightarrow T) \\to F \\equiv T \\to F \\equiv F$ จึงไม่ถูกต้อง',
        mathLatex: '(p \\leftrightarrow r) \\to q \\equiv T \\to F \\equiv F',
      },
      {
        marks: 1,
        criterionTh: 'ตรวจสอบ ค. ได้ $(F \\to T) \\land (T \\lor T) \\equiv T \\land T \\equiv T$ จึงถูกต้อง',
      },
    ],
    workedSolutionSummaryTh:
      'จาก $(p \\to q) \\lor (r \\to q) \\equiv F$ ได้ $p \\equiv T, q \\equiv F, r \\equiv T$ ทำให้ ก. เป็นจริง, ข. เป็นเท็จ ($T \\to F \\equiv F$) และ ค. เป็นจริง จึงตอบข้อ 3',
    relatedLabId: 'lab-logic',
  },
  {
    id: 'q-logic-004',
    topicId: 'logic',
    subtopicId: 'logic-equivalence-tautology',
    examTrack: 'term1',
    difficulty: 'easy',
    type: 'mcq5',
    points: 3,
    stemTh: 'นิเสธของประพจน์ $(p \\lor q) \\to r$ สมมูลกับประพจน์ในข้อใด',
    options: [
      { id: '1', content: '$(p \\lor q) \\land \\sim r$' },
      { id: '2', content: '$(\\sim p \\land \\sim q) \\to \\sim r$', distractorNoteTh: 'ใส่นิเสธทั้งหน้าและหลังโดยไม่เปลี่ยน $\\to$ เป็น $\\land$' },
      { id: '3', content: '$(p \\land q) \\land \\sim r$', distractorNoteTh: 'เผลอกลับ $\\lor$ ในส่วนหน้าเป็น $\\land$ ทั้งที่ส่วนหน้าไม่ถูกใส่นิเสธ' },
      { id: '4', content: '$(\\sim p \\land \\sim q) \\lor r$', distractorNoteTh: 'รูปนี้สมมูลกับประพจน์เดิม $(p \\lor q) \\to r$ ไม่ใช่นิเสธ' },
      { id: '5', content: '$\\sim(p \\lor q) \\land r$', distractorNoteTh: 'สลับตำแหน่งการใส่นิเสธผิดข้าง' },
    ],
    correctOptionId: '1',
    hintsTh: [
      'ใช้สูตรนิเสธของถ้า...แล้ว...: $\\sim(A \\to B) \\equiv A \\land \\sim B$',
      'แทน $A = p \\lor q$ และ $B = r$ โดยไม่ต้องใส่นิเสธที่ $A$',
    ],
    markScheme: [
      { marks: 1, criterionTh: 'เลือกใช้เอกลักษณ์ $\\sim(A \\to B) \\equiv A \\land \\sim B$ ได้ถูกต้อง' },
      {
        marks: 2,
        criterionTh: 'แทน $A = p \\lor q$ และ $B = r$ ได้คำตอบ $(p \\lor q) \\land \\sim r$',
        mathLatex: '\\sim\\bigl((p \\lor q) \\to r\\bigr) \\equiv (p \\lor q) \\land \\sim r',
      },
    ],
    workedSolutionSummaryTh:
      'จาก $\\sim(A \\to B) \\equiv A \\land \\sim B$ เมื่อแทน $A = p \\lor q$ และ $B = r$ จะได้ $(p \\lor q) \\land \\sim r$ ทันที',
    examinerTipTh: 'จำให้แม่นว่านิเสธของ $A \\to B$ คือกรณีที่ทำให้ $A \\to B$ เป็นเท็จ นั่นคือหน้าจริง ($A$) และหลังเท็จ ($\\sim B$)',
    relatedLabId: 'lab-logic',
  },
  {
    id: 'q-logic-005',
    topicId: 'logic',
    subtopicId: 'logic-equivalence-tautology',
    examTrack: 'term1',
    difficulty: 'medium',
    type: 'mcq5',
    points: 3,
    stemTh: 'ประพจน์ในข้อใดต่อไปนี้ **สมมูล** กับประพจน์ $(p \\to q) \\land (p \\to r)$',
    options: [
      { id: '1', content: '$p \\to (q \\lor r)$', distractorNoteTh: 'สลับตัวเชื่อมระหว่าง $q$ กับ $r$ เป็น $\\lor$ แทน $\\land$' },
      { id: '2', content: '$p \\to (q \\land r)$' },
      { id: '3', content: '$(q \\land r) \\to p$', distractorNoteTh: 'สลับทิศลูกศรเป็นบทกลับ (Converse) ซึ่งไม่สมมูล' },
      { id: '4', content: '$(p \\land q) \\to r$', distractorNoteTh: 'สมมูลกับ $p \\to (q \\to r)$ ไม่ใช่ $(p \\to q) \\land (p \\to r)$' },
      { id: '5', content: '$\\sim p \\land (q \\land r)$', distractorNoteTh: 'เมื่อดึง $\\sim p$ ออกมา ตัวเชื่อมที่เหลือต้องเป็น $\\lor$ ไม่ใช่ $\\land$' },
    ],
    correctOptionId: '2',
    hintsTh: [
      'แปลงตัวเชื่อม $\\to$ ทั้งสองวงเล็บให้อยู่ในรูป $\\lor$ โดยใช้ $p \\to q \\equiv \\sim p \\lor q$',
      'ใช้กฎการแจกแจงดึงตัวร่วม $\\sim p \\lor$ ออกมา แล้วแปลงกลับเป็นตัวเชื่อม $\\to$',
    ],
    markScheme: [
      {
        marks: 1,
        criterionTh: 'แปลงเป็นตัวเชื่อมหรือได้ $(\\sim p \\lor q) \\land (\\sim p \\lor r)$',
        mathLatex: '(p \\to q) \\land (p \\to r) \\equiv (\\sim p \\lor q) \\land (\\sim p \\lor r)',
      },
      { marks: 1, criterionTh: 'ดึงตัวร่วมด้วยกฎการแจกแจงได้ $\\sim p \\lor (q \\land r)$' },
      {
        marks: 1,
        criterionTh: 'แปลงกลับเป็นตัวเชื่อมถ้า...แล้ว...ได้ $p \\to (q \\land r)$',
        mathLatex: '\\sim p \\lor (q \\land r) \\equiv p \\to (q \\land r)',
      },
    ],
    workedSolutionSummaryTh:
      'แปลง $(p \\to q) \\land (p \\to r) \\equiv (\\sim p \\lor q) \\land (\\sim p \\lor r) \\equiv \\sim p \\lor (q \\land r) \\equiv p \\to (q \\land r)$ จึงตอบข้อ 2',
    relatedLabId: 'lab-logic',
  },
  {
    id: 'q-logic-006',
    topicId: 'logic',
    subtopicId: 'logic-equivalence-tautology',
    examTrack: 'term1',
    difficulty: 'hard',
    type: 'mcq5',
    points: 3,
    stemTh: 'กำหนดให้ $p, q, r$ เป็นประพจน์ใดๆ จงพิจารณาข้อความต่อไปนี้ ข้อใดสรุปได้ถูกต้อง',
    statementsTh: [
      { label: 'ก.', content: 'ประพจน์ $\\bigl((p \\to q) \\land (q \\to r)\\bigr) \\to (p \\to r)$ เป็นสัจนิรันดร์' },
      { label: 'ข.', content: 'ประพจน์ $\\bigl((p \\lor q) \\land \\sim p\\bigr) \\to q$ เป็นสัจนิรันดร์' },
      { label: 'ค.', content: 'ประพจน์ $\\bigl((p \\to q) \\land q\\bigr) \\to p$ เป็นสัจนิรันดร์' },
    ],
    options: [
      { id: '1', content: 'ข้อความ ก. ถูกต้องเพียงข้อเดียว' },
      { id: '2', content: 'ข้อความ ก. และ ข. ถูกต้องเท่านั้น' },
      { id: '3', content: 'ข้อความ ก. และ ค. ถูกต้องเท่านั้น' },
      { id: '4', content: 'ข้อความ ข. และ ค. ถูกต้องเท่านั้น' },
      { id: '5', content: 'ข้อความ ก. ข. และ ค. ถูกต้องทั้งสามข้อ' },
    ],
    correctOptionId: '2',
    hintsTh: [
      'ใช้วิธีจับเท็จโดยสมมติให้ตัวเชื่อมหลัก $\\to$ เป็น $F$ เพื่อตรวจสอบทีละข้อความ',
      'ในข้อความ ค. ลองแทน $p \\equiv F$ และ $q \\equiv T$ เพื่อตรวจดูว่ามีกรณีค้านหรือไม่',
    ],
    markScheme: [
      {
        marks: 1,
        criterionTh: 'จับเท็จ ก.: $p \\to r \\equiv F \\Rightarrow p \\equiv T, r \\equiv F$ และ $p \\to q \\equiv T \\Rightarrow q \\equiv T$ ขัดแย้งกับ $q \\to r \\equiv T$ จึงเป็นสัจนิรันดร์',
      },
      {
        marks: 1,
        criterionTh: 'จับเท็จ ข.: $q \\equiv F, \\sim p \\equiv T \\Rightarrow p \\equiv F$ ขัดแย้งกับ $p \\lor q \\equiv T$ จึงเป็นสัจนิรันดร์',
      },
      {
        marks: 1,
        criterionTh: 'ตรวจสอบ ค.: กรณี $p \\equiv F, q \\equiv T$ ทำให้ $(F \\to T) \\land T \\to F \\equiv T \\to F \\equiv F$ จึงไม่เป็นสัจนิรันดร์',
        mathLatex: '\\bigl((F \\to T) \\land T\\bigr) \\to F \\equiv T \\to F \\equiv F',
      },
    ],
    workedSolutionSummaryTh:
      'ก. (กฎถ่ายทอด) และ ข. (กฎตัดตัวเลือก) เป็นสัจนิรันดร์ทั้งคู่ ส่วน ค. ไม่เป็นสัจนิรันดร์เพราะกรณี $p \\equiv F, q \\equiv T$ ทำให้เป็นเท็จ จึงตอบข้อ 2',
    examinerTipTh: 'ข้อ ค. คือกับดักการอ้างเหตุผลที่พบบ่อย (จาก $p \\to q$ และ $q$ ไม่สามารถสรุป $p$ ได้)',
    relatedLabId: 'lab-logic',
  },
  {
    id: 'q-logic-007',
    topicId: 'logic',
    subtopicId: 'logic-quantifiers',
    examTrack: 'term1',
    difficulty: 'easy',
    type: 'mcq5',
    points: 3,
    stemTh: 'นิเสธของประพจน์ $\\exists x [x > 0 \\land x^2 \\le 4]$ สมมูลกับข้อใด',
    options: [
      { id: '1', content: '$\\forall x [x \\le 0 \\land x^2 > 4]$', distractorNoteTh: 'ลืมสลับตัวเชื่อม $\\land$ เป็น $\\lor$ ตามกฎเดอมอร์แกน' },
      { id: '2', content: '$\\forall x [x \\le 0 \\lor x^2 > 4]$' },
      { id: '3', content: '$\\exists x [x \\le 0 \\lor x^2 > 4]$', distractorNoteTh: 'ลืมเปลี่ยนตัวบ่งปริมาณ $\\exists x$ เป็น $\\forall x$' },
      { id: '4', content: '$\\forall x [x < 0 \\lor x^2 > 4]$', distractorNoteTh: 'นิเสธของ $x > 0$ ต้องรวมเครื่องหมายเท่ากับเป็น $x \\le 0$' },
      { id: '5', content: '$\\forall x [x \\le 0 \\lor x^2 \\ge 4]$', distractorNoteTh: 'นิเสธของ $x^2 \\le 4$ ต้องเป็น $x^2 > 4$ ไม่มีเครื่องหมายเท่ากับ' },
    ],
    correctOptionId: '2',
    hintsTh: [
      'เปลี่ยนตัวบ่งปริมาณ $\\exists x$ เป็น $\\forall x$ แล้วกระจายนิเสธเข้าวงเล็บด้วยกฎเดอมอร์แกน',
      'ตรวจสอบเครื่องหมายอสมการตรงข้าม: นิเสธของ $>$ คือ $\\le$ และนิเสธของ $\\le$ คือ $>$',
    ],
    markScheme: [
      { marks: 1, criterionTh: 'เปลี่ยน $\\exists x$ เป็น $\\forall x$ และสลับ $\\land$ เป็น $\\lor$' },
      {
        marks: 2,
        criterionTh: 'กระจายนิเสธอสมการได้ $\\sim(x > 0) \\equiv x \\le 0$ และ $\\sim(x^2 \\le 4) \\equiv x^2 > 4$',
        mathLatex: '\\sim\\bigl(\\exists x [x > 0 \\land x^2 \\le 4]\\bigr) \\equiv \\forall x [x \\le 0 \\lor x^2 > 4]',
      },
    ],
    workedSolutionSummaryTh:
      'กระจายนิเสธผ่าน $\\exists x$ ได้ $\\forall x [\\sim(x > 0 \\land x^2 \\le 4)] \\equiv \\forall x [x \\le 0 \\lor x^2 > 4]$ จึงตอบข้อ 2',
    relatedLabId: 'lab-logic',
  },
  {
    id: 'q-logic-008',
    topicId: 'logic',
    subtopicId: 'logic-quantifiers',
    examTrack: 'term1',
    difficulty: 'hard',
    type: 'mcq5',
    points: 3,
    stemTh:
      'กำหนดเอกภพสัมพัทธ์ $\\mathcal{U} = \\{-2, -1, 0, 1, 2\\}$ จงพิจารณาประพจน์ต่อไปนี้ ข้อใดสรุปค่าความจริงได้ถูกต้อง',
    statementsTh: [
      { label: 'ก.', content: '$\\forall x [x^2 \\le 4 \\to x \\ge -2]$ มีค่าความจริงเป็น $T$' },
      { label: 'ข.', content: '$\\exists x [x > 0 \\land x^2 < x]$ มีค่าความจริงเป็น $T$' },
      { label: 'ค.', content: '$\\forall x\\,\\exists y [x + y = 0]$ มีค่าความจริงเป็น $T$' },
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
      'ในข้อความ ข. ให้เช็กเฉพาะสมาชิกที่เป็นจำนวนบวกใน $\\mathcal{U}$ ได้แก่ $x = 1$ และ $x = 2$ เท่านั้น (ระวังอย่าเผลอใช้ทศนิยมเช่น $0.5$)',
      'ในข้อความ ค. สำหรับแต่ละ $x \\in \\mathcal{U}$ ลองตรวจว่ามี $y = -x$ อยู่ใน $\\mathcal{U}$ หรือไม่',
    ],
    markScheme: [
      {
        marks: 1,
        criterionTh: 'ตรวจ ก.: สมาชิกทุกตัวใน $\\mathcal{U}$ สอดคล้อง $x \\ge -2$ จึงทำให้ $x^2 \\le 4 \\to x \\ge -2$ เป็น $T$ ทุกตัว (ก. ถูกต้อง)',
      },
      {
        marks: 1,
        criterionTh: 'ตรวจ ข.: สมาชิกที่ $x > 0$ คือ $1, 2$ ซึ่ง $1^2 = 1 \\not< 1$ และ $2^2 = 4 \\not< 2$ จึงได้ค่าความจริงเป็น $F$ (ข. ไม่ถูกต้อง)',
      },
      {
        marks: 1,
        criterionTh: 'ตรวจ ค.: ทุก $x \\in \\mathcal{U}$ สามารถเลือก $y = -x \\in \\mathcal{U}$ ทำให้ $x + y = 0$ ได้เสมอ (ค. ถูกต้อง)',
        mathLatex: '\\forall x \\in \\{-2,-1,0,1,2\\},\\; y = -x \\in \\mathcal{U} \\implies x + y = 0',
      },
    ],
    workedSolutionSummaryTh:
      'บน $\\mathcal{U} = \\{-2, -1, 0, 1, 2\\}$ พบว่า ก. และ ค. เป็นจริง ส่วน ข. เป็นเท็จเพราะไม่มีจำนวนเต็มบวกใดที่ $x^2 < x$ จึงตอบข้อ 3',
    examinerTipTh: 'ระวังกับดักเอกภพสัมพัทธ์จำกัดในข้อ ข.: อสมการ $x^2 < x$ เป็นจริงสำหรับ $0 < x < 1$ เท่านั้น ซึ่งไม่มีอยู่ในเซตของจำนวนเต็ม',
    relatedLabId: 'lab-logic',
  },
  {
    id: 'q-logic-009',
    topicId: 'logic',
    subtopicId: 'logic-propositions-tables',
    examTrack: 'term1',
    difficulty: 'medium',
    type: 'numeric_fill',
    points: 5,
    stemTh:
      'เมื่อสร้างตารางค่าความจริงของประพจน์ $(p \\lor q) \\to r$ ซึ่งมีทั้งหมด $8$ กรณี จะมีกี่กรณีที่ประพจน์นี้มีค่าความจริงเป็น $T$',
    numericSpec: {
      gradingMode: 'omr_numeric',
      expectedValue: 5,
      canonicalLatex: '5',
      canonicalDisplayTh: '5 (OMR: 0005.00)',
      nonNegativeOnly: true,
      omrPreview: true,
    },
    hintsTh: [
      'แทนที่จะเช็กทีละแถวทั้ง $8$ แถว ให้นับจำนวนกรณีที่ประพจน์ $(p \\lor q) \\to r$ เป็นเท็จ ($F$) ก่อนแล้วค่อยลบออกจาก $8$',
      'ประพจน์จะเป็น $F$ ก็ต่อเมื่อ $p \\lor q \\equiv T$ (มี $3$ คู่ของ $p, q$) และ $r \\equiv F$ (มี $1$ กรณี)',
    ],
    markScheme: [
      {
        marks: 2,
        criterionTh: 'ระบุเงื่อนไขกรณีที่เป็นเท็จคือ $p \\lor q \\equiv T$ และ $r \\equiv F$',
        mathLatex: '(p \\lor q) \\to r \\equiv F \\iff (p \\lor q \\equiv T) \\land (r \\equiv F)',
      },
      {
        marks: 2,
        criterionTh: 'นับคู่ $(p, q)$ ที่ทำให้ $p \\lor q \\equiv T$ ได้ $3$ กรณี คือ $(T,T), (T,F), (F,T)$ เมื่อคู่กับ $r \\equiv F$ จึงมี $3$ กรณีที่เป็นเท็จ',
      },
      {
        marks: 1,
        criterionTh: 'หักออกจาก $2^3 = 8$ กรณี ได้จำนวนกรณีที่เป็นจริงเท่ากับ $5$ กรณี',
        mathLatex: '8 - 3 = 5',
      },
    ],
    workedSolutionSummaryTh:
      'จากทั้งหมด $2^3 = 8$ กรณี มีกรณีที่เป็นเท็จ $3$ กรณี ได้แก่ $(T,T,F), (T,F,F), (F,T,F)$ ดังนั้นกรณีที่เป็นจริงมี $8 - 3 = 5$ กรณี',
    examinerTipTh: 'วิธีนับกรณีตรงข้าม (Complementary Counting) สำหรับตัวเชื่อม $\\to$ ช่วยลดความผิดพลาดและเสร็จในเวลาไม่กี่วินาที',
    relatedLabId: 'lab-logic',
  },
  {
    id: 'q-logic-010',
    topicId: 'logic',
    subtopicId: 'logic-quantifiers',
    examTrack: 'term1',
    difficulty: 'hard',
    type: 'numeric_fill',
    points: 5,
    stemTh:
      'กำหนดเอกภพสัมพัทธ์ $\\mathcal{U} = \\{-4, -3, -2, -1, 0, 1, 2, 3, 4\\}$ จงหาว่ามีจำนวนสมาชิก $x \\in \\mathcal{U}$ ทั้งหมดกี่จำนวนที่ทำให้ประโยคเปิด $(x^2 < 9) \\to (x > 0)$ มีค่าความจริงเป็น $T$',
    numericSpec: {
      gradingMode: 'omr_numeric',
      expectedValue: 6,
      canonicalLatex: '6',
      canonicalDisplayTh: '6 (OMR: 0006.00)',
      nonNegativeOnly: true,
      omrPreview: true,
    },
    hintsTh: [
      'ประโยคเปิดรูป $P(x) \\to Q(x)$ จะเป็นเท็จ ($F$) เฉพาะเมื่อ $x^2 < 9$ เป็นจริง และ $x > 0$ เป็นเท็จ (นั่นคือ $x \\le 0$)',
      'หาสมาชิกใน $\\mathcal{U}$ ที่ทำให้เป็นเท็จก่อน แล้วนำไปลบออกจากจำนวนสมาชิกทั้งหมดของ $\\mathcal{U}$ คือ $9$ จำนวน',
    ],
    markScheme: [
      {
        marks: 2,
        criterionTh: 'หาสมาชิก $x \\in \\mathcal{U}$ ที่ทำให้ $x^2 < 9$ เป็นจริง ได้แก่ $\\{-2, -1, 0, 1, 2\\}$ (ระวัง $x = \\pm 3$ ทำให้ $x^2 = 9$ ไม่น้อยกว่า $9$)',
        mathLatex: '\\{x \\in \\mathcal{U} \\mid x^2 < 9\\} = \\{-2, -1, 0, 1, 2\\}',
      },
      {
        marks: 2,
        criterionTh: 'คัดเฉพาะสมาชิกที่ทำให้ $x > 0$ เป็นเท็จ ($x \\le 0$) ได้กรณีที่เป็นเท็จ $3$ จำนวนคือ $\\{-2, -1, 0\\}$',
        mathLatex: '\\{x \\in \\mathcal{U} \\mid x^2 < 9 \\land x \\le 0\\} = \\{-2, -1, 0\\}',
      },
      {
        marks: 1,
        criterionTh: 'หักออกจากสมาชิกทั้งหมด $9$ จำนวน ได้สมาชิกที่ทำให้เป็นจริงเท่ากับ $6$ จำนวน ($\\{-4, -3, 1, 2, 3, 4\\}$)',
        mathLatex: '9 - 3 = 6',
      },
    ],
    workedSolutionSummaryTh:
      'สมาชิกใน $\\mathcal{U}$ มี $9$ จำนวน กรณีที่ $(x^2 < 9) \\to (x > 0)$ เป็นเท็จคือ $x^2 < 9$ และ $x \\le 0$ ได้แก่ $-2, -1, 0$ รวม $3$ จำนวน จึงเหลือสมาชิกที่ทำให้เป็นจริง $9 - 3 = 6$ จำนวน',
    examinerTipTh: 'อย่าลืมว่าเมื่อส่วนหน้า $x^2 < 9$ เป็นเท็จ (เช่น $x = -4, -3$) ประพจน์ $F \\to F$ จะมีค่าความจริงเป็น $T$ เสมอ',
    relatedLabId: 'lab-logic',
  },
];
