/* MP-OWNER-MARKER:6e78a41e3bb9b320 :: Owner: Manav Tyagi (Manav Portfolio) · Domain: manavportfolio.in · Contact: contact@manavportfolio.in · Personal property, education and inspiration viewing only; reuse requires prior written permission. Do not remove this marker. */
/*!
 * Manav Tyagi — Digital Portfolio PDF renderer
 * Pure HTML-string rendering shared by the web viewer and the Chrome PDF build.
 * Renders all 8 A4 pages matching Manav_Tyagi_Portfolio.pdf.
 * Every value is HTML-escaped and every URL is scheme-validated.
 *
 * Owner: Manav Tyagi · https://manavportfolio.in
 * License: ManavPortfolio Proprietary License (see LICENSE)
 */
(function (root) {
  "use strict";

  function escapeHtml(value) {
    return String(value == null ? "" : value).replace(/[&<>"']/g, function (ch) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch];
    });
  }

  function safeHref(url) {
    var s = String(url == null ? "" : url).trim();
    if (
      /^(https?:\/\/|mailto:|tel:|\/(?!\/))/i.test(s) ||
      (/^\.\//.test(s) && s.indexOf("..") === -1)
    ) {
      return escapeHtml(s);
    }
    return "#";
  }

  function linkAttrs(href) {
    return /^https?:\/\//i.test(String(href || ""))
      ? ' target="_blank" rel="noopener noreferrer"'
      : "";
  }

  function renderAnchor(label, href, className) {
    var cls = className ? ' class="' + escapeHtml(className) + '"' : "";
    return (
      '<a' + cls + ' href="' + safeHref(href) + '"' + linkAttrs(href) + ">" +
      escapeHtml(label) +
      "</a>"
    );
  }

  function pad2(n) {
    return n < 10 ? "0" + n : String(n);
  }

  function renderRunningHeader(meta, sectionTag) {
    return (
      '<div class="sheet-top">' +
        '<span class="sheet-brand">' +
          '<span class="sheet-dot" aria-hidden="true"></span>' +
          '<strong>' + escapeHtml(meta.shortName) + '</strong>' +
          '<span class="sheet-brand-role"> ' + escapeHtml(meta.headerRole) + '</span>' +
        '</span>' +
        '<span class="sheet-tag">' + escapeHtml(sectionTag) + '</span>' +
      '</div>'
    );
  }

  function renderRunningFooter(meta, pageNum, totalPages) {
    return (
      '<div class="sheet-foot">' +
        '<span>' + escapeHtml(meta.footerLeft) + '</span>' +
        '<span>' + pad2(pageNum) + ' / ' + pad2(totalPages) + '</span>' +
      '</div>'
    );
  }

  function renderEyebrow(num, label) {
    return (
      '<p class="eyebrow">' +
        '<span class="eyebrow-num">' + escapeHtml(num) + '</span>' +
        '<span class="eyebrow-rule" aria-hidden="true"></span>' +
        '<span class="eyebrow-label">' + escapeHtml(label) + '</span>' +
      '</p>'
    );
  }

  function renderSegments(segments) {
    return (segments || [])
      .map(function (seg) {
        var text = escapeHtml(seg.text);
        return seg.strong ? "<strong>" + text + "</strong>" : text;
      })
      .join("");
  }

  function renderCover(data) {
    var m = data.meta;
    var kpis = (data.kpis || [])
      .map(function (kpi) {
        var val = kpi.accentFirst
          ? '<span class="kpi-accent">' + escapeHtml(kpi.valueAccent) + "</span>" + escapeHtml(kpi.valueLead)
          : escapeHtml(kpi.valueLead) + '<span class="kpi-accent">' + escapeHtml(kpi.valueAccent) + "</span>";
        return (
          '<div class="kpi-card">' +
            '<div class="kpi-value">' + val + "</div>" +
            '<div class="kpi-label">' + escapeHtml(kpi.label) + "</div>" +
            '<div class="kpi-note">' + escapeHtml(kpi.note) + "</div>" +
          "</div>"
        );
      })
      .join("");

    var links = (data.coverLinks || [])
      .map(function (item) {
        return '<li>' + renderAnchor(item.label, item.href, "cover-link") + "</li>";
      })
      .join("");

    return (
      '<article class="sheet sheet-cover" id="page-1" data-page="1" aria-label="Page 1 of ' + m.pages + ': Cover">' +
        '<div class="sheet-top sheet-top--cover">' +
          '<span class="sheet-brand">' +
            '<span class="sheet-dot" aria-hidden="true"></span>' +
            '<strong>' + escapeHtml(m.brand) + '</strong>' +
          '</span>' +
          '<span class="sheet-tag">' + escapeHtml(m.coverEdition) + ' · 01 / ' + pad2(m.pages) + '</span>' +
        '</div>' +

        '<div class="cover-hero">' +
          '<div class="cover-copy">' +
            '<p class="cover-discipline">' + escapeHtml(m.discipline) + '</p>' +
            '<h1 class="cover-name" id="cover-title" tabindex="-1">' +
              '<span class="cover-first">' + escapeHtml(m.firstName) + '</span>' +
              '<span class="cover-last">' + escapeHtml(m.lastName) + '</span>' +
            '</h1>' +
            '<p class="cover-role">' + escapeHtml(m.role) + '</p>' +
            '<p class="cover-tagline">' + escapeHtml(m.tagline) + '</p>' +
          '</div>' +

          '<figure class="cover-portrait-card">' +
            '<img class="cover-portrait-img" src="' + safeHref(m.portrait) + '" alt="' + escapeHtml(m.portraitAlt) + '" width="1200" height="966" loading="eager" decoding="sync" fetchpriority="high">' +
            '<figcaption class="cover-portrait-pill">' + escapeHtml(m.portraitCaption) + '</figcaption>' +
          '</figure>' +
        '</div>' +

        '<div class="cover-bottom">' +
          '<div class="kpi-grid">' + kpis + '</div>' +
          '<div class="cover-contact-bar">' +
            '<div class="cover-contact-left">' +
              '<p class="cover-contact-primary">' +
                renderAnchor(m.email, "mailto:" + m.email, "cover-primary-link") +
                '<span class="cover-sep" aria-hidden="true"> · </span>' +
                renderAnchor(m.phone, m.phoneHref, "cover-primary-link") +
              '</p>' +
              '<p class="cover-contact-locations">' + escapeHtml(m.locations) + '</p>' +
            '</div>' +
            '<ul class="cover-links">' + links + '</ul>' +
          '</div>' +
        '</div>' +
      '</article>'
    );
  }

  function renderProfile(data) {
    var m = data.meta;
    var p = data.profile;

    var highlights = p.highlights
      .map(function (item) {
        return (
          '<div class="accent-card">' +
            '<h3 class="accent-card-title">' + escapeHtml(item.title) + '</h3>' +
            '<p class="accent-card-text">' + escapeHtml(item.text) + '</p>' +
          '</div>'
        );
      })
      .join("");

    var pillars = p.pillars
      .map(function (item) {
        return (
          '<div class="pillar-card">' +
            '<p class="pillar-num">' + escapeHtml(item.num) + '</p>' +
            '<h3 class="pillar-title">' + escapeHtml(item.title) + '</h3>' +
            '<p class="pillar-text">' + escapeHtml(item.text) + '</p>' +
          '</div>'
        );
      })
      .join("");

    return (
      '<article class="sheet sheet-content" id="page-2" data-page="2" aria-label="Page 2 of ' + m.pages + ': Profile and Method">' +
        renderRunningHeader(m, p.sectionTag) +
        '<div class="sheet-body">' +
          renderEyebrow(p.eyebrowNum, p.eyebrowLabel) +
          '<h2 class="page-title page-title--lg">' +
            p.titleLines.map(escapeHtml).join("<br>") +
          '</h2>' +
          '<p class="page-lead">' + escapeHtml(p.subtitle) + '</p>' +
          '<p class="profile-bio">' + escapeHtml(p.bio) + '</p>' +
          '<div class="highlight-grid">' + highlights + '</div>' +
          '<p class="sub-label">' + escapeHtml(p.methodologyLabel) + '</p>' +
          '<div class="pillar-grid">' + pillars + '</div>' +
          '<div class="callout-bar">' +
            '<strong>' + escapeHtml(p.scopeLabel) + '</strong> ' +
            escapeHtml(p.scopeText) +
          '</div>' +
        '</div>' +
        renderRunningFooter(m, 2, m.pages) +
      '</article>'
    );
  }

  function renderExperience(data) {
    var m = data.meta;
    var exp = data.experience;

    var blocks = exp.roles
      .map(function (item) {
        var bullets = item.bullets
          .map(function (b) {
            return "<li>" + renderSegments(b.segments) + "</li>";
          })
          .join("");
        var promo = item.promotedPath
          ? '<p class="exp-promo"><span class="promo-pill">PROMOTED PATH</span><span>' +
            escapeHtml(item.promotedPath) +
            "</span></p>"
          : "";

        return (
          '<section class="exp-block">' +
            '<div class="exp-head">' +
              '<h3 class="exp-company">' +
                '<span class="exp-dot" aria-hidden="true"></span>' +
                '<span>' + escapeHtml(item.company) + '</span>' +
              '</h3>' +
              '<span class="exp-dates">' + escapeHtml(item.dates) + '</span>' +
            '</div>' +
            '<p class="exp-meta">' + escapeHtml(item.meta) + '</p>' +
            '<div class="exp-body">' +
              '<p class="exp-role-title">' + escapeHtml(item.title) + '</p>' +
              promo +
              '<ul class="exp-bullets">' + bullets + '</ul>' +
            '</div>' +
          '</section>'
        );
      })
      .join("");

    return (
      '<article class="sheet sheet-content" id="page-3" data-page="3" aria-label="Page 3 of ' + m.pages + ': Professional Experience">' +
        renderRunningHeader(m, exp.sectionTag) +
        '<div class="sheet-body">' +
          renderEyebrow(exp.eyebrowNum, exp.eyebrowLabel) +
          '<h2 class="page-title">' + escapeHtml(exp.title) + '</h2>' +
          '<p class="page-lead">' + escapeHtml(exp.subtitle) + '</p>' +
          '<div class="exp-list">' + blocks + '</div>' +
        '</div>' +
        renderRunningFooter(m, 3, m.pages) +
      '</article>'
    );
  }

  function renderCapabilities(data) {
    var m = data.meta;
    var cap = data.capabilities;

    var cards = cap.groups
      .map(function (group) {
        var chips = group.items
          .map(function (label) {
            return '<li class="skill-chip">' + escapeHtml(label) + '</li>';
          })
          .join("");
        return (
          '<section class="cap-card">' +
            '<h3 class="cap-title"><span class="cap-dot" aria-hidden="true"></span><span>' + escapeHtml(group.title) + '</span></h3>' +
            '<ul class="chip-list">' + chips + '</ul>' +
          '</section>'
        );
      })
      .join("");

    return (
      '<article class="sheet sheet-content" id="page-4" data-page="4" aria-label="Page 4 of ' + m.pages + ': Core Competencies and Stack">' +
        renderRunningHeader(m, cap.sectionTag) +
        '<div class="sheet-body">' +
          renderEyebrow(cap.eyebrowNum, cap.eyebrowLabel) +
          '<h2 class="page-title">' + escapeHtml(cap.title) + '</h2>' +
          '<p class="page-lead">' + escapeHtml(cap.subtitle) + '</p>' +
          '<div class="cap-grid">' + cards + '</div>' +
          '<div class="tools-card">' +
            '<p class="tools-label">' + escapeHtml(cap.primaryToolsLabel) + '</p>' +
            '<p class="tools-list">' + escapeHtml(cap.primaryTools) + '</p>' +
          '</div>' +
          '<div class="callout-bar callout-bar--compact">' +
            '<strong>' + escapeHtml(cap.fluencyLabel) + '</strong> ' +
            escapeHtml(cap.fluencyText) +
          '</div>' +
        '</div>' +
        renderRunningFooter(m, 4, m.pages) +
      '</article>'
    );
  }

  function renderSelectedWork(data) {
    var m = data.meta;
    var sw = data.selectedWork;

    var cards = sw.cases
      .map(function (cs) {
        var links = cs.links
          .map(function (lnk) {
            return renderAnchor(
              lnk.label,
              lnk.href,
              lnk.accent ? "case-link case-link--accent" : "case-link"
            );
          })
          .join("");
        return (
          '<section class="case-card">' +
            '<div class="case-media">' +
              '<img src="' + safeHref(cs.image) + '" alt="' + escapeHtml(cs.imageAlt) + '" width="1400" height="875" loading="eager" decoding="sync">' +
            '</div>' +
            '<div class="case-content">' +
              '<div class="case-meta">' +
                '<span class="case-cat">' + escapeHtml(cs.category) + '</span>' +
                '<span class="case-badge">' + escapeHtml(cs.badge) + '</span>' +
              '</div>' +
              '<h3 class="case-title">' + escapeHtml(cs.title) + '</h3>' +
              '<p class="case-role">' + escapeHtml(cs.role) + '</p>' +
              '<p class="case-summary">' + escapeHtml(cs.summary) + '</p>' +
              '<div class="case-links">' + links + '</div>' +
            '</div>' +
          '</section>'
        );
      })
      .join("");

    return (
      '<article class="sheet sheet-content" id="page-5" data-page="5" aria-label="Page 5 of ' + m.pages + ': Selected Work and Case Studies">' +
        renderRunningHeader(m, sw.sectionTag) +
        '<div class="sheet-body">' +
          renderEyebrow(sw.eyebrowNum, sw.eyebrowLabel) +
          '<h2 class="page-title">' + escapeHtml(sw.title) + '</h2>' +
          '<p class="page-lead">' + escapeHtml(sw.subtitle) + '</p>' +
          '<div class="case-grid">' + cards + '</div>' +
        '</div>' +
        renderRunningFooter(m, 5, m.pages) +
      '</article>'
    );
  }

  function renderArchive(data) {
    var m = data.meta;
    var arch = data.archive;

    var cards = arch.items
      .map(function (item) {
        return (
          '<li>' +
            '<a class="archive-card" href="' + safeHref(item.href) + '"' + linkAttrs(item.href) + '>' +
              '<span class="archive-num">' + escapeHtml(item.num) + '</span>' +
              '<span class="archive-info">' +
                '<strong class="archive-title">' + escapeHtml(item.title) + '</strong>' +
                '<span class="archive-desc">' + escapeHtml(item.desc) + '</span>' +
              '</span>' +
              '<span class="archive-right">' +
                '<span class="archive-badge">' + escapeHtml(item.badge) + '</span>' +
                '<span class="archive-arrow" aria-hidden="true">→</span>' +
              '</span>' +
            '</a>' +
          '</li>'
        );
      })
      .join("");

    return (
      '<article class="sheet sheet-content" id="page-6" data-page="6" aria-label="Page 6 of ' + m.pages + ': 18 Case Studies in the Archive">' +
        renderRunningHeader(m, arch.sectionTag) +
        '<div class="sheet-body">' +
          renderEyebrow(arch.eyebrowNum, arch.eyebrowLabel) +
          '<h2 class="page-title">' + escapeHtml(arch.title) + '</h2>' +
          '<p class="page-lead">' +
            escapeHtml(arch.subtitleLead) +
            renderAnchor(arch.subtitleLink.label, arch.subtitleLink.href, "inline-accent-link") +
            escapeHtml(arch.subtitleTrail) +
          '</p>' +
          '<ol class="archive-grid">' + cards + '</ol>' +
          '<div class="callout-bar callout-bar--compact">' +
            '<strong>' + escapeHtml(arch.noteLabel) + '</strong> ' +
            escapeHtml(arch.noteText) +
          '</div>' +
        '</div>' +
        renderRunningFooter(m, 6, m.pages) +
      '</article>'
    );
  }

  function renderCredentials(data) {
    var m = data.meta;
    var cred = data.credentials;

    var eduCards = cred.education
      .map(function (item) {
        return (
          '<section class="accent-card accent-card--tall">' +
            '<h3 class="edu-degree">' + escapeHtml(item.degree) + '</h3>' +
            '<p class="edu-meta">' + escapeHtml(item.meta) + '</p>' +
            '<p class="edu-summary">' + escapeHtml(item.summary) + '</p>' +
          '</section>'
        );
      })
      .join("");

    var certCards = cred.certifications
      .map(function (cert) {
        return (
          '<section class="cert-card">' +
            '<div class="cert-head">' +
              '<span class="cert-issuer">' + escapeHtml(cert.issuer) + '</span>' +
              '<span class="cert-badge">' + escapeHtml(cert.badge) + '</span>' +
            '</div>' +
            '<h3 class="cert-title">' + escapeHtml(cert.title) + '</h3>' +
            '<p class="cert-summary">' + escapeHtml(cert.summary) + '</p>' +
            '<p class="cert-tags">' + escapeHtml(cert.tags) + '</p>' +
          '</section>'
        );
      })
      .join("");

    return (
      '<article class="sheet sheet-content" id="page-7" data-page="7" aria-label="Page 7 of ' + m.pages + ': Academic Foundation and Verified Credentials">' +
        renderRunningHeader(m, cred.sectionTag) +
        '<div class="sheet-body">' +
          renderEyebrow(cred.eyebrowNum, cred.eyebrowLabel) +
          '<h2 class="page-title">' + escapeHtml(cred.title) + '</h2>' +
          '<p class="page-lead">' + escapeHtml(cred.subtitle) + '</p>' +
          '<div class="edu-grid">' + eduCards + '</div>' +
          '<p class="sub-label">' + escapeHtml(cred.certSectionLabel) + '</p>' +
          '<div class="cert-grid">' + certCards + '</div>' +
          '<div class="callout-bar callout-bar--compact">' +
            '<strong>' + escapeHtml(cred.verificationLead) + '</strong>' +
            escapeHtml(cred.verificationMid) +
            renderAnchor(cred.verificationLink.label, cred.verificationLink.href, "inline-accent-link") +
            escapeHtml(cred.verificationEnd) +
          '</div>' +
        '</div>' +
        renderRunningFooter(m, 7, m.pages) +
      '</article>'
    );
  }

  function renderContact(data) {
    var m = data.meta;
    var ct = data.contact;

    var endorsements = ct.endorsements
      .map(function (item) {
        return (
          '<blockquote class="endorse-card">' +
            '<p class="endorse-badge">' + escapeHtml(item.badge) + '</p>' +
            '<p class="endorse-quote">' + escapeHtml(item.quote) + '</p>' +
            '<footer class="endorse-author">' +
              '<strong>' + escapeHtml(item.author) + '</strong>' +
              '<span> • ' + escapeHtml(item.role) + '</span>' +
            '</footer>' +
          '</blockquote>'
        );
      })
      .join("");

    var contactCards = ct.cards
      .map(function (card) {
        if (card.dual) {
          return (
            '<div class="contact-card">' +
              '<span class="contact-label">' + escapeHtml(card.label) + '</span>' +
              '<span class="contact-value contact-value--dual">' +
                renderAnchor(card.dual[0].value, card.dual[0].href, "contact-inline-link") +
                '<span aria-hidden="true"> · </span>' +
                renderAnchor(card.dual[1].value, card.dual[1].href, "contact-inline-link") +
              '</span>' +
            '</div>'
          );
        }
        return (
          '<a class="contact-card contact-card--link" href="' + safeHref(card.href) + '"' + linkAttrs(card.href) + '>' +
            '<span class="contact-label">' + escapeHtml(card.label) + '</span>' +
            '<span class="contact-value">' + escapeHtml(card.value) + '</span>' +
          '</a>'
        );
      })
      .join("");

    return (
      '<article class="sheet sheet-content" id="page-8" data-page="8" aria-label="Page 8 of ' + m.pages + ': References, Endorsements and Contact">' +
        renderRunningHeader(m, ct.sectionTag) +
        '<div class="sheet-body">' +
          renderEyebrow(ct.eyebrowNum, ct.eyebrowLabel) +
          '<h2 class="page-title">' + escapeHtml(ct.title) + '</h2>' +
          '<p class="page-lead">' + escapeHtml(ct.subtitle) + '</p>' +
          '<div class="endorse-list">' + endorsements + '</div>' +
          '<section class="cta-panel">' +
            '<p class="cta-eyebrow">' + escapeHtml(ct.ctaEyebrow) + '</p>' +
            '<h3 class="cta-title">' +
              escapeHtml(ct.ctaTitleLead) +
              '<span class="cta-title-accent">' + escapeHtml(ct.ctaTitleAccent) + '</span>' +
            '</h3>' +
            '<p class="cta-subtitle">' + escapeHtml(ct.ctaSubtitle) + '</p>' +
            '<div class="contact-grid">' + contactCards + '</div>' +
          '</section>' +
        '</div>' +
        renderRunningFooter(m, 8, m.pages) +
      '</article>'
    );
  }

  function renderSheetsHtml(data) {
    return [
      renderCover(data),
      renderProfile(data),
      renderExperience(data),
      renderCapabilities(data),
      renderSelectedWork(data),
      renderArchive(data),
      renderCredentials(data),
      renderContact(data),
    ].join("\n");
  }

  root.PortfolioRender = {
    escapeHtml: escapeHtml,
    safeHref: safeHref,
    renderSheetsHtml: renderSheetsHtml,
  };
})(typeof window !== "undefined" ? window : globalThis);
