// صور الشرح بتتكبّر لما تدوس عليها، واللينكات اللي بتشاور على جزء مقفول بتفتحه
(function () {
  var lb = document.getElementById("lb");
  if (lb) {
    var big = lb.querySelector("img");
    document.querySelectorAll(".steps img, .gallery img").forEach(function (img) {
      img.addEventListener("click", function () {
        big.src = img.src; big.alt = img.alt; lb.classList.add("on");
      });
    });
    lb.addEventListener("click", function () { lb.classList.remove("on"); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") lb.classList.remove("on"); });
  }
  function openFromHash() {
    var id = location.hash.slice(1);
    if (!id) return;
    var el = document.getElementById(id);
    if (el && el.tagName === "DETAILS") { el.open = true; setTimeout(function () { el.scrollIntoView({ block: "start" }); }, 30); }
  }
  window.addEventListener("hashchange", openFromHash);
  openFromHash();
})();
