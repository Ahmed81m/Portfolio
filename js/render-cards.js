(function () {
  "use strict";
  var grid = document.getElementById("projects-grid");
  if (!grid || !window.PROJECTS) return;

  var svgArrow = '<svg viewBox="0 0 16 16" fill="none"><path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';

  window.PROJECTS.forEach(function (p) {
    var media = '<img src="' + p.cover + '" alt="' + p.title + ' — cover" loading="lazy">';
    var tagsHtml = '<span class="tag">' + p.category + '</span>';

    var card = document.createElement("a");
    card.href = "projects/project.html?id=" + p.id;
    card.className = "card card--lift pcard";
    card.innerHTML =
      '<div class="pcard__media"><span class="pcard__num">#' + p.num + '</span>' + media + '</div>' +
      '<div class="pcard__body">' +
        '<div class="pcard__tags">' + tagsHtml + '</div>' +
        '<h3>' + p.title + '</h3>' +
        '<p>' + p.summary + '</p>' +
        '<span class="pcard__link">View case study ' + svgArrow + '</span>' +
      '</div>';
    grid.appendChild(card);
  });
})();
