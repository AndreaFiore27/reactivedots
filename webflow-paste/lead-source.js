/* ────────────────────────────────────────────────────────────
 * REACTIVEDOTS — Lead source tracking
 * Incolla questo dentro: Webflow → Project Settings → Custom Code
 *   → Footer Code (prima di </body>), avvolto in <script>...</script>.
 *
 * Scrive l'etichetta della pagina corrente nel campo nascosto
 * "Provenienza" del form (input con attributo data-rd-source),
 * al load e di nuovo subito prima dell'invio.
 *
 * Sorgenti dell'etichetta, in ordine di priorità:
 *   1. #rd-page-source  → elemento nascosto con campo CMS (pagine progetto)
 *   2. window.RD_SOURCE → variabile impostata per pagina statica
 *   3. document.title   → fallback (il form invia comunque)
 * ──────────────────────────────────────────────────────────── */
(function () {
  function resolveSource() {
    var el = document.getElementById('rd-page-source');
    if (el && el.textContent.trim()) return el.textContent.trim();
    if (window.RD_SOURCE) return String(window.RD_SOURCE);
    return document.title;
  }

  function writeSource() {
    var label = resolveSource();
    var fields = document.querySelectorAll('[data-rd-source]');
    for (var i = 0; i < fields.length; i++) fields[i].value = label;
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', writeSource);
  } else {
    writeSource();
  }
  // Riscrive subito prima dell'invio (capture) — copre form renderizzati tardi.
  document.addEventListener('submit', writeSource, true);
})();
