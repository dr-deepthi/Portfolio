import { PROFILE } from "../data/profile.js";

/**
 * Small DOM helper to create elements cleanly without raw HTML injection.
 */
function el(tag, attrs = {}, children = []) {
  const node = document.createElement(tag);
  for (const [key, val] of Object.entries(attrs)) {
    if (val === null || val === undefined || val === false) continue;
    if (key === "className") {
      node.className = val;
    } else if (key === "dataset") {
      Object.assign(node.dataset, val);
    } else if (key.startsWith("on") && typeof val === "function") {
      node.addEventListener(key.slice(2).toLowerCase(), val);
    } else if (val === true) {
      node.setAttribute(key, "");
    } else {
      node.setAttribute(key, String(val));
    }
  }
  for (const child of Array.isArray(children) ? children : [children]) {
    if (child === null || child === undefined) continue;
    node.append(typeof child === "string" ? document.createTextNode(child) : child);
  }
  return node;
}

function announce(message) {
  const live = document.getElementById("live-announcer");
  if (live) {
    live.textContent = "";
    requestAnimationFrame(() => {
      live.textContent = message;
    });
  }
}

/* --------------------------------------------------------------------------
   Renderers
   -------------------------------------------------------------------------- */

function renderHero() {
  const root = document.getElementById("hero-root");
  if (!root) return;
  const { hero } = PROFILE;

  const content = el("div", { className: "hero-content" }, [
    el("p", { className: "hero-eyebrow" }, hero.eyebrow),
    el("h1", { className: "hero-name", id: "hero-name" }, hero.name),
    el("p", { className: "hero-institution" }, hero.institution),
    el("p", { className: "hero-headline" }, hero.headline),
    el("p", { className: "hero-summary" }, hero.summary),
    el("div", { className: "hero-actions" }, [
      el("a", { className: "btn btn-primary", href: hero.primaryCta.href }, hero.primaryCta.label),
      el("a", { className: "btn btn-secondary", href: hero.secondaryCta.href }, hero.secondaryCta.label),
    ]),
    el(
      "div",
      { className: "hero-highlights" },
      hero.highlights.map((item) =>
        el("div", { className: "highlight-item" }, [
          el("span", { className: "highlight-label" }, item.label),
          el("span", { className: "highlight-value" }, item.value),
        ])
      )
    ),
  ]);

  const portrait = el("div", { className: "hero-portrait-wrap" }, [
    el("figure", { className: "portrait-card" }, [
      el("div", { className: "portrait-frame" }, [
        el("img", {
          src: hero.portrait.src,
          alt: hero.portrait.alt,
          width: "480",
          height: "600",
          loading: "eager",
        }),
      ]),
      el("figcaption", { className: "portrait-caption" }, [
        el("span", {}, hero.portrait.caption),
        el("span", { className: "portrait-status" }, [
          el("span", { className: "portrait-dot", "aria-hidden": "true" }),
          "HoD · IT",
        ]),
      ]),
    ]),
  ]);

  root.replaceChildren(content, portrait);
}

