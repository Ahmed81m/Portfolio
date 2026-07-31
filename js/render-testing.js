(function () {
  "use strict";
  var grid = document.getElementById("testing-grid");
  if (!grid || !window.TESTING_PROJECTS) return;

  function listHtml(items) {
    if (!items || !items.length) return "";
    return '<ul class="check-list check-list--sm">' +
      items.map(function (i) { return '<li class="check-item">' + i + '</li>'; }).join("") +
      '</ul>';
  }

  window.TESTING_PROJECTS.forEach(function (t) {
    var card = document.createElement("div");
    card.className = "card testing-card";

    var media = t.cover
      ? '<div class="testing-card__media"><img src="' + t.cover + '" alt="' + t.title + ' — evidence" loading="lazy"></div>' +
        (t.coverCaption ? '<p class="testing__caption">' + t.coverCaption + '</p>' : "")
      : "";

    var narrative = "";
    if (t.businessProblem) {
      narrative += '<div class="testing-card__block"><h4>Business Problem</h4><p>' + t.businessProblem + '</p></div>';
    }
    if (t.objectives && t.objectives.length) {
      narrative += '<div class="testing-card__block"><h4>Objectives</h4>' + listHtml(t.objectives) + '</div>';
    }
    if (t.challenges && t.challenges.length) {
      narrative += '<div class="testing-card__block"><h4>Challenges</h4>' + listHtml(t.challenges) + '</div>';
    }
    if (t.lessonsLearned) {
      narrative += '<div class="testing-card__block"><h4>Lessons Learned</h4><p>' + t.lessonsLearned + '</p></div>';
    }

    card.innerHTML =
      '<div class="testing-card__head">' +
        '<span class="tag tag--muted">' + t.platform + '</span>' +
        '<h3>' + t.title + '</h3>' +
        '<p>' + t.description + '</p>' +
      '</div>' +
      media +
      (narrative ? '<div class="testing-card__narrative">' + narrative + '</div>' : "");

    grid.appendChild(card);
  });
})();
