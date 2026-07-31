(function () {
  "use strict";

  // Minimal hand-drawn icon set (24x24, stroke-based) — NOT official brand
  // logos (no access to real logo files); grouped so visually related
  // tools share a consistent glyph.
  var ICONS = {
    flow: '<path d="M4 6h4v4H4z" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/><path d="M16 14h4v4h-4z" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/><path d="M8 8h5a3 3 0 0 1 3 3v3" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/>',
    spark: '<path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3Z" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/>',
    chat: '<path d="M4 5h16v11H9l-4 3.5V16H4Z" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/>',
    sheet: '<rect x="4" y="4" width="16" height="16" rx="2" stroke="currentColor" stroke-width="1.6"/><path d="M4 9h16M4 14h16M9.5 4v16" stroke="currentColor" stroke-width="1.4"/>',
    folder: '<path d="M3.5 6.5h6l1.6 2H20.5v9.5a1.5 1.5 0 0 1-1.5 1.5H5a1.5 1.5 0 0 1-1.5-1.5v-11.5Z" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/>',
    workspace: '<rect x="3.5" y="4" width="8" height="8" rx="1.5" stroke="currentColor" stroke-width="1.6"/><rect x="12.5" y="4" width="8" height="8" rx="1.5" stroke="currentColor" stroke-width="1.6"/><rect x="3.5" y="12" width="8" height="8" rx="1.5" stroke="currentColor" stroke-width="1.6"/><rect x="12.5" y="12" width="8" height="8" rx="1.5" stroke="currentColor" stroke-width="1.6"/>',
    script: '<path d="M8 4 3.5 12 8 20M16 4l4.5 8-4.5 8" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>',
    layers: '<path d="M12 3.5 4 8l8 4.5 8-4.5-8-4.5Z" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/><path d="M4 12.5l8 4.5 8-4.5M4 16.5l8 4.5 8-4.5" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/>',
    terminal: '<rect x="3.5" y="4.5" width="17" height="15" rx="2" stroke="currentColor" stroke-width="1.6"/><path d="M7 9l3 3-3 3M12.5 15h4.5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>',
    branch: '<circle cx="6" cy="5.5" r="2" stroke="currentColor" stroke-width="1.6"/><circle cx="6" cy="18.5" r="2" stroke="currentColor" stroke-width="1.6"/><circle cx="17" cy="9.5" r="2" stroke="currentColor" stroke-width="1.6"/><path d="M6 7.5v9M6 10c0 3 3 3.5 9 3.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>',
    globe: '<circle cx="12" cy="12" r="8.5" stroke="currentColor" stroke-width="1.6"/><path d="M3.5 12h17M12 3.5c2.6 2.4 4 5.3 4 8.5s-1.4 6.1-4 8.5c-2.6-2.4-4-5.3-4-8.5s1.4-6.1 4-8.5Z" stroke="currentColor" stroke-width="1.4"/>',
    brush: '<path d="M17 3.5c1.6 0 3 1.4 3 3 0 2.5-4 5-6.5 6.5L10 9.5C11.5 7 14 3.5 17 3.5Z" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/><path d="M10 9.5 6 15c-1 1.3-1 3 0 4s2.7 1 4-.2l4.5-4.3" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/>',
    bolt: '<path d="M13 3 5 13.5h5.5L11 21l8-10.5h-5.5L13 3Z" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/>',
  };

  // Exactly the tools Ahmed listed — no additions.
  window.TECH_STACK = [
    {
      group: "Automation & Integration",
      items: [
        { name: "n8n", icon: "flow" },
        { name: "Apps Script", icon: "script" },
        { name: "REST API", icon: "terminal" },
        { name: "JSON", icon: "script" },
      ],
    },
    {
      group: "AI & LLMs",
      items: [
        { name: "OpenAI", icon: "spark" },
        { name: "Claude", icon: "spark" },
        { name: "Gemini", icon: "spark" },
        { name: "OpenRouter", icon: "spark" },
      ],
    },
    {
      group: "Messaging & Publishing",
      items: [
        { name: "Telegram", icon: "chat" },
        { name: "WhatsApp", icon: "chat" },
        { name: "Buffer", icon: "layers" },
      ],
    },
    {
      group: "Google Workspace",
      items: [
        { name: "Google Workspace", icon: "workspace" },
        { name: "Google Sheets", icon: "sheet" },
        { name: "Google Drive", icon: "folder" },
      ],
    },
    {
      group: "Dev & QA Tooling",
      items: [
        { name: "Postman", icon: "terminal" },
        { name: "Git", icon: "branch" },
        { name: "HTML", icon: "globe" },
        { name: "CSS", icon: "brush" },
        { name: "JavaScript", icon: "bolt" },
      ],
    },
  ];

  function renderStack() {
    var root = document.getElementById("stack-groups");
    if (!root || !window.TECH_STACK) return;
    window.TECH_STACK.forEach(function (group) {
      var wrap = document.createElement("div");
      wrap.className = "stack__group";
      var chips = group.items.map(function (item) {
        var path = ICONS[item.icon] || ICONS.flow;
        return '<div class="stack__chip"><svg viewBox="0 0 24 24" fill="none">' + path + '</svg><span>' + item.name + '</span></div>';
      }).join("");
      wrap.innerHTML =
        '<div class="stack__group-title">' + group.group + '</div>' +
        '<div class="stack__row">' + chips + '</div>';
      root.appendChild(wrap);
    });
  }

  document.addEventListener("DOMContentLoaded", renderStack);
})();