function renderProjects(activeCategory = "All") {
  const filterBar = document.getElementById("project-filters");
  const root = document.getElementById("projects-root");
  if (!filterBar || !root) return;

  const categories = ["All", ...new Set(PROFILE.projects.map((p) => p.category))];

  filterBar.replaceChildren(
    ...categories.map((cat) =>
      el(
        "button",
        {
          type: "button",
          className: "filter-btn",
          "aria-pressed": cat === activeCategory ? "true" : "false",
          onClick: () => {
            renderProjects(cat);
            announce(`Showing ${cat === "All" ? "all" : cat} projects.`);
          },
        },
        cat
      )
    )
  );

  const visible =
    activeCategory === "All"
      ? PROFILE.projects
      : PROFILE.projects.filter((p) => p.category === activeCategory);

  root.replaceChildren(
    ...visible.map((project) =>
      el("article", { className: "project-card" }, [
        el("div", { className: "project-meta" }, [
          el("span", { className: "project-category" }, project.category),
          el("span", { className: "project-year" }, project.year),
        ]),
        el("h3", { className: "project-title" }, project.title),
        el("p", { className: "project-venue" }, project.venue),
        project.award ? el("span", { className: "award-badge" }, `★ ${project.award}`) : null,
        el("div", { className: "project-narrative" }, [
          el("p", { className: "narrative-row" }, [
            el("span", { className: "narrative-label" }, "Problem: "),
            project.problem,
          ]),
          el("p", { className: "narrative-row" }, [
            el("span", { className: "narrative-label" }, "Approach: "),
            project.approach,
          ]),
          el("p", { className: "narrative-row" }, [
            el("span", { className: "narrative-label" }, "Contribution: "),
            project.contribution,
          ]),
          el("p", { className: "narrative-row" }, [
            el("span", { className: "narrative-label" }, "Outcome: "),
            project.outcome,
          ]),
        ]),
        el("div", { className: "project-footer" }, [
          el(
            "ul",
            { className: "tag-list", "aria-label": "Technologies and topics" },
            project.stack.map((tag) => el("li", { className: "tag" }, tag))
          ),
          project.link
            ? el(
                "a",
                {
                  className: "project-link",
                  href: project.link,
                  target: "_blank",
                  rel: "noopener noreferrer",
                },
                `${project.linkLabel} ↗`
              )
            : null,
        ]),
      ])
    )
  );
}

function renderPublications(activeType = "All") {
  const filterBar = document.getElementById("publication-filters");
  const listRoot = document.getElementById("publications-root");
  const awardsRoot = document.getElementById("awards-root");
  if (!filterBar || !listRoot || !awardsRoot) return;

  const types = ["All", "Journals", "Conferences", "Research Forums"];

  filterBar.replaceChildren(
    ...types.map((type) => {
      const count =
        type === "All"
          ? PROFILE.publications.length
          : PROFILE.publications.filter((p) => p.type === type).length;
      return el(
        "button",
        {
          type: "button",
          className: "filter-btn",
          "aria-pressed": type === activeType ? "true" : "false",
          onClick: () => {
            renderPublications(type);
            announce(`Showing ${count} ${type.toLowerCase()} publications.`);
          },
        },
        `${type} (${count})`
      );
    })
  );

  const visible =
    activeType === "All"
      ? PROFILE.publications
      : PROFILE.publications.filter((p) => p.type === activeType);

  listRoot.replaceChildren(
    ...visible.map((pub) =>
      el(
        "article",
        { className: `pub-card${pub.award ? " pub-card--award" : ""}` },
        [
          el("div", { className: "pub-top" }, [
            el("span", { className: "pub-type" }, pub.type),
            el("span", { className: "pub-venue-badge" }, `${pub.badge} · ${pub.year}`),
            pub.award ? el("span", { className: "award-badge" }, `★ ${pub.award}`) : null,
          ]),
          el("p", { className: "pub-citation" }, pub.citation),
          pub.doi
            ? el(
                "a",
                {
                  className: "pub-link",
                  href: pub.doi,
                  target: "_blank",
                  rel: "noopener noreferrer",
                },
                pub.doi
              )
            : null,
        ]
      )
    )
  );

  awardsRoot.replaceChildren(
    el("h3", { className: "awards-panel-title" }, "Honors & Recognitions"),
    ...PROFILE.awards.map((award) =>
      el("div", { className: "award-item" }, [
        el("span", { className: "award-year" }, award.year),
        el("h4", { className: "award-name" }, award.title),
        el("p", { className: "award-desc" }, award.detail),
      ])
    )
  );
}

