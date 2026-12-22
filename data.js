/* Madar school demo — students, attendance, monthly fees, grades. */
(function () {
  function iso(n) { var d = new Date(); d.setHours(12, 0, 0, 0); d.setDate(d.getDate() + n); return d.toISOString().slice(0, 10); }
  window.SEED = {
    school_ar: "أكاديمية مَدار", school_en: "Madar Academy",
    groups: [
      { id: "g1", name_ar: "ثالثة ثانوي — رياضيات", name_en: "Grade 12 — Maths" },
      { id: "g2", name_ar: "ثانية ثانوي — فيزياء", name_en: "Grade 11 — Physics" },
      { id: "g3", name_ar: "أولى ثانوي — إنجليزي", name_en: "Grade 10 — English" }
    ],
    students: [
      { id: "s1", name_ar: "يوسف إبراهيم", name_en: "Youssef Ibrahim", groupId: "g1", phone: "01012345678", fee: 600, paid: true },
      { id: "s2", name_ar: "مريم أحمد", name_en: "Mariam Ahmed", groupId: "g1", phone: "01198765432", fee: 600, paid: true },
      { id: "s3", name_ar: "عمر خالد", name_en: "Omar Khaled", groupId: "g1", phone: "01234567890", fee: 600, paid: false },
      { id: "s4", name_ar: "نور الدين سامي", name_en: "Nour El Din Samy", groupId: "g2", phone: "01055556666", fee: 650, paid: false },
      { id: "s5", name_ar: "حبيبة مصطفى", name_en: "Habiba Mostafa", groupId: "g2", phone: "01554445566", fee: 650, paid: true },
      { id: "s6", name_ar: "أحمد طارق", name_en: "Ahmed Tarek", groupId: "g3", phone: "01077778888", fee: 450, paid: false },
      { id: "s7", name_ar: "سلمى عادل", name_en: "Salma Adel", groupId: "g3", phone: "01066667777", fee: 450, paid: true },
      { id: "s8", name_ar: "زياد هشام", name_en: "Ziad Hesham", groupId: "g2", phone: "01277776666", fee: 650, paid: true }
    ],
    attendance: [
      { date: iso(-3), present: ["s1", "s2", "s4", "s5"], absent: ["s3", "s6", "s7", "s8"] },
      { date: iso(-1), present: ["s1", "s3", "s5", "s8"], absent: ["s2", "s4", "s6", "s7"] }
    ],
    grades: [
      { studentId: "s1", subject_ar: "رياضيات", subject_en: "Maths", score: 47, max: 50 },
      { studentId: "s2", subject_ar: "رياضيات", subject_en: "Maths", score: 43, max: 50 },
      { studentId: "s3", subject_ar: "رياضيات", subject_en: "Maths", score: 31, max: 50 },
      { studentId: "s4", subject_ar: "فيزياء", subject_en: "Physics", score: 38, max: 50 },
      { studentId: "s5", subject_ar: "فيزياء", subject_en: "Physics", score: 45, max: 50 },
      { studentId: "s6", subject_ar: "إنجليزي", subject_en: "English", score: 27, max: 50 },
      { studentId: "s7", subject_ar: "إنجليزي", subject_en: "English", score: 41, max: 50 },
      { studentId: "s8", subject_ar: "فيزياء", subject_en: "Physics", score: 35, max: 50 }
    ]
  };
})();
