// Dil seçimi: adresteki #tr/#en, yoksa tarayıcı dili. Hiçbir şey saklanmaz; JS kapalıysa iki dil de görünür.
(function () {
  var root = document.documentElement;
  root.classList.add("js");
  function set(lang) {
    root.lang = lang;
    document.querySelectorAll("[data-lang]").forEach(function (e) { e.classList.toggle("on", e.dataset.lang === lang); });
    document.querySelectorAll(".lang button").forEach(function (b) { b.setAttribute("aria-pressed", String(b.value === lang)); });
    document.title = document.body.dataset[lang];
    document.querySelectorAll("a[data-page]").forEach(function (a) { a.href = a.getAttribute("href").split("#")[0] + "#" + lang; });
  }
  function fromHash() {
    var h = location.hash.slice(1);
    if (h === "tr" || h === "en") return set(h);
    var lang = root.lang && document.querySelector(".lang [aria-pressed=true]") ? root.lang : (navigator.language || "").toLowerCase().indexOf("tr") === 0 ? "tr" : "en";
    set(lang);
    if (h !== "report-ad") return;
    var d = document.getElementById("report-ad-" + lang);
    if (d) { d.open = true; d.scrollIntoView(); }
  }
  document.querySelectorAll(".lang button").forEach(function (b) { b.addEventListener("click", function () { set(b.value); }); });
  window.addEventListener("hashchange", fromHash);
  fromHash();
})();
