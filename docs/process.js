// 임박 품목 규칙. 브라우저와 node 양쪽에서 같은 코드를 씁니다.
(function (root) {
  var DAY = 86400000;

  // "YYYY-MM-DD" 이고 실제 있는 날짜일 때만 날짜(UTC 자정)를 돌려줍니다. 아니면 null.
  function parseDate(s) {
    var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(s);
    if (!m) return null;
    var t = Date.UTC(+m[1], +m[2] - 1, +m[3]);
    var d = new Date(t);
    if (d.getUTCFullYear() !== +m[1] || d.getUTCMonth() !== +m[2] - 1 || d.getUTCDate() !== +m[3]) return null;
    return t;
  }

  // 따옴표를 아는 아주 작은 CSV 읽기. 첫 줄은 머리글.
  function parseCsv(text) {
    var rows = [], row = [], cur = "", q = false;
    text = text.replace(/^\uFEFF/, "");
    for (var i = 0; i < text.length; i++) {
      var c = text[i];
      if (q) {
        if (c === '"' && text[i + 1] === '"') { cur += '"'; i++; }
        else if (c === '"') q = false;
        else cur += c;
      } else if (c === '"') q = true;
      else if (c === ",") { row.push(cur); cur = ""; }
      else if (c === "\n" || c === "\r") {
        if (c === "\r" && text[i + 1] === "\n") i++;
        row.push(cur); rows.push(row); row = []; cur = "";
      } else cur += c;
    }
    if (cur !== "" || row.length) { row.push(cur); rows.push(row); }
    var head = rows.shift() || [];
    return rows.filter(function (r) { return r.join("") !== ""; }).map(function (r) {
      var o = {};
      head.forEach(function (h, i) { o[h.trim()] = (r[i] || "").trim(); });
      return o;
    });
  }

  // rows: [{이름, 유통기한, ...}], base: "YYYY-MM-DD" 또는 ""
  function process(rows, base) {
    var excluded = [], items = [];
    var b = base ? parseDate(base) : null;
    rows.forEach(function (r) {
      var reasons = [];
      var name = r["이름"] || "", exp = r["유통기한"] || "";
      if (!name) reasons.push("이름이 비어 있음");
      if (!exp) reasons.push("유통기한이 비어 있음");
      else if (parseDate(exp) === null) reasons.push("유통기한 형식이 틀림");
      if (reasons.length) { excluded.push({ row: r, reasons: reasons }); return; }
      items.push({ name: name, exp: exp, diff: b === null ? null : Math.round((parseDate(exp) - b) / DAY) });
    });
    var state, shown = [];
    if (b === null) state = "no-base";
    else {
      shown = items.filter(function (x) { return x.diff >= -3 && x.diff <= 5; });
      shown.sort(function (a, c) { return a.exp < c.exp ? -1 : a.exp > c.exp ? 1 : a.name.localeCompare(c.name, "ko"); });
      shown.forEach(function (x) { x.overdue = x.diff < 0; });
      state = shown.length ? "list" : "empty";
    }
    return { state: state, shown: shown, excluded: excluded };
  }

  var api = { parseDate: parseDate, parseCsv: parseCsv, process: process };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  else root.ExpiryRules = api;
})(typeof window !== "undefined" ? window : this);

