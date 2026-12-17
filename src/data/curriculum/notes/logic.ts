import type { SubtopicNote } from '../../../types';

export const LOGIC_NOTES: readonly SubtopicNote[] = [
  {
    id: 'logic-propositions-tables',
    topicId: 'logic',
    order: 1,
    titleTh: 'ประพจน์ ตัวเชื่อม และตารางค่าความจริง',
    titleEn: 'Propositions, Logical Connectives & Truth Tables',
    readTimeMin: 8,
    examTrack: 'term1',
    examWeightBadgeTh: 'พื้นฐานสำคัญบทที่ 2 ม.4 เทอม 1',
    learningObjectivesTh: [
      'แยกแยะประโยคที่เป็นประพจน์ ประโยคที่ไม่เป็นประพจน์ และประโยคเปิดได้อย่างถูกต้อง',
      'หาค่าความจริงของประพจน์เชิงประกอบจากตัวเชื่อมทั้ง $5$ ชนิด ($\\sim, \\land, \\lor, \\to, \\leftrightarrow$) ได้อย่างแม่นยำ',
      'สร้างตารางค่าความจริง $2^n$ กรณี และหาค่าความจริงย้อนกลับจากกรณีเฉพาะของตัวเชื่อมได้รวดเร็ว',
    ],
    sections: [
      {
        id: 'propositions-and-connectives',
        headingTh: 'ประพจน์ (Proposition) และตัวเชื่อมทางตรรกศาสตร์',
        blocks: [
          {
            type: 'paragraph',
            content:
              'ประพจน์ คือ ประโยคบอกเล่าหรือประโยคปฏิเสธที่สามารถบอกค่าความจริงได้อย่างแน่นอนว่าเป็นจริง ($T$) หรือเป็นเท็จ ($F$) อย่างใดอย่างหนึ่งเพียงอย่างเดียว ส่วนประโยคคำถาม คำสั่ง ขอร้อง อุทาน หรือประโยคที่ยังมีตัวแปรไม่ระบุค่าจะไม่เป็นประพจน์',
          },
          {
            type: 'bullet_list',
            items: [
              '**เป็นประพจน์:** เช่น $2 + 3 = 5$ (จริง $T$), จำนวนเฉพาะทุกจำนวนเป็นจำนวนคี่ (เท็จ $F$ เพราะ $2$ เป็นจำนวนคู่)',
              '**ไม่เป็นประพจน์:** เช่น วันนี้ฝนจะตกไหม (คำถาม), กรุณาปิดประตูด้วย (ขอร้อง), โอ้โห สวยจังเลย (อุทาน)',
              '**ประโยคเปิด (ยังไม่เป็นประพจน์):** เช่น $x + 2 = 7$ หรือ เขากำลังเรียนชั้น ม.4 เพราะยังไม่ทราบค่าของตัวแปรหรือประธาน',
            ],
          },
          {
            type: 'comparison_table',
            headersTh: ['ตัวเชื่อม', 'สัญลักษณ์', 'คำอ่านภาษาไทย', 'กรณีพิเศษที่ต้องจำให้แม่น'],
            rows: [
              ['นิเสธ (Negation)', '$\\sim p$', 'นิเสธ $p$ (ไม่เป็นจริงว่า $p$)', 'กลับค่าความจริงเป็นตรงข้าม ($T$ เป็น $F$, $F$ เป็น $T$)'],
              ['และ (Conjunction)', '$p \\land q$', '$p$ และ $q$', 'เป็นจริง ($T$) กรณีเดียวเมื่อ $T \\land T$'],
              ['หรือ (Disjunction)', '$p \\lor q$', '$p$ หรือ $q$', 'เป็นเท็จ ($F$) กรณีเดียวเมื่อ $F \\lor F$'],
              ['ถ้า...แล้ว... (Conditional)', '$p \\to q$', 'ถ้า $p$ แล้ว $q$', 'เป็นเท็จ ($F$) กรณีเดียวเมื่อ $T \\to F$ (หน้าจริง หลังเท็จ)'],
              ['ก็ต่อเมื่อ (Biconditional)', '$p \\leftrightarrow q$', '$p$ ก็ต่อเมื่อ $q$', 'เป็นจริง ($T$) เมื่อค่าความจริงเหมือนกัน ($T \\leftrightarrow T$ หรือ $F \\leftrightarrow F$)'],
            ],
          },
        ],
      },
      {
        id: 'truth-table-rows',
        headingTh: 'จำนวนแถวตารางค่าความจริงและลำดับการเชื่อม',
        blocks: [
          {
            type: 'paragraph',
            content:
              'เมื่อประพจน์เชิงประกอบประกอบด้วยประพจน์ย่อยที่แตกต่างกัน $n$ ตัว ตารางค่าความจริงจะมีจำนวนกรณีที่เป็นไปได้ทั้งหมด $2^n$ แถว หากโจทย์ไม่ใส่วงเล็บครบทุกคู่ ให้ทำตามลำดับความสำคัญจากก่อนไปหลังคือ $\\sim$ แล้วจึงทำ $\\land$ กับ $\\lor$ ต่อด้วย $\\to$ และสุดท้ายคือ $\\leftrightarrow$',
          },
          {
            type: 'display_math',
            latex: 'N = 2^n \\qquad (n = 1 \\Rightarrow 2,\\; n = 2 \\Rightarrow 4,\\; n = 3 \\Rightarrow 8)',
            label: 'จำนวนกรณีทั้งหมดในตารางค่าความจริงสำหรับประพจน์ย่อย $n$ ตัว',
          },
          {
            type: 'callout',
            variant: 'examiner-tip',
            titleTh: 'จำกรณีเดี่ยวของแต่ละตัวเชื่อมเพื่อลดเวลาทำโจทย์',
            content:
              'ในข้อสอบ ม.4 โจทย์มักให้ประพจน์เชิงประกอบที่มี $3$ หรือ $4$ ตัวแปรแล้วกำหนดค่าความจริงของทั้งประโยคมาให้ นักเรียนไม่จำเป็นต้องเขียนตาราง $8$ หรือ $16$ แถว แต่ให้เริ่มแกะจากตัวเชื่อมหลักที่มีกรณีบังคับเพียงแบบเดียว เช่น $\\to$ เป็น $F$, $\\lor$ เป็น $F$ หรือ $\\land$ เป็น $T$',
          },
        ],
      },
      {
        id: 'reverse-truth-values',
        headingTh: 'การหาค่าความจริงย้อนกลับจากกรณีบังคับ',
        blocks: [
          {
            type: 'paragraph',
            content:
              'หลักการไล่ค่าความจริงย้อนกลับ (Reverse Truth Deduction) คือการมองตัวเชื่อมหลักนอกสุดแล้วแตกค่าความจริงเข้าสู่วงเล็บย่อยทีละชั้นจนครบทุกประพจน์ย่อย',
          },
          {
            type: 'bullet_list',
            items: [
              '**กรณีตัวเชื่อมหลักเป็นถ้าแล้วและได้เท็จ:** ถ้า $A \\to B \\equiv F$ จะบังคับทันทีว่า $A \\equiv T$ และ $B \\equiv F$',
              '**กรณีตัวเชื่อมหลักเป็นหรือและได้เท็จ:** ถ้า $A \\lor B \\equiv F$ จะบังคับทันทีว่า $A \\equiv F$ และ $B \\equiv F$',
              '**กรณีตัวเชื่อมหลักเป็นและและได้จริง:** ถ้า $A \\land B \\equiv T$ จะบังคับทันทีว่า $A \\equiv T$ และ $B \\equiv T$',
            ],
          },
        ],
      },
    ],
    workedExamples: [
      {
        id: 'we-logic-tables-1',
        titleTh: 'หาค่าความจริงของประพจน์เชิงประกอบเมื่อทราบค่าความจริงย่อย',
        difficulty: 'easy',
        problemTh:
          'กำหนดให้ $p$ มีค่าความจริงเป็น $T$ ส่วน $q$ และ $r$ มีค่าความจริงเป็น $F$ จงหาค่าความจริงของ $(p \\to \\sim q) \\land (q \\lor r)$',
        strategyTh: 'หานิเสธและค่าความจริงภายในวงเล็บแต่ละคู่ก่อน แล้วจึงนำผลลัพธ์มาเชื่อมด้วยตัวเชื่อมหลัก $\\land$',
        steps: [
          {
            stepNumber: 1,
            titleTh: 'หาค่าความจริงของวงเล็บหน้า',
            explanationTh: 'เนื่องจาก $q \\equiv F$ จะได้ $\\sim q \\equiv T$ ดังนั้น $p \\to \\sim q$ คือ $T \\to T$ ซึ่งมีค่าความจริงเป็น $T$',
            mathLatex: 'p \\to \\sim q \\equiv T \\to T \\equiv T',
          },
          {
            stepNumber: 2,
            titleTh: 'หาค่าความจริงของวงเล็บหลัง',
            explanationTh: 'เนื่องจาก $q \\equiv F$ และ $r \\equiv F$ การเชื่อมด้วยหรือจึงมีค่าความจริงเป็น $F$',
            mathLatex: 'q \\lor r \\equiv F \\lor F \\equiv F',
          },
          {
            stepNumber: 3,
            titleTh: 'เชื่อมผลลัพธ์ด้วยตัวเชื่อมและ',
            explanationTh: 'นำ $T$ มาเชื่อมกับ $F$ ด้วย $\\land$ จะได้ค่าความจริงเป็น $F$',
            mathLatex: '(p \\to \\sim q) \\land (q \\lor r) \\equiv T \\land F \\equiv F',
          },
        ],
        finalAnswerLatex: 'F',
      },
      {
        id: 'we-logic-tables-2',
        titleTh: 'หาค่าความจริงย้อนกลับจากประพจน์ถ้า...แล้ว...ที่เป็นเท็จ',
        difficulty: 'medium',
        problemTh:
          'กำหนดให้ $(p \\land \\sim q) \\to (r \\lor s)$ มีค่าความจริงเป็น $F$ จงหาค่าความจริงของประพจน์ $(q \\to r) \\leftrightarrow (p \\land \\sim s)$',
        strategyTh: 'เริ่มจากเงื่อนไขบังคับของตัวเชื่อม $\\to$ ที่เป็นเท็จ เพื่อแกะค่าความจริงของ $p, q, r, s$ ให้ครบก่อนแทนค่า',
        steps: [
          {
            stepNumber: 1,
            titleTh: 'แตกค่าความจริงจากตัวเชื่อมหลักถ้า...แล้ว...',
            explanationTh: 'การที่ $A \\to B \\equiv F$ บังคับให้ส่วนหน้าเป็น $T$ และส่วนหลังเป็น $F$',
            mathLatex: 'p \\land \\sim q \\equiv T \\quad\\text{,}\\quad r \\lor s \\equiv F',
          },
          {
            stepNumber: 2,
            titleTh: 'แกะค่าความจริงของประพจน์ย่อยทั้ง 4 ตัว',
            explanationTh:
              'จาก $p \\land \\sim q \\equiv T$ ได้ $p \\equiv T$ และ $\\sim q \\equiv T$ จึงได้ $q \\equiv F$ ส่วนจาก $r \\lor s \\equiv F$ ได้ $r \\equiv F$ และ $s \\equiv F$',
            mathLatex: 'p \\equiv T,\\quad q \\equiv F,\\quad r \\equiv F,\\quad s \\equiv F',
          },
          {
            stepNumber: 3,
            titleTh: 'แทนค่าลงในประพจน์ที่โจทย์ถาม',
            explanationTh: 'วงเล็บหน้าได้ $F \\to F \\equiv T$ และวงเล็บหลังได้ $T \\land T \\equiv T$ เมื่อเชื่อมด้วย $\\leftrightarrow$ จึงได้ $T$',
            mathLatex: '(q \\to r) \\leftrightarrow (p \\land \\sim s) \\equiv (F \\to F) \\leftrightarrow (T \\land T) \\equiv T \\leftrightarrow T \\equiv T',
            tipTh: 'ตรวจสอบซ้ำเสมอว่า $\\sim s$ เมื่อ $s \\equiv F$ มีค่าความจริงเป็น $T$',
          },
        ],
        finalAnswerLatex: 'T',
      },
    ],
    conceptChecks: [
      {
        id: 'cc-logic-tables-1',
        promptTh: 'กำหนดให้ $p$ มีค่าความจริงเป็น $T$ และ $q$ มีค่าความจริงเป็น $F$ ประพจน์ในข้อใดมีค่าความจริงเป็น $F$',
        type: 'mcq',
        options: [
          { id: '1', labelTh: '$p \\lor q$' },
          { id: '2', labelTh: '$q \\to p$' },
          { id: '3', labelTh: '$\\sim p \\to q$' },
          { id: '4', labelTh: '$p \\to q$' },
        ],
        correctOptionId: '4',
        explanationTh:
          'ตัวเชื่อม $\\to$ เป็นเท็จกรณีเดียวเมื่อหน้าจริงหลังเท็จ ($T \\to F \\equiv F$) ส่วน $p \\lor q \\equiv T$, $q \\to p \\equiv F \\to T \\equiv T$ และ $\\sim p \\to q \\equiv F \\to F \\equiv T$',
      },
      {
        id: 'cc-logic-tables-2',
        promptTh: 'ถ้าประพจน์ $(p \\to q) \\lor r$ มีค่าความจริงเป็น $F$ ข้อใดระบุค่าความจริงของ $p, q, r$ ได้ถูกต้อง',
        type: 'mcq',
        options: [
          { id: '1', labelTh: '$p \\equiv T,\\; q \\equiv F,\\; r \\equiv F$' },
          { id: '2', labelTh: '$p \\equiv F,\\; q \\equiv T,\\; r \\equiv F$' },
          { id: '3', labelTh: '$p \\equiv F,\\; q \\equiv F,\\; r \\equiv F$' },
          { id: '4', labelTh: '$p \\equiv T,\\; q \\equiv T,\\; r \\equiv F$' },
        ],
        correctOptionId: '1',
        explanationTh:
          'เนื่องจาก $(p \\to q) \\lor r \\equiv F$ จึงต้องได้ $p \\to q \\equiv F$ และ $r \\equiv F$ ซึ่ง $p \\to q \\equiv F$ บังคับให้ $p \\equiv T$ และ $q \\equiv F$',
      },
    ],
    formulaCards: [
      {
        id: 'logic-connectives-key',
        topicId: 'logic',
        subtopicId: 'logic-propositions-tables',
        examTrack: 'term1',
        titleTh: 'กรณีเฉพาะของตัวเชื่อมประพจน์ทั้ง 4 ตัว',
        latex:
          '\\begin{gathered} p \\land q \\equiv T \\iff p=T,\\; q=T \\\\[4pt] p \\lor q \\equiv F \\iff p=F,\\; q=F \\\\[4pt] p \\to q \\equiv F \\iff p=T,\\; q=F \\\\[4pt] p \\leftrightarrow q \\equiv T \\iff p \\equiv q \\end{gathered}',
        variablesTh: [
          '$p, q$ คือประพจน์ใดๆ ที่มีค่าความจริงเป็น $T$ (จริง) หรือ $F$ (เท็จ)',
          'จำกรณีบังคับเพียงแบบเดียวของ $\\land, \\lor, \\to$ เพื่อใช้ไล่ค่าความจริงย้อนกลับได้ทันที',
        ],
        relatedLabId: 'lab-logic',
        relatedLabPresetId: 'implication',
        keywords: ['ตัวเชื่อม', 'ตารางค่าความจริง', 'ประพจน์', 'truth table', 'implication'],
      },
      {
        id: 'logic-truth-rows',
        topicId: 'logic',
        subtopicId: 'logic-propositions-tables',
        examTrack: 'term1',
        titleTh: 'จำนวนกรณีทั้งหมดในตารางค่าความจริง',
        latex: 'N = 2^n',
        variablesTh: [
          '$n$ คือจำนวนประพจน์ย่อยที่แตกต่างกัน',
          '$N$ คือจำนวนแถวทั้งหมดในตารางค่าความจริง',
        ],
        conditionTh: 'เมื่อ $n$ เป็นจำนวนเต็มบวก ($n \\ge 1$)',
        relatedLabId: 'lab-logic',
        relatedLabPresetId: 'implication',
        keywords: ['ตารางค่าความจริง', 'จำนวนกรณี', 'truth table', 'rows'],
      },
    ],
    embeddedLab: {
      labId: 'lab-logic',
      presetId: 'implication',
      captionTh:
        'ทดลองสลับค่าความจริงของ $p$ และ $q$ ในตารางค่าความจริง เพื่อสังเกตว่า $p \\to q$ เป็นเท็จเพียงกรณีเดียวเมื่อ $p \\equiv T$ และ $q \\equiv F$',
    },
    keywords: ['ตรรกศาสตร์', 'ประพจน์', 'ตัวเชื่อม', 'ตารางค่าความจริง', 'logic', 'truth table'],
  },
  {
    id: 'logic-equivalence-tautology',
    topicId: 'logic',
    order: 2,
    titleTh: 'ประพจน์ที่สมมูลกัน นิเสธ และสัจนิรันดร์',
    titleEn: 'Logical Equivalence, Negation & Tautology',
    readTimeMin: 9,
    examTrack: 'term1',
    examWeightBadgeTh: 'หัวใจข้อสอบกลางภาคและปลายภาค ม.4',
    learningObjectivesTh: [
      'แปลงรูปประพจน์ด้วยเอกลักษณ์ความสมมูล โดยเฉพาะ $p \\to q \\equiv \\sim p \\lor q$ และรูปแย้งสลับที่ $\\sim q \\to \\sim p$',
      'กระจายนิเสธเข้าในประพจน์เชิงประกอบด้วยกฎเดอมอร์แกนและนิเสธของ $p \\to q$ ได้อย่างไม่พลาดเครื่องหมาย',
      'ตรวจสอบสัจนิรันดร์และความสมเหตุสมผลของการอ้างเหตุผลด้วยวิธีจับเท็จหาข้อขัดแย้งได้อย่างคล่องแคล่ว',
    ],
    sections: [
      {
        id: 'equivalence-laws',
        headingTh: 'รูปแบบประพจน์ที่สมมูลกัน (Logical Equivalence)',
        blocks: [
          {
            type: 'paragraph',
            content:
              'รูปแบบของประพจน์สองรูปแบบจะ **สมมูลกัน** (เขียนแทนด้วย $A \\equiv B$) ก็ต่อเมื่อมีค่าความจริงตรงกันทุกกรณีในตารางค่าความจริง การจำรูปแบบสมมูลพื้นฐานช่วยให้ลดรูปและเปลี่ยนตัวเชื่อมได้รวดเร็วโดยไม่ต้องสร้างตารางทั้งหมด',
          },
          {
            type: 'display_math',
            latex: 'p \\to q \\equiv \\sim p \\lor q \\equiv \\sim q \\to \\sim p',
            label: 'เอกลักษณ์แปลงถ้า...แล้ว... และรูปแบบแย้งสลับที่ (Contrapositive)',
          },
          {
            type: 'comparison_table',
            headersTh: ['ชื่อกฎ / เอกลักษณ์', 'รูปแบบที่สมมูลกัน', 'จุดที่มักสับสน'],
            rows: [
              ['เปลี่ยนถ้าแล้วเป็นหรือ', '$p \\to q \\equiv \\sim p \\lor q$', 'ใส่นิเสธเฉพาะตัวหน้า $p$ แล้วเปลี่ยน $\\to$ เป็น $\\lor$'],
              ['แย้งสลับที่ (Contrapositive)', '$p \\to q \\equiv \\sim q \\to \\sim p$', 'ต้องสลับตำแหน่งและใส่นิเสธทั้งคู่ (ไม่เท่ากับ $q \\to p$)'],
              ['ก็ต่อเมื่อ (Biconditional)', '$p \\leftrightarrow q \\equiv (p \\to q) \\land (q \\to p)$', 'เชื่อมไปและกลับด้วยตัวเชื่อม $\\land$'],
              ['กฎเดอมอร์แกน (De Morgan)', '$\\sim(p \\land q) \\equiv \\sim p \\lor \\sim q$', 'เมื่อกระจาย $\\sim$ ต้องสลับ $\\land$ กับ $\\lor$ เสมอ'],
              ['นิเสธของถ้าแล้ว', '$\\sim(p \\to q) \\equiv p \\land \\sim q$', 'ไม่ใช่ $\\sim p \\to \\sim q$ ให้จำว่าหน้าจริงและหลังเท็จ'],
            ],
          },
        ],
      },
      {
        id: 'negation-forms',
        headingTh: 'นิเสธของประพจน์เชิงประกอบและกฎเดอมอร์แกน',
        blocks: [
          {
            type: 'paragraph',
            content:
              'นิเสธของประพจน์ $A$ คือประพจน์ที่มีค่าความจริงตรงข้ามกับ $A$ ในทุกกรณี ในการหานิเสธของประพจน์ที่มี $\\to$ นิยมแปลงเป็น $\\lor$ ก่อนหรือจำสูตรลัด $\\sim(p \\to q) \\equiv p \\land \\sim q$ ซึ่งตรงกับกรณีเดียวที่ $p \\to q$ เป็นเท็จ',
          },
          {
            type: 'display_math',
            latex:
              '\\begin{gathered} \\sim(p \\land q) \\equiv \\sim p \\lor \\sim q, \\qquad \\sim(p \\lor q) \\equiv \\sim p \\land \\sim q \\\\[4pt] \\sim(p \\to q) \\equiv p \\land \\sim q, \\qquad \\sim(p \\leftrightarrow q) \\equiv p \\leftrightarrow \\sim q \\end{gathered}',
            label: 'สรุปสูตรกระจายนิเสธของตัวเชื่อมหลักทั้ง 4 ตัว',
          },
          {
            type: 'callout',
            variant: 'definition',
            titleTh: 'ทำไมนิเสธของถ้าแล้วจึงไม่ใช่การใส่นิเสธทั้งหน้าและหลัง',
            content:
              'เพราะ $\\sim(p \\to q) \\equiv \\sim(\\sim p \\lor q) \\equiv \\sim(\\sim p) \\land \\sim q \\equiv p \\land \\sim q$ ส่วน $\\sim p \\to \\sim q$ เป็นเพียงรูปผกผัน (Inverse) ซึ่งสมมูลกับ $q \\to p$ ไม่ใช่นิเสธของ $p \\to q$',
          },
        ],
      },
      {
        id: 'tautology-contradiction',
        headingTh: 'สัจนิรันดร์ (Tautology) และวิธีจับเท็จหาข้อขัดแย้ง',
        blocks: [
          {
            type: 'paragraph',
            content:
              'สัจนิรันดร์ คือ รูปแบบของประพจน์ที่มีค่าความจริงเป็นจริง ($T$) ทุกกรณี เช่น $p \\lor \\sim p$ ส่วนประพจน์ที่เป็นเท็จ ($F$) ทุกกรณีเรียกว่าข้อขัดแย้ง (Contradiction) เช่น $p \\land \\sim p$ วิธีตรวจสัจนิรันดร์ที่เร็วที่สุดสำหรับประพจน์ที่มีตัวเชื่อมหลักเป็น $\\to$ หรือ $\\lor$ คือ **วิธีจับเท็จ**',
          },
          {
            type: 'bullet_list',
            items: [
              '**ขั้นที่ 1 สมมติให้ประพจน์หลักเป็นเท็จ:** กำหนดให้ตัวเชื่อมหลักนอกสุดมีค่าความจริงเป็น $F$',
              '**ขั้นที่ 2 ไล่บังคับค่าความจริงย้อนกลับ:** แตกค่าความจริงลงสู่วงเล็บย่อยจนได้ค่าของประพจน์ย่อยแต่ละตัว',
              '**ขั้นที่ 3 สรุปผลจากข้อขัดแย้ง:** หากเกิดประพจน์ตัวเดียวกันมีค่าความจริงเป็นทั้ง $T$ และ $F$ พร้อมกัน แสดงว่าไม่มีกรณีใดเป็นเท็จได้เลย จึงสรุปว่า **เป็นสัจนิรันดร์**',
              '**กรณีหาชุดค่าความจริงได้โดยไม่ขัดแย้ง:** แม้พบเพียง $1$ กรณีที่ทำให้เป็น $F$ ก็สรุปได้ทันทีว่า **ไม่เป็นสัจนิรันดร์**',
            ],
          },
          {
            type: 'callout',
            variant: 'examiner-tip',
            titleTh: 'เชื่อมโยงสู่การตรวจสอบความสมเหตุสมผลของการอ้างเหตุผล',
            content:
              'การอ้างเหตุผลที่มีเหตุ $H_1, H_2, \\dots, H_k$ และผลสรุป $C$ จะ **สมเหตุสมผล** ก็ต่อเมื่อประพจน์ $(H_1 \\land H_2 \\land \\dots \\land H_k) \\to C$ เป็นสัจนิรันดร์ ซึ่งตรวจสอบได้ทันทีโดยสมมติให้เหตุทุกข้อเป็น $T$ และผลสรุป $C$ เป็น $F$ แล้วมองหาข้อขัดแย้ง',
          },
        ],
      },
    ],
    workedExamples: [
      {
        id: 'we-logic-equiv-1',
        titleTh: 'ตรวจสอบสัจนิรันดร์ด้วยวิธีจับเท็จ (Modus Tollens)',
        difficulty: 'medium',
        problemTh: 'จงตรวจสอบว่าประพจน์ $\\bigl((p \\to q) \\land \\sim q\\bigr) \\to \\sim p$ เป็นสัจนิรันดร์หรือไม่',
        strategyTh: 'เนื่องจากตัวเชื่อมหลักคือ $\\to$ ให้สมมติว่าประพจน์ทั้งก้อนเป็น $F$ แล้วไล่หาค่าความจริงย้อนกลับเพื่อดูว่าเกิดข้อขัดแย้งหรือไม่',
        steps: [
          {
            stepNumber: 1,
            titleTh: 'สมมติให้ตัวเชื่อมหลักมีค่าความจริงเป็นเท็จ',
            explanationTh: 'ให้ $\\bigl((p \\to q) \\land \\sim q\\bigr) \\to \\sim p \\equiv F$ จะบังคับให้วงเล็บหน้าเป็น $T$ และส่วนหลังเป็น $F$',
            mathLatex: '(p \\to q) \\land \\sim q \\equiv T \\quad\\text{,}\\quad \\sim p \\equiv F',
          },
          {
            stepNumber: 2,
            titleTh: 'หาค่าความจริงของ $p$ และ $q$',
            explanationTh: 'จาก $\\sim p \\equiv F$ ได้ $p \\equiv T$ และจาก $(p \\to q) \\land \\sim q \\equiv T$ ได้ $p \\to q \\equiv T$ กับ $\\sim q \\equiv T$ นั่นคือ $q \\equiv F$',
            mathLatex: 'p \\equiv T,\\qquad q \\equiv F,\\qquad p \\to q \\equiv T',
          },
          {
            stepNumber: 3,
            titleTh: 'แทนค่าเพื่อตรวจข้อขัดแย้ง',
            explanationTh: 'เมื่อแทน $p \\equiv T$ และ $q \\equiv F$ ลงใน $p \\to q$ จะได้ $T \\to F \\equiv F$ ซึ่งขัดแย้งกับที่บังคับไว้ว่า $p \\to q \\equiv T$ จึงเป็นสัจนิรันดร์',
            mathLatex: 'p \\to q \\equiv T \\to F \\equiv F \\neq T',
            tipTh: 'รูปแบบนี้คือหลักการอ้างเหตุผล Modus Tollens ที่ใช้บ่อยในข้อสอบ ม.4',
          },
        ],
        finalAnswerLatex: '\\bigl((p \\to q) \\land \\sim q\\bigr) \\to \\sim p \\equiv T',
      },
      {
        id: 'we-logic-equiv-2',
        titleTh: 'หานิเสธของประพจน์เชิงประกอบให้อยู่ในรูปอย่างง่าย',
        difficulty: 'medium',
        problemTh: 'จงหานิเสธของประพจน์ $(p \\land \\sim q) \\to r$ ในรูปที่ไม่มีตัวเชื่อม $\\to$',
        strategyTh: 'ใช้เอกลักษณ์นิเสธของถ้า...แล้ว... $\\sim(A \\to B) \\equiv A \\land \\sim B$ โดยมอง $A = p \\land \\sim q$ และ $B = r$',
        steps: [
          {
            stepNumber: 1,
            titleTh: 'ใช้สูตรนิเสธของตัวเชื่อมถ้า...แล้ว...',
            explanationTh: 'คงส่วนหน้าไว้เหมือนเดิม เปลี่ยน $\\to$ เป็น $\\land$ แล้วใส่นิเสธที่ส่วนหลัง',
            mathLatex: '\\sim\\bigl((p \\land \\sim q) \\to r\\bigr) \\equiv (p \\land \\sim q) \\land \\sim r',
          },
          {
            stepNumber: 2,
            titleTh: 'ใช้สมบัติการเปลี่ยนหมู่ของตัวเชื่อมและ',
            explanationTh: 'เนื่องจากตัวเชื่อมทั้งหมดเป็น $\\land$ จึงสามารถถอดวงเล็บให้อยู่ในรูปอย่างง่ายได้ทันที',
            mathLatex: '(p \\land \\sim q) \\land \\sim r \\equiv p \\land \\sim q \\land \\sim r',
          },
        ],
        finalAnswerLatex: 'p \\land \\sim q \\land \\sim r',
      },
    ],
    conceptChecks: [
      {
        id: 'cc-logic-equiv-1',
        promptTh: 'นิเสธของประพจน์ $p \\to (q \\lor r)$ สมมูลกับข้อใด',
        type: 'mcq',
        options: [
          { id: '1', labelTh: '$\\sim p \\to (\\sim q \\land \\sim r)$' },
          { id: '2', labelTh: '$p \\land \\sim q \\land \\sim r$' },
          { id: '3', labelTh: '$p \\land (\\sim q \\lor \\sim r)$' },
          { id: '4', labelTh: '$\\sim p \\lor (\\sim q \\land \\sim r)$' },
        ],
        correctOptionId: '2',
        explanationTh:
          'ใช้ $\\sim(A \\to B) \\equiv A \\land \\sim B$ ได้ $p \\land \\sim(q \\lor r)$ จากนั้นกระจายกฎเดอมอร์แกนจะได้ $p \\land (\\sim q \\land \\sim r) \\equiv p \\land \\sim q \\land \\sim r$',
      },
      {
        id: 'cc-logic-equiv-2',
        promptTh: 'ประพจน์ในข้อใดต่อไปนี้ **เป็นสัจนิรันดร์**',
        type: 'mcq',
        options: [
          { id: '1', labelTh: '$(p \\to q) \\to (q \\to p)$' },
          { id: '2', labelTh: '$(p \\lor q) \\to p$' },
          { id: '3', labelTh: '$(p \\land q) \\to (p \\lor q)$' },
          { id: '4', labelTh: '$(p \\to q) \\to \\sim p$' },
        ],
        correctOptionId: '3',
        explanationTh:
          'จับเท็จข้อ 3: สมมติ $(p \\land q) \\to (p \\lor q) \\equiv F$ จะบังคับให้ $p \\land q \\equiv T$ (ได้ $p \\equiv T, q \\equiv T$) แต่ $p \\lor q \\equiv F$ (ได้ $p \\equiv F, q \\equiv F$) เกิดข้อขัดแย้ง จึงเป็นสัจนิรันดร์ ส่วนข้อ 1 และ 2 เป็นเท็จเมื่อ $p \\equiv F, q \\equiv T$ และข้อ 4 เป็นเท็จเมื่อ $p \\equiv T, q \\equiv T$',
      },
    ],
    formulaCards: [
      {
        id: 'logic-implication-equiv',
        topicId: 'logic',
        subtopicId: 'logic-equivalence-tautology',
        examTrack: 'term1',
        titleTh: 'เอกลักษณ์แปลงถ้า...แล้ว... แย้งสลับที่ และนิเสธ',
        latex:
          '\\begin{gathered} p \\to q \\equiv \\sim p \\lor q \\equiv \\sim q \\to \\sim p \\\\[4pt] \\sim(p \\to q) \\equiv p \\land \\sim q \\end{gathered}',
        variablesTh: [
          '$\\sim q \\to \\sim p$ คือรูปแบบแย้งสลับที่ (Contrapositive) ซึ่งสมมูลกับ $p \\to q$ เสมอ',
          '$p \\land \\sim q$ คือกรณีเดียวที่ $p \\to q$ เป็นเท็จ จึงเป็นนิเสธของ $p \\to q$',
        ],
        relatedLabId: 'lab-logic',
        relatedLabPresetId: 'implication',
        keywords: ['สมมูล', 'แย้งสลับที่', 'นิเสธ', 'implication', 'contrapositive'],
      },
      {
        id: 'logic-demorgan',
        topicId: 'logic',
        subtopicId: 'logic-equivalence-tautology',
        examTrack: 'term1',
        titleTh: 'กฎเดอมอร์แกนของตรรกศาสตร์ (De Morgan Laws)',
        latex:
          '\\begin{gathered} \\sim(p \\land q) \\equiv \\sim p \\lor \\sim q \\\\[4pt] \\sim(p \\lor q) \\equiv \\sim p \\land \\sim q \\end{gathered}',
        variablesTh: [
          'เมื่อกระจายนิเสธ $\\sim$ เข้าในวงเล็บ ให้สลับตัวเชื่อม $\\land \\leftrightarrow \\lor$ เสมอ',
          'มีโครงสร้างคู่ขนานกับกฎเดอมอร์แกนของเซต $(A \\cap B)\' = A\' \\cup B\'$',
        ],
        relatedLabId: 'lab-logic',
        relatedLabPresetId: 'demorgan',
        keywords: ['เดอมอร์แกน', 'de morgan', 'นิเสธ', 'สมมูล', 'สัจนิรันดร์'],
      },
    ],
    embeddedLab: {
      labId: 'lab-logic',
      presetId: 'demorgan',
      captionTh:
        'เปรียบเทียบตารางค่าความจริงของ $\\sim(p \\land q)$ และ $\\sim p \\lor \\sim q$ แบบแถวต่อแถวเพื่อยืนยันกฎเดอมอร์แกน',
    },
    keywords: ['สมมูล', 'นิเสธ', 'สัจนิรันดร์', 'เดอมอร์แกน', 'tautology', 'equivalence', 'de morgan'],
  },
  {
    id: 'logic-quantifiers',
    topicId: 'logic',
    order: 3,
    titleTh: 'ประโยคเปิด ตัวบ่งปริมาณ และนิเสธตัวบ่งปริมาณ',
    titleEn: 'Open Sentences, Quantifiers & Quantifier Negation',
    readTimeMin: 8,
    examTrack: 'term1',
    examWeightBadgeTh: 'เชื่อมโยงตรรกศาสตร์กับเซตและจำนวนจริง ม.4',
    learningObjectivesTh: [
      'เข้าใจความแตกต่างระหว่างประโยคเปิด $P(x)$ กับประพจน์ที่มีตัวบ่งปริมาณ $\\forall x [P(x)]$ และ $\\exists x [P(x)]$',
      'ตรวจสอบค่าความจริงของประโยคที่มีตัวบ่งปริมาณบนเอกภพสัมพัทธ์ $\\mathcal{U}$ ที่กำหนดได้แม่นยำ',
      'กระจายนิเสธของประโยคที่มีตัวบ่งปริมาณ รวมถึงรูปแบบ $\\forall x [P(x) \\to Q(x)]$ ได้อย่างถูกต้อง',
    ],
    sections: [
      {
        id: 'open-sentences-quantifiers',
        headingTh: 'ประโยคเปิดและตัวบ่งปริมาณ $\\forall$ กับ $\\exists$',
        blocks: [
          {
            type: 'paragraph',
            content:
              'ประโยคเปิด (Open Sentence) เช่น $P(x): x^2 - 4 = 0$ เป็นประโยคที่มีตัวแปรและยังบอกค่าความจริงไม่ได้ จนกว่าจะแทนค่าตัวแปรจากเอกภพสัมพัทธ์ $\\mathcal{U}$ หรือเติม **ตัวบ่งปริมาณ** (Quantifier) ด้านหน้า ซึ่งจะทำให้กลายเป็นประพจน์ที่มีค่าความจริงแน่นอน',
          },
          {
            type: 'comparison_table',
            headersTh: ['สัญลักษณ์', 'คำอ่านภาษาไทย', 'เป็นจริง ($T$) เมื่อใด', 'เป็นเท็จ ($F$) เมื่อใด'],
            rows: [
              [
                '$\\forall x [P(x)]$',
                'สำหรับ $x$ ทุกตัวใน $\\mathcal{U}$, $P(x)$',
                '$P(a)$ เป็นจริงสำหรับ **ทุก** $a \\in \\mathcal{U}$',
                'มี $a \\in \\mathcal{U}$ อย่างน้อย $1$ ตัวที่ทำให้ $P(a)$ เป็นเท็จ (ตัวอย่างค้าน)',
              ],
              [
                '$\\exists x [P(x)]$',
                'สำหรับ $x$ บางตัวใน $\\mathcal{U}$, $P(x)$',
                'มี $a \\in \\mathcal{U}$ อย่างน้อย $1$ ตัวที่ทำให้ $P(a)$ เป็นจริง',
                '$P(a)$ เป็นเท็จสำหรับ **ทุก** $a \\in \\mathcal{U}$',
              ],
            ],
          },
          {
            type: 'callout',
            variant: 'curriculum-note',
            titleTh: 'เอกภพสัมพัทธ์เปลี่ยน ค่าความจริงอาจเปลี่ยนทันที',
            content:
              'ก่อนตัดสินค่าความจริงต้องดูเอกภพสัมพัทธ์ $\\mathcal{U}$ เสมอ เช่น ประพจน์ $\\exists x [x^2 = 2]$ จะมีค่าความจริงเป็น $F$ เมื่อ $\\mathcal{U} = \\mathbb{Z}$ แต่มีค่าความจริงเป็น $T$ เมื่อ $\\mathcal{U} = \\mathbb{R}$ เพราะมี $x = \\sqrt{2} \\in \\mathbb{R}$',
          },
        ],
      },
      {
        id: 'negating-quantifiers',
        headingTh: 'การกระจายนิเสธของประโยคที่มีตัวบ่งปริมาณ',
        blocks: [
          {
            type: 'paragraph',
            content:
              'เมื่อใส่นิเสธหน้าตัวบ่งปริมาณ ให้เปลี่ยน $\\forall$ เป็น $\\exists$ หรือเปลี่ยน $\\exists$ เป็น $\\forall$ แล้วกระจายนิเสธเข้าไปยังประโยคเปิดด้านใน จากนั้นลดรูปอสมการหรือตัวเชื่อมตามกฎเดอมอร์แกนและนิเสธของถ้า...แล้ว...',
          },
          {
            type: 'display_math',
            latex:
              '\\begin{gathered} \\sim\\bigl(\\forall x [P(x)]\\bigr) \\equiv \\exists x [\\sim P(x)] \\\\[4pt] \\sim\\bigl(\\exists x [P(x)]\\bigr) \\equiv \\forall x [\\sim P(x)] \\end{gathered}',
            label: 'กฎการกระจายนิเสธผ่านตัวบ่งปริมาณ',
          },
          {
            type: 'bullet_list',
            items: [
              '**นิเสธของถ้าแล้วพร้อมตัวบ่งปริมาณทุกตัว:** $\\sim\\bigl(\\forall x [P(x) \\to Q(x)]\\bigr) \\equiv \\exists x [P(x) \\land \\sim Q(x)]$',
              '**นิเสธของและพร้อมตัวบ่งปริมาณบางตัว:** $\\sim\\bigl(\\exists x [P(x) \\land Q(x)]\\bigr) \\equiv \\forall x [\\sim P(x) \\lor \\sim Q(x)]$',
              '**นิเสธของอสมการ:** $\\sim(x > a)$ คือ $x \\le a$, $\\sim(x \\ge a)$ คือ $x < a$ และ $\\sim(x = a)$ คือ $x \\neq a$',
            ],
          },
        ],
      },
      {
        id: 'two-variable-quantifiers',
        headingTh: 'ลำดับความสำคัญของตัวบ่งปริมาณสองตัว',
        blocks: [
          {
            type: 'paragraph',
            content:
              'ในประโยคที่มีสองตัวแปร เช่น $\\forall x\\,\\exists y [P(x, y)]$ กับ $\\exists y\\,\\forall x [P(x, y)]$ **ห้ามสลับลำดับโดยไม่ตรวจสอบ** เพราะ $\\forall x\\,\\exists y$ อนุญาตให้เลือก $y$ ที่เปลี่ยนตามค่า $x$ ได้ แต่ $\\exists y\\,\\forall x$ ต้องหา $y$ เพียงค่าเดียวที่ใช้ได้กับทุก $x$',
          },
          {
            type: 'callout',
            variant: 'examiner-tip',
            titleTh: 'ตัวอย่างเปรียบเทียบลำดับตัวบ่งปริมาณที่ออกสอบบ่อย',
            content:
              'บน $\\mathcal{U} = \\mathbb{R}$ ประพจน์ $\\forall x\\,\\exists y [x + y = 0]$ เป็น $T$ เพราะทุกค่า $x$ สามารถเลือก $y = -x$ ได้เสมอ แต่ $\\exists y\\,\\forall x [x + y = 0]$ เป็น $F$ เพราะไม่มีจำนวนจริง $y$ ตัวเดียวที่บวกกับทุก $x$ แล้วได้ $0$',
          },
        ],
      },
    ],
    workedExamples: [
      {
        id: 'we-logic-quant-1',
        titleTh: 'ตรวจสอบค่าความจริงของตัวบ่งปริมาณบนเอกภพสัมพัทธ์จำกัด',
        difficulty: 'easy',
        problemTh:
          'กำหนดเอกภพสัมพัทธ์ $\\mathcal{U} = \\{-2, -1, 0, 1, 2\\}$ จงหาค่าความจริงของ $\\forall x [x^2 \\ge x]$ และ $\\exists x [x^2 + 1 = 0]$',
        strategyTh: 'แทนสมาชิกทีละตัวใน $\\mathcal{U}$ สำหรับ $\\forall x$ ต้องจริงครบทุกตัว ส่วน $\\exists x$ เพียงพบ $1$ ตัวที่เป็นจริงก็พอ',
        steps: [
          {
            stepNumber: 1,
            titleTh: 'ตรวจสอบ $\\forall x [x^2 \\ge x]$ กับสมาชิกทั้ง 5 ตัว',
            explanationTh: 'แทน $x = -2, -1, 0, 1, 2$ ได้ $4 \\ge -2$, $1 \\ge -1$, $0 \\ge 0$, $1 \\ge 1$, $4 \\ge 2$ เป็นจริงทุกกรณี',
            mathLatex: 'x \\in \\{-2, -1, 0, 1, 2\\} \\implies x^2 \\ge x \\equiv T',
            tipTh: 'ข้อสังเกต: หากเปลี่ยน $\\mathcal{U} = \\mathbb{R}$ ประโยคนี้จะกลายเป็น $F$ เพราะ $x = 0.5$ ได้ $0.25 < 0.5$',
          },
          {
            stepNumber: 2,
            titleTh: 'ตรวจสอบ $\\exists x [x^2 + 1 = 0]$',
            explanationTh: 'สำหรับทุกจำนวนจริง $x$ จะได้ $x^2 \\ge 0$ ดังนั้น $x^2 + 1 \\ge 1 \\neq 0$ จึงไม่มี $x \\in \\mathcal{U}$ ที่ทำให้เป็นจริงเลย',
            mathLatex: '\\forall x \\in \\mathcal{U},\\; x^2 + 1 \\ge 1 \\neq 0 \\implies \\exists x [x^2 + 1 = 0] \\equiv F',
          },
        ],
        finalAnswerLatex: '\\forall x [x^2 \\ge x] \\equiv T,\\quad \\exists x [x^2 + 1 = 0] \\equiv F',
      },
      {
        id: 'we-logic-quant-2',
        titleTh: 'กระจายนิเสธของตัวบ่งปริมาณพร้อมตัวเชื่อมถ้า...แล้ว...',
        difficulty: 'medium',
        problemTh: 'จงหานิเสธของประพจน์ $\\forall x [x > 3 \\to x^2 > 9]$ โดยไม่ใช้สัญลักษณ์ $\\sim$ และ $\\to$',
        strategyTh: 'เปลี่ยนตัวบ่งปริมาณด้านนอกก่อน แล้วจึงกระจายนิเสธเข้าสู่ประโยคเปิดรูป $A \\to B$ ด้วยสูตร $A \\land \\sim B$',
        steps: [
          {
            stepNumber: 1,
            titleTh: 'กระจายนิเสธผ่านตัวบ่งปริมาณ $\\forall x$',
            explanationTh: 'เปลี่ยน $\\forall x$ เป็น $\\exists x$ แล้วใส่นิเสธให้ประโยคเปิดด้านใน',
            mathLatex: '\\sim\\bigl(\\forall x [x > 3 \\to x^2 > 9]\\bigr) \\equiv \\exists x [\\sim(x > 3 \\to x^2 > 9)]',
          },
          {
            stepNumber: 2,
            titleTh: 'ใช้สูตรนิเสธของถ้า...แล้ว... และกลับเครื่องหมายอสมการ',
            explanationTh: 'ใช้ $\\sim(A \\to B) \\equiv A \\land \\sim B$ และเปลี่ยน $\\sim(x^2 > 9)$ เป็น $x^2 \\le 9$',
            mathLatex: '\\exists x [x > 3 \\land \\sim(x^2 > 9)] \\equiv \\exists x [x > 3 \\land x^2 \\le 9]',
          },
        ],
        finalAnswerLatex: '\\exists x [x > 3 \\land x^2 \\le 9]',
      },
    ],
    conceptChecks: [
      {
        id: 'cc-logic-quant-1',
        promptTh: 'นิเสธของประพจน์ $\\forall x [x \\ge 2 \\to x^2 \\ge 4]$ ตรงกับข้อใด',
        type: 'mcq',
        options: [
          { id: '1', labelTh: '$\\exists x [x < 2 \\to x^2 < 4]$' },
          { id: '2', labelTh: '$\\exists x [x \\ge 2 \\land x^2 < 4]$' },
          { id: '3', labelTh: '$\\forall x [x \\ge 2 \\land x^2 < 4]$' },
          { id: '4', labelTh: '$\\exists x [x \\ge 2 \\land x^2 \\le 4]$' },
        ],
        correctOptionId: '2',
        explanationTh:
          'เปลี่ยน $\\forall x$ เป็น $\\exists x$ แล้วใช้ $\\sim(A \\to B) \\equiv A \\land \\sim B$ โดยนิเสธของ $x^2 \\ge 4$ คือ $x^2 < 4$ จึงได้ $\\exists x [x \\ge 2 \\land x^2 < 4]$',
      },
      {
        id: 'cc-logic-quant-2',
        promptTh: 'กำหนดให้ $\\mathcal{U} = \\{-1, 0, 1, 2\\}$ ประพจน์ในข้อใดมีค่าความจริงเป็น $F$',
        type: 'mcq',
        options: [
          { id: '1', labelTh: '$\\forall x [x^2 \\ge 0]$' },
          { id: '2', labelTh: '$\\exists x [x^2 = x]$' },
          { id: '3', labelTh: '$\\forall x [x + 2 > 0]$' },
          { id: '4', labelTh: '$\\forall x [x^2 > 0]$' },
        ],
        correctOptionId: '4',
        explanationTh:
          'ในข้อ 4 เมื่อแทน $x = 0 \\in \\mathcal{U}$ จะได้ $0^2 = 0$ ซึ่งไม่มากกว่า $0$ จึงพบตัวอย่างค้านทำให้ $\\forall x [x^2 > 0]$ มีค่าความจริงเป็น $F$ ส่วนข้อ 1–3 เป็น $T$ ทั้งหมด',
      },
    ],
    formulaCards: [
      {
        id: 'logic-quantifier-negation',
        topicId: 'logic',
        subtopicId: 'logic-quantifiers',
        examTrack: 'term1',
        titleTh: 'กฎการกระจายนิเสธของตัวบ่งปริมาณ',
        latex:
          '\\begin{gathered} \\sim\\bigl(\\forall x [P(x)]\\bigr) \\equiv \\exists x [\\sim P(x)] \\\\[4pt] \\sim\\bigl(\\exists x [P(x)]\\bigr) \\equiv \\forall x [\\sim P(x)] \\\\[4pt] \\sim\\bigl(\\forall x [P(x) \\to Q(x)]\\bigr) \\equiv \\exists x [P(x) \\land \\sim Q(x)] \\end{gathered}',
        variablesTh: [
          '$\\forall x$ อ่านว่า สำหรับ $x$ ทุกตัว และ $\\exists x$ อ่านว่า สำหรับ $x$ บางตัว',
          '$P(x), Q(x)$ คือประโยคเปิดบนเอกภพสัมพัทธ์ $\\mathcal{U}$',
        ],
        relatedLabId: 'lab-logic',
        relatedLabPresetId: 'quantifier',
        keywords: ['ตัวบ่งปริมาณ', 'ประโยคเปิด', 'นิเสธ', 'quantifier', 'forall', 'exists'],
      },
    ],
    embeddedLab: {
      labId: 'lab-logic',
      presetId: 'quantifier',
      captionTh:
        'ทดลองตรวจสอบค่าความจริงของ $\\forall x [P(x)]$ และ $\\exists x [P(x)]$ บนเอกภพสัมพัทธ์จำกัดพร้อมสังเกตตัวอย่างค้าน',
    },
    keywords: ['ตัวบ่งปริมาณ', 'ประโยคเปิด', 'นิเสธตัวบ่งปริมาณ', 'quantifier', 'forall', 'exists'],
  },
];
