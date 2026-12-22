/* Madar school — simple: students and fees, attendance, grades. */
(function () {
  "use strict";
  var KEY = "madar_school_v1", LANG_KEY = "madar_lang";
  var lang = localStorage.getItem(LANG_KEY) || "ar";
  var T = {
    ar: {
      demoBar: "نسخة تجريبية — الطلاب والحضور والدرجات بيانات تجريبية ومحفوظة في متصفحك فقط",
      brandSub: "مدرسة وأكاديمية",
      nav_students: "الطلاب", nav_att: "الحضور", nav_grades: "الدرجات",
      s_students: "طلاب", s_att: "حضور", s_grades: "درجات",
      studentsTitle: "الطلاب", studentsSub: "كل طالب ومجموعته ومصروفه الشهري",
      attTitle: "الحضور", attSub: "علّم الحضور النهاردة واحفظ",
      gradesTitle: "الدرجات", gradesSub: "درجة كل طالب في مادته، وتتحفظ",
      group: "المجموعة", phone: "التليفون", fee: "المصروف الشهري", paid: "دفع", unpaid: "لم يدفع",
      students: "طلاب", unpaidTotal: "متأخر شهري", collected: "محصل الشهر", attendance: "حضور",
      present: "حاضر", absent: "غايب", save: "احفظ", saved: "اتحفظ",
      subject: "المادة", score: "الدرجة", max: "من", avg: "المتوسط", rate: "نسبة الحضور",
      payToggle: "تسجيل الدفع", undoPay: "إلغاء الدفع",
      reset: "رجّع البيانات التجريبية", confirmReset: "هترجع البيانات من الأول؟",
      foot: "نسخة تجريبية من مَدار. البيانات في المتصفح ده بس.",
      noGrades: "مفيش درجات مسجلة.", today: "النهاردة", lastSessions: "آخر الحضور"
    },
    en: {
      demoBar: "Demo — students, attendance and grades are sample data, stored in your browser only",
      brandSub: "School and academy",
      nav_students: "Students", nav_att: "Attendance", nav_grades: "Grades",
      s_students: "Students", s_att: "Attendance", s_grades: "Grades",
      studentsTitle: "Students", studentsSub: "Every student with their group and monthly fee",
      attTitle: "Attendance", attSub: "Mark today's attendance and save",
      gradesTitle: "Grades", gradesSub: "Each student's score in their subject",
      group: "Group", phone: "Phone", fee: "Monthly fee", paid: "Paid", unpaid: "Not paid",
      students: "students", unpaidTotal: "Owed this month", collected: "Collected", attendance: "attendance",
      present: "Present", absent: "Absent", save: "Save", saved: "Saved",
      subject: "Subject", score: "Score", max: "out of", avg: "Average", rate: "Attendance",
      payToggle: "Mark paid", undoPay: "Undo payment",
      reset: "Reset demo data", confirmReset: "Reset the demo data?",
      foot: "A Madar demo. Data stays in this browser.",
      noGrades: "No grades yet.", today: "Today", lastSessions: "Recent attendance"
    }
  };
  function t(k) { return (T[lang] && T[lang][k]) || T.ar[k] || k; }
  function pick(o, f) { return !o ? "" : (lang === "en" ? (o[f + "_en"] || o[f + "_ar"] || "") : (o[f + "_ar"] || o[f + "_en"] || "")); }
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function money(n) { var s = new Intl.NumberFormat("en-US", { maximumFractionDigits: 0 }).format(Math.round(n || 0)); return lang === "en" ? "EGP " + s : s + " ج.م"; }
  function todayISO() { return new Date().toISOString().slice(0, 10); }
  var MON_AR = ["يناير", "فبراير", "مارس", "أبريل", "مايو", "يونيو", "يوليو", "أغسطس", "سبتمبر", "أكتوبر", "نوفمبر", "ديسمبر"];
  var MON_EN = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  function fmtDate(iso) { var p = String(iso).split("-"); return p[2] + " " + (lang === "en" ? MON_EN[+p[1] - 1] : MON_AR[+p[1] - 1]); }

  var state;
  function load() { try { var r = localStorage.getItem(KEY); if (r) return JSON.parse(r); } catch (e) {} return JSON.parse(JSON.stringify(window.SEED)); }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) {} }
  state = load();
  function grp(id) { return state.groups.filter(function (g) { return g.id === id; })[0]; }
  function gradeOf(sid) { return state.grades.filter(function (g) { return g.studentId === sid; })[0]; }
  function attRate(sid) {
    var recs = state.attendance.filter(function (a) { return (a.present || []).indexOf(sid) > -1 || (a.absent || []).indexOf(sid) > -1; });
    var p = recs.filter(function (a) { return (a.present || []).indexOf(sid) > -1; }).length;
    return recs.length ? Math.round(p / recs.length * 100) : null;
  }

  var IC = {
    students: '<svg viewBox="0 0 24 24"><circle cx="9" cy="8" r="3.2"/><path d="M3.5 20c.6-3.4 2.8-5 5.5-5s4.9 1.6 5.5 5"/><path d="M16 5.5a3 3 0 0 1 0 5.6M17.5 20c-.2-2-.7-3.6-1.6-4.8 2.6-.3 4.3 1.4 4.6 4.8"/></svg>',
    att: '<svg viewBox="0 0 24 24"><rect x="4" y="4.5" width="16" height="16" rx="3"/><path d="M8 3v3.5M16 3v3.5M4 9.5h16M8.5 14.5l2 2 4-4"/></svg>',
    grades: '<svg viewBox="0 0 24 24"><path d="M4 20V9M10 20V4M16 20v-7M22 20H2"/></svg>'
  };
  var NAV = ["students", "att", "grades"];
  function paintChrome(route) {
    document.documentElement.lang = lang; document.documentElement.dir = lang === "en" ? "ltr" : "rtl";
    document.getElementById("demoBar").textContent = t("demoBar");
    document.getElementById("brandName").textContent = lang === "en" ? "Madar" : "مَدار";
    document.getElementById("brandSub").textContent = t("brandSub");
    document.getElementById("langBtn").textContent = lang === "en" ? "عربي" : "EN";
    document.getElementById("coName").textContent = lang === "en" ? state.school_en : state.school_ar;
    document.getElementById("side").innerHTML = NAV.map(function (k) { return '<a href="#/' + k + '"' + (k === route ? ' aria-current="page"' : "") + ">" + IC[k] + "<span>" + t("nav_" + k) + "</span></a>"; }).join("");
    document.getElementById("tabbar").innerHTML = NAV.map(function (k) { return '<a href="#/' + k + '"' + (k === route ? ' aria-current="page"' : "") + ">" + IC[k] + "<span>" + t("s_" + k) + "</span></a>"; }).join("");
  }
  function head(title, sub) { return '<div class="phead"><div><h1>' + title + '</h1><p class="sub">' + sub + "</p></div></div>"; }

  function viewStudents() {
    var unpaid = state.students.filter(function (s) { return !s.paid; });
    var collected = state.students.filter(function (s) { return s.paid; }).reduce(function (a, s) { return a + s.fee; }, 0);
    var html = head(t("studentsTitle"), t("studentsSub"));
    html += '<div class="grid g4" style="margin-bottom:14px">' +
      '<div class="kpi ink"><div class="lab">' + t("students") + '</div><div class="val mono">' + state.students.length + "</div></div>" +
      '<div class="kpi good"><div class="lab">' + t("collected") + '</div><div class="val mono">' + money(collected) + "</div></div>" +
      '<div class="kpi bad"><div class="lab">' + t("unpaidTotal") + '</div><div class="val mono">' + money(unpaid.reduce(function (a, s) { return a + s.fee; }, 0)) + "</div></div>" +
      '<div class="kpi"><div class="lab">' + t("unpaid") + '</div><div class="val mono">' + unpaid.length + "</div></div></div>";
    html += '<div class="rows">' + state.students.map(function (s) {
      var g = grp(s.groupId), r = attRate(s.id);
      return '<div class="row-card"><div class="who"><b>' + esc(pick(s, "name")) + "</b><span>" + esc(pick(g, "name")) + " · " + esc(s.phone) + " · " + money(s.fee) + (r === null ? "" : " · " + t("rate") + " " + r + "%") + '</span></div>' +
        '<div class="end"><span class="pill ' + (s.paid ? "p-green" : "p-red") + '">' + t(s.paid ? "paid" : "unpaid") + "</span>" +
        '<button class="btn btn-sm btn-ghost" data-action="toggle-pay" data-id="' + s.id + '">' + t(s.paid ? "undoPay" : "payToggle") + "</button></div></div>";
    }).join("") + "</div>";
    html += '<p class="foot-note">' + t("foot") + ' · <button type="button" data-action="reset">' + t("reset") + "</button></p>";
    return html;
  }

  var attToday = {};
  function viewAtt() {
    var d = todayISO();
    var rec = state.attendance.filter(function (a) { return a.date === d; })[0];
    if (rec && Object.keys(attToday).length === 0) { (rec.present || []).forEach(function (id) { attToday[id] = true; }); (rec.absent || []).forEach(function (id) { attToday[id] = false; }); }
    var html = head(t("attTitle"), t("attSub"));
    html += '<div class="rows">' + state.students.map(function (s) {
      var g = grp(s.groupId);
      var st = attToday[s.id];
      return '<div class="row-card"><div class="who"><b>' + esc(pick(s, "name")) + "</b><span>" + esc(pick(g, "name")) + "</span></div>" +
        '<div class="end btn-row"><button class="btn btn-sm ' + (st === true ? "btn-primary" : "btn-ghost") + '" data-action="mark" data-id="' + s.id + '" data-v="1">' + t("present") + "</button>" +
        '<button class="btn btn-sm ' + (st === false ? "btn-primary" : "btn-ghost") + '" data-action="mark" data-id="' + s.id + '" data-v="0">' + t("absent") + "</button></div></div>";
    }).join("") + "</div>";
    html += '<div style="margin-top:14px"><button class="btn btn-primary btn-block" data-action="save-att">' + t("save") + "</button></div>";
    var recent = state.attendance.slice().sort(function (a, b) { return a.date < b.date ? 1 : -1; }).slice(0, 4);
    html += '<div class="section"><h2>' + t("lastSessions") + '</h2><div class="rows">' + recent.map(function (a) {
      return '<div class="row-card"><div class="who"><b>' + fmtDate(a.date) + "</b><span>" + (a.present || []).length + " " + t("present") + " · " + (a.absent || []).length + " " + t("absent") + "</span></div></div>";
    }).join("") + "</div></div>";
    return html;
  }

  function viewGrades() {
    var html = head(t("gradesTitle"), t("gradesSub"));
    html += '<div class="table-wrap"><table><thead><tr><th>' + t("students") + "</th><th>" + t("group") + "</th><th>" + t("subject") + '</th><th class="num">' + t("score") + '</th><th class="num">' + t("max") + "</th></tr></thead><tbody>" +
      state.students.map(function (s) {
        var g = grp(s.groupId), gr = gradeOf(s.id);
        return "<tr><td><b>" + esc(pick(s, "name")) + "</b></td><td>" + esc(pick(g, "name")) + "</td><td>" + (gr ? esc(pick(gr, "subject")) : "—") +
          '</td><td class="num"><input data-grade="' + s.id + '" type="number" min="0" step="1" value="' + (gr ? gr.score : "") + '" style="width:74px;padding:5px 7px"></td><td class="num">' + (gr ? gr.max : 50) + "</td></tr>";
      }).join("") + "</tbody></table></div>";
    html += '<div style="margin-top:12px"><button class="btn btn-primary btn-block" data-action="save-grades">' + t("save") + "</button></div>";
    var scored = state.grades;
    var avg = scored.length ? scored.reduce(function (a, g) { return a + g.score / g.max * 100; }, 0) / scored.length : 0;
    html += '<div class="section grid g2"><div class="kpi"><div class="lab">' + t("avg") + '</div><div class="val mono">' + Math.round(avg) + "%</div></div>" +
      '<div class="kpi"><div class="lab">' + t("students") + '</div><div class="val mono">' + scored.length + "</div></div></div>";
    return html;
  }

  var routes = { students: viewStudents, att: viewAtt, grades: viewGrades };
  function currentRoute() { var p = (location.hash || "#/students").replace(/^#\/?/, "").split("/"); return routes[p[0]] ? p[0] : "students"; }
  function render() { var r = currentRoute(); paintChrome(r); document.getElementById("app").innerHTML = routes[r](); }

  document.addEventListener("click", function (e) {
    var el = e.target.closest("[data-action]"); if (!el) return;
    var a = el.getAttribute("data-action"), id = el.getAttribute("data-id");
    if (a === "reset") { if (confirm(t("confirmReset"))) { state = JSON.parse(JSON.stringify(window.SEED)); attToday = {}; save(); render(); } return; }
    if (a === "toggle-pay") { var s = state.students.filter(function (x) { return x.id === id; })[0]; if (s) { s.paid = !s.paid; save(); render(); } return; }
    if (a === "mark") { attToday[id] = el.getAttribute("data-v") === "1"; render(); return; }
    if (a === "save-att") {
      var d = todayISO(), present = [], absent = [];
      state.students.forEach(function (s) { (attToday[s.id] === false ? absent : present).push(s.id); });
      var rec = state.attendance.filter(function (x) { return x.date === d; })[0];
      if (rec) { rec.present = present; rec.absent = absent; } else state.attendance.push({ date: d, present: present, absent: absent });
      save(); render(); return;
    }
    if (a === "save-grades") {
      Array.prototype.forEach.call(document.querySelectorAll("[data-grade]"), function (inp) {
        var sid = inp.getAttribute("data-grade");
        var val = inp.value === "" ? null : +inp.value;
        var g = gradeOf(sid);
        if (val === null) return;
        if (g) g.score = val;
        else {
          var st = state.students.filter(function (x) { return x.id === sid; })[0];
          var gr = grp(st.groupId);
          var subj = gr ? pick(gr, "name").split("—").pop().trim() : "مادة";
          state.grades.push({ studentId: sid, subject_ar: subj, subject_en: subj, score: val, max: 50 });
        }
      });
      save(); render(); return;
    }
  });
  document.getElementById("langBtn").addEventListener("click", function () { lang = lang === "ar" ? "en" : "ar"; localStorage.setItem(LANG_KEY, lang); render(); });
  window.addEventListener("hashchange", render);
  render();
})();