function renderAbout() {
  const root = document.getElementById("about-root");
  if (!root) return;
  const { about, capabilities } = PROFILE;

  const left = el("div", { className: "about-body" }, [
    el("p", { className: "section-eyebrow" }, "About & Focus"),
    el("h2", { className: "section-title", id: "about-heading" }, about.heading),
    el("p", { className: "about-lead" }, about.lead),
    ...about.paragraphs.map((text) => el("p", {}, text)),
    el("div", { className: "exploring-box" }, [
      el("h3", { className: "exploring-title" }, "Current Research Areas"),
      el(
        "ul",
        { className: "tag-list" },
        about.currentlyExploring.map((topic) => el("li", { className: "tag" }, topic))
      ),
    ]),
  ]);

  const right = el(
    "div",
    { className: "capabilities-grid" },
    capabilities.map((cap) =>
      el("div", { className: "capability-card" }, [
        el("h3", { className: "capability-title" }, cap.group),
        el(
          "ul",
          { className: "tag-list" },
          cap.items.map((item) => el("li", { className: "tag" }, item))
        ),
      ])
    )
  );

  root.replaceChildren(el("div", { className: "about-grid" }, [left, right]));
}

function renderExperience() {
  const root = document.getElementById("experience-root");
  if (!root) return;

  const header = el("div", {}, [
    el("p", { className: "section-eyebrow" }, "Academic Career"),
    el("h2", { className: "section-title", id: "experience-heading" }, "Experience, Education & Governance"),
  ]);

  const careerCol = el("div", {}, [
    el("h3", { className: "subsection-title" }, "Academic Appointments"),
    el(
      "div",
      { className: "timeline" },
      PROFILE.experience.map((exp) =>
        el("article", { className: "timeline-item" }, [
          el("span", { className: "timeline-period" }, exp.period),
          el("h4", { className: "timeline-role" }, exp.role),
          el("p", { className: "timeline-org" }, exp.organization),
          el("p", { className: "timeline-desc" }, exp.details),
        ])
      )
    ),
  ]);

  const eduCol = el("div", {}, [
    el("h3", { className: "subsection-title" }, "Education"),
    el(
      "div",
      { className: "edu-stack" },
      PROFILE.education.map((edu) =>
        el("article", { className: "edu-card" }, [
          el("span", { className: "timeline-period" }, edu.period),
          el("h4", { className: "timeline-role" }, edu.degree),
          el("p", { className: "timeline-org" }, edu.institution),
          el("p", { className: "timeline-desc" }, edu.detail),
        ])
      )
    ),
  ]);

  const governance = el("div", { className: "governance-block" }, [
    el("div", {}, [
      el("h3", { className: "subsection-title" }, "Academic Governance & Peer Review"),
      el(
        "ul",
        { className: "plain-list" },
        PROFILE.governanceAndTraining.governance.map((item) => el("li", {}, item))
      ),
    ]),
    el("div", {}, [
      el("h3", { className: "subsection-title" }, "FDPs Organized & Technical Training"),
      el(
        "ul",
        { className: "plain-list" },
        [
          ...PROFILE.governanceAndTraining.fdpsOrganized,
          ...PROFILE.governanceAndTraining.trainingAttended,
        ].map((item) => el("li", {}, item))
      ),
    ]),
  ]);

  root.replaceChildren(
    header,
    el("div", { className: "timeline-grid" }, [careerCol, eduCol]),
    governance
  );
}

function renderService() {
  const root = document.getElementById("service-root");
  if (!root) return;
  const { ieeeService } = PROFILE;

  const header = el("div", { className: "section-header" }, [
    el("div", {}, [
      el("p", { className: "section-eyebrow" }, "Professional Leadership"),
      el("h2", { className: "section-title", id: "service-heading" }, "IEEE Volunteering & Student Mentorship"),
    ]),
    el(
      "div",
      { className: "membership-pills" },
      ieeeService.memberships.map((m) => el("span", { className: "membership-pill" }, m))
    ),
  ]);

  const buildCard = (title, items) =>
    el("div", { className: "service-card" }, [
      el("h3", { className: "subsection-title" }, title),
      el(
        "ul",
        { className: "service-list" },
        items.map((item) =>
          el("li", { className: "service-row" }, [
            el("div", {}, [
              el("span", { className: "service-role" }, item.role),
              el("span", { className: "service-org" }, item.org),
            ]),
            el("span", { className: "service-period" }, item.period),
          ])
        )
      ),
    ]);

  root.replaceChildren(
    header,
    el("div", { className: "service-grid" }, [
      buildCard("Section & Chapter Leadership", ieeeService.sectionLeadership),
      buildCard("Student Branch & Mentoring", ieeeService.studentBranch),
    ])
  );
}

