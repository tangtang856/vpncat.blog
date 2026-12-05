// VPNCat.blog — Lightweight UI Interactions (Zero Frameworks, Relative-Path Safe)
(function () {
  var rootPrefix = document.body.getAttribute("data-root") || "";

  // Mobile Menu Toggle
  var menuBtn = document.getElementById("mobile-menu-btn");
  var mainNav = document.getElementById("main-nav");
  if (menuBtn && mainNav) {
    menuBtn.addEventListener("click", function () {
      var expanded = menuBtn.getAttribute("aria-expanded") === "true";
      menuBtn.setAttribute("aria-expanded", String(!expanded));
      mainNav.classList.toggle("open");
    });
  }

  // Search Modal
  var searchBtn = document.getElementById("open-search-btn");
  var searchModal = document.getElementById("search-modal");
  var closeSearchBtn = document.getElementById("close-search-btn");
  var searchInput = document.getElementById("site-search-input");
  var searchResults = document.getElementById("site-search-results");

  function renderResults(query) {
    if (!searchResults) return;
    var items = window.VPNCAT_SEARCH_INDEX || [];
    var q = (query || "").trim().toLowerCase();
    var matched = q
      ? items.filter(function (item) {
          return (
            item.title.toLowerCase().indexOf(q) !== -1 ||
            item.desc.toLowerCase().indexOf(q) !== -1
          );
        })
      : items.slice(0, 8);

    if (matched.length === 0) {
      searchResults.innerHTML =
        '<p style="color:#64748b;padding:12px 0;">未找到匹配的页面，请尝试“机场推荐”“性价比”“Windows”“IEPL”等关键词。</p>';
      return;
    }

    searchResults.innerHTML = matched
      .slice(0, 12)
      .map(function (item) {
        var href = rootPrefix + item.url;
        return (
          '<a class="search-result-item" href="' +
          href +
          '">' +
          '<span class="search-result-title">' +
          escapeHtml(item.title) +
          "</span>" +
          '<span class="search-result-desc">' +
          escapeHtml(item.desc) +
          "</span></a>"
        );
      })
      .join("");
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  if (searchBtn && searchModal) {
    searchBtn.addEventListener("click", function () {
      searchModal.classList.add("open");
      renderResults(searchInput ? searchInput.value : "");
      if (searchInput) setTimeout(function () { searchInput.focus(); }, 30);
    });
  }

  if (closeSearchBtn && searchModal) {
    closeSearchBtn.addEventListener("click", function () {
      searchModal.classList.remove("open");
    });
  }

  if (searchModal) {
    searchModal.addEventListener("click", function (e) {
      if (e.target === searchModal) {
        searchModal.classList.remove("open");
      }
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && searchModal.classList.contains("open")) {
        searchModal.classList.remove("open");
      }
    });
  }

  if (searchInput) {
    searchInput.addEventListener("input", function () {
      renderResults(searchInput.value);
    });
  }

  // Contact Modal & Copy Actions
  var contactBtn = document.getElementById("open-contact-btn");
  var contactModal = document.getElementById("contact-modal");
  var closeContactBtn = document.getElementById("close-contact-btn");

  if (contactBtn && contactModal) {
    contactBtn.addEventListener("click", function () {
      contactModal.classList.add("open");
    });
  }
  if (closeContactBtn && contactModal) {
    closeContactBtn.addEventListener("click", function () {
      contactModal.classList.remove("open");
    });
  }
  if (contactModal) {
    contactModal.addEventListener("click", function (e) {
      if (e.target === contactModal) {
        contactModal.classList.remove("open");
      }
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && contactModal.classList.contains("open")) {
        contactModal.classList.remove("open");
      }
    });
  }

  document.addEventListener("click", function (e) {
    var copyBtn = e.target.closest("[data-copy-text]");
    if (!copyBtn) return;
    var text = copyBtn.getAttribute("data-copy-text");
    if (!text) return;
    var orig = copyBtn.textContent;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(function () {
        copyBtn.textContent = "已复制";
        setTimeout(function () { copyBtn.textContent = orig; }, 1600);
      });
    } else {
      var ta = document.createElement("textarea");
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand("copy"); copyBtn.textContent = "已复制"; } catch (err) {}
      document.body.removeChild(ta);
      setTimeout(function () { copyBtn.textContent = orig; }, 1600);
    }
  });
})();
