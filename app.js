(function () {
  var WA = "5492966715934";
  var MAIL = "fraternitadiliberipensatori@gmail.com";
  var form = document.getElementById("form");
  if (!form) return;
  var $ = function (id) { return document.getElementById(id); };
  var fields = ["f-nombre", "f-ciudad", "f-contacto", "f-mensaje"];

  function buildText() {
    var n = $("f-nombre").value.trim(), c = $("f-ciudad").value.trim(),
        k = $("f-contacto").value.trim(), m = $("f-mensaje").value.trim();
    var t = "Hola, soy " + (n || "…") + (c ? " de " + c : "") + ". Escribo a la R.L. Fraternita Liberi Pensatori N° 71.\n\n" + (m || "…");
    if (k) t += "\n\nMi contacto: " + k;
    return t;
  }
  function refresh() {
    var t = buildText();
    $("send-wa").href = "https://wa.me/" + WA + "?text=" + encodeURIComponent(t);
    $("send-mail").href = "mailto:" + MAIL + "?subject=" + encodeURIComponent("Consulta a la Logia N° 71") + "&body=" + encodeURIComponent(t);
  }
  fields.forEach(function (id) { $(id).addEventListener("input", refresh); });
  refresh();

  function check(e) {
    var ok = $("f-nombre").value.trim() && $("f-mensaje").value.trim();
    if (!ok) {
      e.preventDefault();
      $("f-msg").textContent = "Completá tu nombre y el mensaje para poder enviar la consulta.";
      ($("f-nombre").value.trim() ? $("f-mensaje") : $("f-nombre")).focus();
    } else { $("f-msg").textContent = ""; }
  }
  $("send-wa").addEventListener("click", check);
  $("send-mail").addEventListener("click", check);
  form.addEventListener("submit", function (e) { e.preventDefault(); });

  var cp = $("copy-mail");
  if (cp) cp.addEventListener("click", function () {
    var b = this;
    function sel() {
      var s = window.getSelection(), r = document.createRange();
      r.selectNodeContents($("mail-text")); s.removeAllRanges(); s.addRange(r);
    }
    try {
      navigator.clipboard.writeText(MAIL).then(function () {
        b.textContent = "Copiado"; setTimeout(function () { b.textContent = "Copiar correo"; }, 1500);
      }, sel);
    } catch (e) { sel(); }
  });
})();
