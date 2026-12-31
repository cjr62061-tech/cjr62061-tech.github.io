// storage.js - IndexedDB, localStorage se bahut bada
window.CJR = window.CJR || {};

function dbKholo() {
  return new Promise((sahi, galat) => {
    const maang = indexedDB.open("cjr-data", 1);
    maang.onupgradeneeded = () => maang.result.createObjectStore("cheej");
    maang.onsuccess = () => sahi(maang.result);
    maang.onerror = () => galat(maang.error);
  });
}

window.CJR.saveKaro = async function (naam, cheej) {
  const db = await dbKholo();
  return new Promise((sahi, galat) => {
    const kaam = db.transaction("cheej", "readwrite").objectStore("cheej").put(cheej, naam);
    kaam.onsuccess = () => sahi(true);
    kaam.onerror = () => galat(kaam.error);
  });
};

window.CJR.laao = async function (naam) {
  const db = await dbKholo();
  return new Promise((sahi, galat) => {
    const kaam = db.transaction("cheej").objectStore("cheej").get(naam);
    kaam.onsuccess = () => sahi(kaam.result);
    kaam.onerror = () => galat(kaam.error);
  });
};

window.CJR.mitao = async function (naam) {
  const db = await dbKholo();
  return new Promise((sahi, galat) => {
    const kaam = db.transaction("cheej", "readwrite").objectStore("cheej").delete(naam);
    kaam.onsuccess = () => sahi(true);
    kaam.onerror = () => galat(kaam.error);
  });
};