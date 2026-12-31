// offline.js - saari CJR site ke liye
(function () {
  const patti = document.createElement("div");
  patti.style.cssText = "position:fixed;top:0;left:0;right:0;z-index:99999;text-align:center;padding:8px;font-family:sans-serif;font-size:14px;color:#fff;display:none";
  document.body.appendChild(patti);

  function dikhao(text, rang) {
    patti.textContent = text;
    patti.style.background = rang;
    patti.style.display = "block";
  }

  function netGaya() {
    dikhao("Offline ho. Jo bina net chal sakta hai, wo chal raha hai.", "#b45309");
  }

  function netAaya() {
    dikhao("Online ho gaye. Ruka hua kaam bhej raha hu...", "#15803d");
    lineSaafKaro();
    setTimeout(() => patti.style.display = "none", 3000);
  }

  // Ruka hua kaam line me lagana
  window.CJR = window.CJR || {};
  window.CJR.lineMeLagao = function (kaam) {
    const line = JSON.parse(localStorage.getItem("cjr-line") || "[]");
    line.push(kaam);
    localStorage.setItem("cjr-line", JSON.stringify(line));
  };

  function lineSaafKaro() {
    const line = JSON.parse(localStorage.getItem("cjr-line") || "[]");
    if (!line.length) return;
    localStorage.removeItem("cjr-line");
    line.forEach((kaam) => {
      window.dispatchEvent(new CustomEvent("cjr-ruka-kaam", { detail: kaam }));
    });
  }

  window.addEventListener("offline", netGaya);
  window.addEventListener("online", netAaya);
  if (!navigator.onLine) netGaya();
})();