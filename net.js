// net.js - saari CJR site ke liye, online + offline
(function () {
  const patti = document.createElement("div");
  patti.style.cssText = "position:fixed;top:0;left:0;right:0;z-index:99999;text-align:center;padding:8px;font-family:sans-serif;font-size:14px;color:#fff;display:none";
  document.body.appendChild(patti);

  function dikhao(text, rang, gayab) {
    patti.textContent = text;
    patti.style.background = rang;
    patti.style.display = "block";
    if (gayab) setTimeout(() => patti.style.display = "none", gayab);
  }

  // --- Speed pehchanna ---
  function speedDekho() {
    const c = navigator.connection;
    if (!c) return;
    const dheema = c.effectiveType === "2g" || c.effectiveType === "slow-2g" || c.saveData;
    document.body.classList.toggle("dheema-net", dheema);
    if (dheema && navigator.onLine) {
      dikhao("Net dheema hai, halke mode me chala raha hu.", "#0369a1", 4000);
    }
  }

  // --- Dobara try karke bhejna ---
  window.CJR = window.CJR || {};
  window.CJR.bhejo = async function (url, data, tryBache) {
    tryBache = tryBache === undefined ? 3 : tryBache;
    try {
      const jawab = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data)
      });
      if (!jawab.ok) throw new Error("server ne mana kiya");
      return jawab;
    } catch (e) {
      if (tryBache > 0 && navigator.onLine) {
        await new Promise(r => setTimeout(r, 2000));
        return window.CJR.bhejo(url, data, tryBache - 1);
      }
      window.CJR.lineMeLagao({ url: url, data: data });
      dikhao("Abhi nahi gaya, line me laga diya. Net aate hi jayega.", "#b45309", 4000);
    }
  };

  // --- Line wala kaam ---
  window.CJR.lineMeLagao = function (kaam) {
    const line = JSON.parse(localStorage.getItem("cjr-line") || "[]");
    line.push(kaam);
    localStorage.setItem("cjr-line", JSON.stringify(line));
  };

  async function lineSaafKaro() {
    const line = JSON.parse(localStorage.getItem("cjr-line") || "[]");
    if (!line.length) return;
    localStorage.removeItem("cjr-line");
    for (const kaam of line) {
      if (kaam.url) await window.CJR.bhejo(kaam.url, kaam.data);
      else window.dispatchEvent(new CustomEvent("cjr-ruka-kaam", { detail: kaam }));
    }
    dikhao("Ruka hua saara kaam bhej diya.", "#15803d", 3000);
  }

  // --- Naya version check ---
  async function versionDekho() {
    try {
      const jawab = await fetch("version.json?t=" + Date.now());
      if (!jawab.ok) return;
      const naya = (await jawab.json()).version;
      const purana = localStorage.getItem("cjr-version");
      if (purana && purana !== naya) {
        dikhao("Naya version aaya hai. Page refresh karo.", "#7c3aed", 6000);
      }
      localStorage.setItem("cjr-version", naya);
    } catch (e) { /* net nahi hai, chup raho */ }
  }

  function netGaya() {
    dikhao("Offline ho. Jo bina net chal sakta hai, wo chal raha hai.", "#b45309");
  }

  function netAaya() {
    dikhao("Online ho gaye.", "#15803d", 2000);
    speedDekho();
    lineSaafKaro();
    versionDekho();
  }

  window.addEventListener("offline", netGaya);
  window.addEventListener("online", netAaya);
  if (navigator.connection) navigator.connection.addEventListener("change", speedDekho);

  if (navigator.onLine) { speedDekho(); versionDekho(); }
  else netGaya();
})();