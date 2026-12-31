/* =========================================================
   OWNER ACCESS — subtle footer lock + shortcut (Ctrl+Shift+O)
   ========================================================= */
(function () {
  document.addEventListener("DOMContentLoaded", () => {
    const footer = document.querySelector(".footer");
    if (!footer) return;

    const btn = document.createElement("button");
    btn.className = "owner-lock";
    const refresh = () => {
      btn.textContent = window.isOwner() ? "🔓 OWNER · LOCK" : "🔒 OWNER";
    };
    refresh();

    btn.addEventListener("click", () => {
      if (window.isOwner()) {
        if (confirm("Lock editing on this browser?")) {
          window.lockOwner();
          location.reload();
        }
      } else if (window.unlockOwner()) {
        location.reload();
      }
    });
    footer.appendChild(btn);

    document.addEventListener("keydown", (e) => {
      if (e.ctrlKey && e.shiftKey && e.key.toLowerCase() === "o") {
        e.preventDefault();
        if (window.isOwner()) {
          window.lockOwner();
          location.reload();
        } else if (window.unlockOwner()) {
          location.reload();
        }
      }
    });
  });
})();