function renderContact() {
  const root = document.getElementById("contact-root");
  if (!root) return;
  const { contact } = PROFILE;

  const left = el("div", {}, [
    el("p", { className: "section-eyebrow" }, "Contact"),
    el("h2", { className: "section-title", id: "contact-heading" }, contact.heading),
    el("p", { className: "contact-desc" }, contact.description),
    el("p", { className: "contact-office" }, contact.office),
  ]);

  const emailRows = contact.emails.map((item) => {
    const btn = el(
      "button",
      {
        type: "button",
        className: "copy-btn",
        onClick: async () => {
          try {
            await navigator.clipboard.writeText(item.address);
            btn.textContent = "Copied";
            announce(`Copied ${item.address} to clipboard.`);
            setTimeout(() => {
              btn.textContent = "Copy";
            }, 2000);
          } catch {
            announce(`Email address is ${item.address}`);
          }
        },
      },
      "Copy"
    );

    return el("div", { className: "contact-row" }, [
      el("div", {}, [
        el("span", { className: "contact-row-label" }, item.label),
        el("a", { className: "contact-row-link", href: `mailto:${item.address}` }, item.address),
      ]),
      btn,
    ]);
  });

  const linkRows = contact.links.map((item) =>
    el("div", { className: "contact-row" }, [
      el("div", {}, [
        el("span", { className: "contact-row-label" }, item.label),
        el(
          "a",
          {
            className: "contact-row-link",
            href: item.url,
            target: "_blank",
            rel: "noopener noreferrer",
          },
          `${item.handle} ↗`
        ),
      ]),
    ])
  );

  const right = el("div", { className: "contact-methods" }, [...emailRows, ...linkRows]);

  root.replaceChildren(el("div", { className: "contact-card" }, [left, right]));
}

/* --------------------------------------------------------------------------
   Navigation, Scroll Spy & Reveal
   -------------------------------------------------------------------------- */

function initNavigation() {
  const toggle = document.querySelector(".nav-toggle");
  const nav = document.getElementById("primary-nav");
  if (!toggle || !nav) return;

  const setOpen = (open) => {
    nav.classList.toggle("is-open", open);
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
  };

  toggle.addEventListener("click", () => {
    const isOpen = nav.classList.contains("is-open");
    setOpen(!isOpen);
  });

  nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => setOpen(false));
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && nav.classList.contains("is-open")) {
      setOpen(false);
      toggle.focus();
    }
  });

  // Scroll spy for active nav link
  const navLinks = Array.from(nav.querySelectorAll(".nav-link"));
  const sections = navLinks
    .map((link) => document.querySelector(link.getAttribute("href")))
    .filter(Boolean);

  if ("IntersectionObserver" in window && sections.length) {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const id = `#${entry.target.id}`;
            navLinks.forEach((link) => {
              link.classList.toggle("is-active", link.getAttribute("href") === id);
            });
          }
        }
      },
      { rootMargin: "-35% 0px -55% 0px" }
    );
    sections.forEach((sec) => observer.observe(sec));
  }
}

function initReveals() {
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const targets = document.querySelectorAll("main > section:not(.hero)");

  if (reducedMotion || !("IntersectionObserver" in window)) {
    targets.forEach((sec) => sec.classList.add("is-visible"));
    return;
  }

  targets.forEach((sec) => sec.classList.add("reveal"));
  const observer = new IntersectionObserver(
    (entries, obs) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          obs.unobserve(entry.target);
        }
      }
    },
    { threshold: 0.08 }
  );
  targets.forEach((sec) => observer.observe(sec));
}

function initFooter() {
  const yearEl = document.getElementById("current-year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  const printBtn = document.getElementById("print-cv-btn");
  if (printBtn) {
    printBtn.addEventListener("click", () => window.print());
  }
}

/* --------------------------------------------------------------------------
   Boot
   -------------------------------------------------------------------------- */
renderHero();
renderProjects("All");
renderPublications("All");
renderAbout();
renderExperience();
renderService();
renderContact();
initNavigation();
initReveals();
initFooter();
