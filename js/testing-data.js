/* ============================================================
   TESTING SECTION DATA
   Source of truth: content provided by Ahmed Reda.
   REST API Testing and Performance Testing intentionally carry
   no businessProblem/objectives/challenges/lessonsLearned —
   Ahmed asked for description-only entries for these two.
   ============================================================ */

window.TESTING_PROJECTS = [
  {
    id: "wrny",
    title: "WRNY Mobile Application",
    platform: "Android & iOS",
    description: "End-to-end manual testing covering functional, exploratory, UI/UX, API, regression and smoke testing — 20+ documented bugs with reproduction steps and evidence.",
    cover: "assets/projects/wrny-bug-report-excel.png",
    coverCaption: "Documented bug report with severity/priority classification and reproduction steps.",
    businessProblem: "Users experienced multiple functional and UI issues affecting the overall application experience.",
    objectives: ["Identify critical bugs.", "Validate user journeys.", "Improve release quality."],
    challenges: ["Testing across multiple application modules.", "Reproducing reported issues."],
    lessonsLearned: "Detailed bug reports with screenshots accelerated developer fixes.",
  },
  {
    id: "baza-xp",
    title: "BAZA XP E-Commerce Platform",
    platform: "Web",
    description: "QA coverage across authentication & OTP, catalog, search, cart, checkout, dashboard and localization — customer-facing and admin flows.",
    cover: "assets/projects/bazexp-bug-evidence-folder.png",
    coverCaption: "Screen recordings and screenshots collected as bug evidence across checkout, auth and product flows.",
    businessProblem: "The platform contained functional and UI issues affecting customer purchasing experience.",
    objectives: ["Validate authentication.", "Test checkout flow.", "Verify responsive behavior.", "Identify functional defects."],
    challenges: ["Testing multiple user scenarios.", "Cross-device validation."],
    lessonsLearned: "Recording videos together with bug reports significantly simplified issue reproduction.",
  },
  {
    id: "cykaly",
    title: "Cykaly Platform",
    platform: "Web",
    description: "Functional, UI and user-journey validation with regression testing across event flows and navigation.",
    cover: null,
    businessProblem: "Users experienced usability and workflow issues during event management operations.",
    objectives: ["Validate application workflows.", "Test UI consistency.", "Improve user experience."],
    challenges: ["Complex user journeys."],
    lessonsLearned: "Exploratory testing revealed several usability issues beyond predefined test cases.",
  },
  {
    id: "rest-api-testing",
    title: "REST API Testing",
    platform: "Postman",
    description: "Coverage for authentication, CRUD operations, status codes, JSON validation, error handling and authorization using Postman.",
    cover: null,
  },
  {
    id: "performance-testing",
    title: "Performance Testing",
    platform: "JMeter",
    description: "Load and performance testing scenarios evaluating application stability, response times and scalability under concurrent users.",
    cover: null,
  },
];
