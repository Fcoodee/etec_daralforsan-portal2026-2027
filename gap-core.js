/* gap-core.js (v10.8.140): منطق مشترك بين «الوثائق والمصادر» و«تقرير سد الفجوات»: بناء صفوف السجلات (الحالة الحيّة + المصدر + رموز الأسباب) وبناء تقرير المشرف.
   مصدر واحد للحقيقة: أي تعديل على حساب «يحتاج إجراءً» يُجرى هنا فقط. يتطلب phase-core.js وrecord-sources.js وrecord-reasons.js. */
(function () {
  "use strict";
  var P = window.PHC, E = P.esc, S = window.ETEC_SRC || {}, DEC = window.ETEC_DEC || {};
  var L = { ok: ["مصدر مربوط", "sr-ok"], candidate: ["مرشّح بانتظار\u00A0القرار", "sr-ca"], searching: ["مصدر ناقص", "sr-se"], none: ["لا يوجد مصدر", "sr-no"] };
  var RSN = window.ETEC_RSN || {}, RSL = Object.assign({ "ح": "قيد المراجعة: لم يُعتمد بعد في «2_معتمد»", "خ": "قالب فارغ: لم يُعبَّأ بعد", "ر": "أُعيد للتعبئة ولم يُصحَّح بعد", "م": "مصدر غير مكتمل ولا رمز فجوة مسجَّل" }, window.ETEC_RSN_LIST || {});
  var rows = [], noRep = [];
  function build() { rows = []; noRep = [];
  P.PH.inds.forEach(function (i) { i.recs.forEach(function (n) { var e = S[i.code + "|" + n] || { s: "none" }, rn = RSN[i.code + "|" + n] || null; var so = P.sOf(i), rk = (so.st || {})[n] || "blank", fl = (so.fl || {})[n]; if (so.live && rk === "blank" && fl && fl[0] === 1 && fl[2]) rk = "filled"; var sx = (rn && rn.s) || e.s, al = !so.live ? "" : (rk === "blank" || rk === "missing" || (rk === "approved" && (sx === "none" || sx === "candidate"))) ? "now" : (rk === "review" || rk === "filled" || rk === "returned" || (rk === "approved" && sx === "searching")) ? "soon" : ""; rows.push({ al: al, rs: rk, lv: !!so.live, d: i.d, code: i.code, st: i.st, n: n, s: (rn && rn.s) || e.s, c: (rn && rn.c) || [], cv: (rn && rn.cov) || "", nd: (rn && rn.need) || "", t: e.s === "ok" ? (e.src || "") : (e.note || ""), u: e.d || "", l: e.l || "", ref: e.ref || "", o: e.o || DEC[i.code + "|" + n] || DEC[n] || "" }); }); var sr = P.sOf(i); if (sr.live && !((sr.rep || {}).photos > 0)) noRep.push(i.code); });
    /* v10.8.137: «يحتاج إجراءً» يُحسب من ثلاثة أبعاد لا من رموز الأسباب اليدوية وحدها: مرحلة السجل الحيّة (ح قيد المراجعة · خ فارغ · ر أُعيد) + حالة المصدر (م) + رموز الفجوات المسجَّلة. النظيف = معتمد + مصدر مكتمل + بلا فجوة. الرموز المشتقة لا تُحتسب إلا مع حالة حيّة. */
    var SRCC = ["أ", "ب", "ج", "د", "هـ", "و", "ز"];
    rows.forEach(function (r) { var d = [];
      if (r.lv) { if (r.rs === "review" || r.rs === "filled") d.push("ح"); else if (r.rs === "blank" || r.rs === "missing") d.push("خ"); else if (r.rs === "returned") d.push("ر"); }
      if (r.s !== "ok" && !r.c.some(function (k) { return SRCC.indexOf(k) >= 0; })) d.push("م");
      r.c = r.c.concat(d); }); }
  var SV_DEF = { "ح": "مراجعة محتوى السجل المعبّأ ثم اعتماده أو إعادته للتعبئة مع بيان السبب", "خ": "تعبئة السجل من القالب ورفعه بالاسم نفسه", "ر": "تصحيح السجل المُعاد وفق ملاحظة المراجع ثم إعادة رفعه", "م": "تحديد المصدر المناسب للسجل وربطه به" };
  var SV_ST = { approved: ["معتمد داخليًا", "#047857", "#ecfdf5"], review: ["قيد المراجعة", "#b45309", "#fffbeb"], filled: ["قيد المراجعة", "#b45309", "#fffbeb"], blank: ["قالب فارغ", "#b91c1c", "#fef2f2"], missing: ["غير منشأ", "#b91c1c", "#fef2f2"], returned: ["أُعيد للتعبئة", "#7e22ce", "#faf5ff"] };
  var SV_SC = { ok: ["#047857", "#ecfdf5"], candidate: ["#b45309", "#fffbeb"], searching: ["#1d4ed8", "#eff6ff"], none: ["#b91c1c", "#fef2f2"] };
  function svShort(t, n) { t = String(t || "").replace(/\s+/g, " ").trim(); return t.length > n ? t.slice(0, n - 1) + "…" : t; }
  function svBuild(d, word) {
    var rs = rows.filter(function (r) { return r.d === d; });
    if (!rs.length || rs.some(function (r) { return !r.lv; })) return null;
    var T = P.PH.teams[d] || { sup: "", mem: [] }, inds = P.PH.inds.filter(function (i) { return i.d === d; }), h = function (x) { return E(x); };
    var dt = new Date(), D8 = dt.toLocaleDateString("ar-SA-u-ca-gregory-nu-latn", { day: "numeric", month: "long", year: "numeric" }), T8 = dt.toLocaleTimeString("ar-SA-u-nu-latn", { hour: "2-digit", minute: "2-digit" });
    var n = { ap: 0, rv: 0, bl: 0, rt: 0 }; rs.forEach(function (r) { if (r.rs === "approved") n.ap++; else if (r.rs === "review" || r.rs === "filled") n.rv++; else if (r.rs === "returned") n.rt++; else n.bl++; });
    var noRp = inds.filter(function (i) { return !((P.sOf(i).rep || {}).photos > 0); }), gap = rs.filter(function (r) { return r.c.length; }).length;
    var rc = {}; rs.forEach(function (r) { r.c.forEach(function (k) { rc[k] = (rc[k] || 0) + 1; }); }); var rk = Object.keys(rc).sort(function (a, b) { return rc[b] - rc[a]; }), mx = rk.length ? rc[rk[0]] : 1;
    var chip = function (txt, fg, bg) { return '<span class="ch" style="color:' + fg + ';background:' + bg + ';border-color:' + fg + '55">' + h(txt) + '</span>'; };
    var BR = "linear-gradient(90deg,#006666,#006666)";
    var css = '@font-face{font-family:Tajawal;font-weight:400;src:url(Tajawal-400.woff)}@font-face{font-family:Tajawal;font-weight:700;src:url(Tajawal-700.woff)}@font-face{font-family:Tajawal;font-weight:900;src:url(Tajawal-900.woff)}' +
      '*{-webkit-print-color-adjust:exact;print-color-adjust:exact;box-sizing:border-box}body{font:12px/1.65 Tajawal,Tahoma,Arial,sans-serif;color:#0f172a;margin:0;padding:0;direction:rtl}' +
      '.wm{position:fixed;inset:0;z-index:0;opacity:.14;display:flex;align-items:center;justify-content:center;pointer-events:none}.wm img{width:62%}.pg{position:relative;z-index:1}' +
      '.sh-head{display:flex;align-items:center;gap:14px;border-bottom:3px solid #006666;padding:10px 14px 8px}.logos{display:flex;align-items:center;gap:10px;flex:none}.logos img{height:46px;width:auto}.tt b{display:block;font-size:17px;color:#003d3d;line-height:1.4}.tt small{display:block;color:#475569;font-size:10.5px;line-height:1.55}.tt small.when{color:#003d3d;font-weight:800}' +
      '.dm{display:inline-block;margin-top:3px;background:#006666;color:#fff;border-radius:999px;padding:1px 14px;font-weight:900;font-size:12px}' +
      '.to{margin:10px 14px 0;padding:8px 12px;border:1px solid #e2e8f0;border-inline-start:5px solid #006666;border-radius:10px;background:#f0f7f7}' +
      'h2{margin:14px 14px 6px;font-size:14.5px;font-weight:900;color:#003d3d;border-bottom:2px solid #006666;padding-bottom:3px}' +
      '.st{display:grid;grid-template-columns:repeat(4,1fr);gap:8px;margin:0 14px}.bx{text-align:center;background:#fff;border:1px solid #e2e8f0;border-radius:10px;padding:8px 4px 4px;background-image:' + BR + ';background-size:100% 4px;background-repeat:no-repeat}.bx b{display:block;font-size:20px;font-weight:900;color:#003d3d}.bx span{font-size:11px;color:#475569}' +
      '.rb{margin:6px 14px 0}.rr{display:flex;align-items:center;gap:8px;margin:3px 0}.rr .lb{flex:0 0 46%;font-size:11.5px}.rr .bar{flex:1;height:10px;background:#eef2f7;border-radius:6px;overflow:hidden}.rr .bar i{display:block;height:100%;background:#006666;border-radius:6px}.rr .nn{flex:0 0 22px;text-align:center;font-weight:900;color:#003d3d}' +
      '.ind{margin:10px 14px 0;border:1px solid #dbe3ee;border-radius:12px;background:rgba(255,255,255,.93);padding-inline-start:0;background-image:' + BR.replace("90deg", "180deg") + ';background-size:6px 100%;background-repeat:no-repeat;background-position:right top;border-inline-start:0}' +
      '.ind table{width:calc(100% - 6px);margin-right:6px;border-collapse:collapse;background:#fff;border-radius:0 0 12px 0}thead{display:table-header-group}th{background:#003d3d;font-size:11px;color:#fff}th,td{border-top:1px solid #e8edf4;padding:5px 7px;vertical-align:top;text-align:right}tr{page-break-inside:avoid}' +
      'th.ih{background:#006666;color:#fff;border-top:0;padding:7px 10px}.ih .cd{display:inline-block;background:#fff;color:#003d3d;border-radius:8px;padding:1px 10px;font-weight:900;direction:ltr;margin-inline-end:6px}.ih .nm{font-weight:900;font-size:13px;color:#fff}.ih .sm{float:left;font-weight:700;font-size:11px;color:#fff}' +
      '.ch{display:inline-block;border:1px solid;border-radius:999px;padding:0 9px;margin:1px;font-weight:700;font-size:11px;white-space:nowrap}.rs{display:inline-block;background:#f1f5f9;border:1px solid #cbd5e1;border-radius:7px;padding:0 7px;margin:1px;font-size:11px}.nt div{margin:0 0 3px}.nt b{color:#006666}.ok{color:#047857;font-weight:700}' +
      '.ft{margin:14px 14px 10px;border-top:2px solid #006666;padding-top:6px;font-size:10.5px;color:#475569}@page{size:A4;margin:0}table.wrap{width:100%;border-collapse:collapse}table.wrap>thead>tr>td,table.wrap>tfoot>tr>td{height:10mm;padding:0;border:0}table.wrap>tbody>tr>td{padding:0 6mm;border:0}table.wrap th,table.wrap td{vertical-align:top}';
    var o = '<!doctype html><html lang="ar" dir="rtl"><head><meta charset="utf-8"><title>تقرير المشرف · ' + h(P.DN[d]) + '</title><style>' + css + '</style></head><body>' + (word ? "" : '<div class="wm"><img src="logo-outline.svg" alt=""></div>') + '<table class="wrap"><thead><tr><td></td></tr></thead><tfoot><tr><td></td></tr></tfoot><tbody><tr><td><div class="pg">';
    o += '<div class="sh-head">' + (word ? "" : '<div class="logos"><img src="logo1.png" alt="دار الفرسان"><img src="logo0.png" alt="Diploma 2026"></div>') + '<div class="tt"><b>تقرير سد الفجوات · المشرف وفريقه</b><small>مدارس دار الفرسان · قسم الدبلوما الأمريكية (بنين) · المرحلة الابتدائية · مشروع الاعتماد 2026-2027</small><small class="when">' + h(D8) + ' — ' + h(T8) + '</small><span class="dm">' + h(P.DN[d]) + '</span></div></div>';
    o += '<div class="to"><b>إلى:</b> المشرف ' + h(T.sup) + ' · أعضاء الفريق: ' + h((T.mem || []).join("، ")) + '<br><b>حالة السجلات بتاريخ:</b> ' + h(D8) + ' — ' + h(T8) + ' (من ملفات السجلات الحيّة في Drive وقت التصدير)</div>';
    o += '<h2>صورة المجال</h2><div class="st">' + [["مؤشرات", inds.length], ["سجلات", rs.length], ["معتمدة داخليًا", n.ap], ["قيد المراجعة", n.rv], ["قوالب فارغة", n.bl], ["مُعادة للتعبئة", n.rt], ["بلا تقرير شواهد", noRp.length], ["تحتاج إجراءً", gap]].map(function (x) { return '<div class="bx"><b>' + x[1] + '</b><span>' + x[0] + '</span></div>'; }).join("") + '</div>';
    o += '<h2>خطة سد الفجوات · عدد السجلات لكل سبب</h2><div class="rb">' + (rk.length ? rk.map(function (k) { return '<div class="rr"><span class="lb">' + h(RSL[k] || k) + '</span><span class="bar"><i style="width:' + Math.round(rc[k] / mx * 100) + '%"></i></span><span class="nn">' + rc[k] + '</span></div>'; }).join("") : '<span class="ok">لا فجوات موثّقة في هذا المجال.</span>') + '</div>';
    o += '<h2>المؤشرات وسجلاتها</h2>';
    inds.forEach(function (i) {
      var ir = rs.filter(function (r) { return r.code === i.code; }).sort(function (a, b) { return (b.c.length ? 1 : 0) - (a.c.length ? 1 : 0); }), rp = (P.sOf(i).rep || {}).photos > 0, ia = ir.filter(function (r) { return r.rs === "approved"; }).length, ig = ir.filter(function (r) { return r.c.length; }).length;
      o += '<section class="ind"><table><thead><tr><th class="ih" colspan="5"><span class="cd">' + h(i.code) + '</span><span class="nm">' + h(i.st) + '</span><span class="sm">' + ir.length + (ir.length === 1 ? " سجل" : " سجلات") + " · " + ia + " معتمد · " + ig + " يحتاج إجراءً · " + chip("تقرير الشواهد: " + (rp ? "مرفوع" : "لم يُرفع"), rp ? "#047857" : "#b91c1c", rp ? "#ecfdf5" : "#fef2f2") + '</span></th></tr>';
      o += '<tr><th style="width:17%">السجل</th><th style="width:11%">حالة السجل</th><th style="width:11%">حالة المصدر</th><th style="width:21%">الأسباب</th><th>التنويه</th></tr></thead><tbody>' + ir.map(function (r) {
        var st = SV_ST[r.rs] || [r.rs, "#475569", "#f1f5f9"], sc = SV_SC[r.s] || SV_SC.none, need = [];
        r.c.forEach(function (k) { var x = SV_DEF[k]; if (x && need.indexOf(x) < 0) need.push(x); }); if (r.nd && need.indexOf(r.nd) < 0) need.push(r.nd);
        var nt = r.c.length ? (r.cv ? '<div><b>ما يغطيه المصدر:</b> ' + h(svShort(r.cv, 300)) + '</div>' : '') + (need.length ? '<div><b>المطلوب:</b> ' + h(need.join(" · ")) + '</div>' : '') : '<div>' + h(svShort(r.t, 300) || "—") + '</div>';
        return '<tr><td><b>' + h(r.n) + '</b></td><td>' + chip(st[0], st[1], st[2]) + '</td><td>' + chip(L[r.s][0], sc[0], sc[1]) + '</td><td>' + (r.c.length ? r.c.map(function (k) { return '<span class="rs">' + h(RSL[k] || k) + '</span>'; }).join("") : '<span class="ok">لا فجوة موثّقة</span>') + '</td><td class="nt">' + nt + '</td></tr>';
      }).join("") + '</tbody></table></section>';
    });
    o += '<div class="ft"><b>ملاحظات مهنية:</b> تقرير داخلي لتتبّع العمل وسدّ الفجوات، وليس حكمًا أو اعتمادًا من هيئة تقويم التعليم والتدريب؛ و«معتمد داخليًا» تعني مراجعة المشرف الأكاديمي داخل المنصة. أسباب الفجوات ونصوص «المطلوب» صيغت بمساعدة الذكاء الاصطناعي من نصوص المصادر المسجَّلة ويراجعها مدير النظام. لا يتضمن التقرير بيانات طلاب ولا أسماء أفراد غير فريق المجال. مصدر كل سجل مذكور في خانة التنويه. صدر في ' + h(D8) + ' · ' + h(T8) + '.</div></div></td></tr></tbody></table></body></html>';
    return o;
  }
  window.GapCore = { L: L, RSN: RSN, RSL: RSL, build: function () { build(); return { rows: rows, noRep: noRep }; }, svBuild: svBuild };
})();
