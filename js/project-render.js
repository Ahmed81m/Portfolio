(function () {
  "use strict";

  function qs(name) {
    var params = new URLSearchParams(window.location.search);
    return params.get(name);
  }

  function el(tag, cls, html) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (html !== undefined) n.innerHTML = html;
    return n;
  }

  function renderList(container, items) {
    container.innerHTML = "";
    items.forEach(function (item) {
      container.appendChild(el("li", "check-item", item));
    });
  }

  // project.html lives one folder below site root; data paths are
  // stored root-relative, so prepend "../" when injecting them here.
  function fromRoot(path) {
    return "../" + path;
  }

  var id = qs("id");
  var projects = window.PROJECTS || [];
  var project = projects.find(function (p) { return p.id === id; }) || projects[0];

  if (!project) {
    document.getElementById("main").innerHTML =
      '<div class="wrap" style="padding-top:160px;padding-bottom:120px;"><p>Project not found. <a href="../index.html#projects" class="text-primary">Back to projects</a></p></div>';
    return;
  }

  var idx = projects.indexOf(project);
  var prev = projects[(idx - 1 + projects.length) % projects.length];
  var next = projects[(idx + 1) % projects.length];

  document.title = project.title + " — Ahmed Reda";
  var metaDesc = document.querySelector('meta[name="description"]');
  if (metaDesc) metaDesc.setAttribute("content", project.summary);

  document.querySelectorAll("[data-p-title]").forEach(function (n) { n.textContent = project.title; });
  document.querySelectorAll("[data-p-category]").forEach(function (n) { n.textContent = project.category; });
  document.querySelectorAll("[data-p-summary]").forEach(function (n) { n.textContent = project.summary; });
  document.querySelectorAll("[data-p-num]").forEach(function (n) { n.textContent = project.num; });
  document.querySelectorAll("[data-p-overview]").forEach(function (n) { n.textContent = project.overview; });

  var heroMedia = document.querySelector("[data-p-hero-media]");
  if (heroMedia && project.cover) {
    heroMedia.innerHTML = '<img src="' + fromRoot(project.cover) + '" alt="' + project.title + ' — cover" loading="lazy">';
  }

  // ---- Conditional sections: hidden entirely when data is absent ----
  function toggleListSection(selector, listSelector, items) {
    var section = document.querySelector(selector);
    if (!section) return;
    if (items && items.length) {
      renderList(document.querySelector(listSelector), items);
      section.style.display = "";
    } else {
      section.style.display = "none";
    }
  }

  function toggleTextSection(selector, textSelector, text) {
    var section = document.querySelector(selector);
    if (!section) return;
    if (text) {
      document.querySelector(textSelector).textContent = text;
      section.style.display = "";
    } else {
      section.style.display = "none";
    }
  }

  toggleTextSection("[data-p-problem-section]", "[data-p-problem]", project.businessProblem);
  toggleListSection("[data-p-objectives-section]", "[data-p-objectives]", project.objectives);
  toggleListSection("[data-p-features-section]", "[data-p-features]", project.features);
  toggleTextSection("[data-p-architecture-section]", "[data-p-architecture]", project.architecture);
  toggleListSection("[data-p-value-section]", "[data-p-value]", project.businessValue);
  toggleListSection("[data-p-challenges-section]", "[data-p-challenges]", project.challenges);
  toggleTextSection("[data-p-lessons-section]", "[data-p-lessons]", project.lessonsLearned);

  var timelineCard = document.querySelector("[data-p-timeline-card]");
  if (timelineCard) {
    if (project.timeline) {
      document.querySelector("[data-p-timeline]").textContent = project.timeline;
      timelineCard.style.display = "";
    } else {
      timelineCard.style.display = "none";
    }
  }

  var techList = document.querySelector("[data-p-tech]");
  if (techList) {
    techList.innerHTML = "";
    project.technologies.forEach(function (t) {
      var li = el("li", "tag");
      li.textContent = t;
      techList.appendChild(li);
    });
  }

  var gallery = document.querySelector("[data-p-gallery]");
  var gallerySection = document.querySelector("[data-p-gallery-section]");
  if (gallery) {
    if (project.gallery && project.gallery.length) {
      gallery.innerHTML = "";
      project.gallery.forEach(function (src) {
        var fig = el("figure", "gallery__item");
        fig.innerHTML = '<img src="' + fromRoot(src) + '" alt="' + project.title + ' screenshot" loading="lazy">';
        gallery.appendChild(fig);
      });
      if (gallerySection) gallerySection.style.display = "";
    } else if (gallerySection) {
      gallerySection.style.display = "none";
    }
  }

  var prevLink = document.querySelector("[data-p-prev]");
  var nextLink = document.querySelector("[data-p-next]");
  if (prevLink) {
    prevLink.href = "project.html?id=" + prev.id;
    prevLink.querySelector("[data-p-prev-title]").textContent = prev.title;
  }
  if (nextLink) {
    nextLink.href = "project.html?id=" + next.id;
    nextLink.querySelector("[data-p-next-title]").textContent = next.title;
  }

  // Renumber visible step badges sequentially (hidden sections leave no gaps)
  var visibleSteps = Array.prototype.filter.call(
    document.querySelectorAll(".project-content > section"),
    function (s) { return s.style.display !== "none"; }
  );
  visibleSteps.forEach(function (s, i) {
    var badge = s.querySelector(".step");
    if (badge) badge.textContent = String(i + 1).padStart(2, "0");
  });

  document.dispatchEvent(new CustomEvent("project:rendered"));
})();
