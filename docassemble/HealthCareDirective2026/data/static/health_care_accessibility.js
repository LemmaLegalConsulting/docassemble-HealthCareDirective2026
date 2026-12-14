/* Interview-local accessibility repairs; no answer or document-content changes. */
(function () {
  "use strict";

  var focusTimer;
  var invalidProxies = new Map();
  var reviewLabels = {
    "users[0].name.first": "Edit your name",
    "users[0].birthdate": "Edit birth date",
    "users[0].address.address": "Edit your address",
    directive_choices: "Edit sections",
    "primary_agent.name.first": "Edit primary agent",
    "primary_agent.relationship": "Edit agent contact",
    "primary_agent.address.address": "Edit agent address",
    appoint_alternate_agent: "Edit alternate choice",
    "alternate_agent.name.first": "Edit alternate agent",
    "alternate_agent.relationship": "Edit alternate contact",
    "alternate_agent.address.address": "Edit alternate address",
    limits_on_powers: "Edit agent powers",
    health_care_goals: "Edit goals and beliefs",
    beliefs_about_quality_of_life: "Edit family wishes",
    temporary_incapacity_wishes: "Edit treatment wishes",
    dependent_care_wishes: "Edit long-term care wishes",
    preferred_doctor: "Edit care providers",
    organ_donation_wishes: "Edit final wishes",
    signing_method: "Edit signing route"
  };
  // Decorative inline SVG avoids relying on the legacy emoji/icon parser.
  var iconShapes = {
    "sign-in-alt": '<path d="M14 4h6v16h-6M3 12h12M10 7l5 5-5 5"/>',
    "share-alt-square": '<path d="M7 11l10-6M7 13l10 6"/><circle cx="5" cy="12" r="3"/><circle cx="19" cy="4" r="3"/><circle cx="19" cy="20" r="3"/>',
    "info-circle": '<circle cx="12" cy="12" r="10"/><path d="M12 10v7M12 6v1"/>',
    "comment-dots": '<path d="M4 3h16v13H9l-5 5V3z"/><path d="M7 9h1m3 0h1m3 0h1"/>'
  };

  function visible(element) {
    return element && element.getClientRects().length && getComputedStyle(element).visibility !== "hidden";
  }

  function labelReviewActions() {
    document.querySelectorAll("#daquestion .da-review-action[data-action]").forEach(function (action) {
      var name;
      try { name = JSON.parse(atob(action.getAttribute("data-action"))).action; }
      catch (error) { return; }
      var label = reviewLabels[name];
      if (!label) { return; }
      action.setAttribute("aria-label", label);
      action.setAttribute("title", label);
      var walker = document.createTreeWalker(action, NodeFilter.SHOW_TEXT);
      while (walker.nextNode()) {
        var text = walker.currentNode;
        if (!text.parentElement.closest("svg") && text.textContent.trim() === "Edit") {
          text.textContent = " " + label;
        }
      }
    });
  }

  function renderIcons() {
    document.querySelectorAll("#daquestion a, footer.dafooter a").forEach(function (link) {
      var walker = document.createTreeWalker(link, NodeFilter.SHOW_TEXT);
      var texts = [];
      while (walker.nextNode()) {
        if (!walker.currentNode.parentElement.closest("svg")) { texts.push(walker.currentNode); }
      }
      texts.forEach(function (text) {
        var expression = /:(sign-in-alt|share-alt-square|info-circle|comment-dots):/g;
        var matches = Array.from(text.textContent.matchAll(expression));
        if (!matches.length) { return; }
        var fragment = document.createDocumentFragment();
        var start = 0;
        matches.forEach(function (match) {
          fragment.appendChild(document.createTextNode(text.textContent.slice(start, match.index)));
          var icon = document.createElementNS("http://www.w3.org/2000/svg", "svg");
          icon.setAttribute("viewBox", "0 0 24 24");
          icon.setAttribute("class", "hcd-icon");
          icon.setAttribute("aria-hidden", "true");
          icon.setAttribute("focusable", "false");
          icon.innerHTML = iconShapes[match[1]];
          fragment.appendChild(icon);
          start = match.index + match[0].length;
        });
        fragment.appendChild(document.createTextNode(text.textContent.slice(start)));
        text.replaceWith(fragment);
      });
    });
  }

  function labelCheckboxGroups() {
    document.querySelectorAll(
      "#daquestion .da-field-container-datatype-checkboxes[aria-required]"
    ).forEach(function (group) {
      if (!group.hasAttribute("role")) {
        group.setAttribute("role", "group");
      }
      if (group.getAttribute("role") === "group") {
        // A group does not support aria-required. Requiring each checkbox
        // would incorrectly imply that both choices must be selected.
        // Keep the existing group label, required styling and minlength rule.
        group.removeAttribute("aria-required");
      }
    });
  }

  function clearResolvedProxies() {
    invalidProxies.forEach(function (state, proxy) {
      var error = document.getElementById(state.errorId);
      if (!proxy.isConnected || !visible(error) || !error.textContent.trim()) {
        ["aria-invalid", "aria-describedby", "aria-errormessage"].forEach(function (attr) {
          if (state[attr] === null) { proxy.removeAttribute(attr); }
          else { proxy.setAttribute(attr, state[attr]); }
        });
        invalidProxies.delete(proxy);
      }
    });
  }

  function focusError() {
    clearResolvedProxies();
    var form = document.querySelector("#daform");
    if (!form) { return; }
    var errors = Array.from(form.querySelectorAll(".invalid-feedback[id]"))
      .filter(function (error) { return visible(error) && error.textContent.trim(); });
    if (!errors.length) { return; }
    errors.forEach(function (error) {
      error.setAttribute("role", "alert");
      error.setAttribute("aria-atomic", "true");
    });
    var error = errors[0];
    var field = Array.from(form.querySelectorAll("input,textarea,select")).find(function (input) {
      return ((input.getAttribute("aria-describedby") || "") + " " +
        (input.getAttribute("aria-errormessage") || "")).split(/\s+/).includes(error.id);
    }) || document.getElementById(error.id.replace(/-error$/, ""));
    var target = field;
    if (!visible(field)) {
      var group = error.closest(".da-field-container, .da-form-group");
      target = Array.from(form.querySelectorAll("label[for][tabindex]"))
        .find(function (label) { return field && label.htmlFor === field.id && visible(label); });
      // Checkbox groups validate a hidden sentinel, not an individual choice.
      // Focus the group's first real keyboard control when no label owns it.
      if (!target && group) {
        target = Array.from(group.querySelectorAll('label[tabindex],input:not([type="hidden"]),textarea,select'))
          .find(function (control) { return visible(control) && !control.disabled; });
      }
      if (!target) { return; }
      if (!invalidProxies.has(target)) {
        invalidProxies.set(target, {errorId: error.id, "aria-invalid": target.getAttribute("aria-invalid"),
          "aria-describedby": target.getAttribute("aria-describedby"), "aria-errormessage": target.getAttribute("aria-errormessage")});
      }
      target.setAttribute("aria-invalid", "true");
      var described = new Set((target.getAttribute("aria-describedby") || "").split(/\s+/).filter(Boolean));
      described.add(error.id);
      target.setAttribute("aria-describedby", Array.from(described).join(" "));
      target.setAttribute("aria-errormessage", error.id);
    }
    // Finish the framework's initial-focus/scroll work before correcting it.
    if (window.jQuery) { window.jQuery("html, body").stop(true); }
    target.focus({preventScroll: true});
    target.scrollIntoView({block: "center", behavior: "instant"});
  }

  function scheduleErrorFocus() {
    clearTimeout(focusTimer);
    focusTimer = setTimeout(focusError, 40);
  }

  var headerObserver;
  var observedHeader;

  function updateHeaderSpace() {
    var header = document.querySelector(".navbar");
    if (!header || getComputedStyle(header).position !== "fixed") { return; }
    document.documentElement.style.setProperty("--hcd-fixed-header-space",
      (Math.ceil(header.getBoundingClientRect().height) + 8) + "px");
    if (header !== observedHeader && window.ResizeObserver) {
      if (headerObserver) { headerObserver.disconnect(); }
      headerObserver = new ResizeObserver(updateHeaderSpace);
      headerObserver.observe(header);
      observedHeader = header;
    }
  }

  window.addEventListener("resize", updateHeaderSpace);

  function repairPage() {
    updateHeaderSpace();
    labelCheckboxGroups();
    labelReviewActions();
    renderIcons();
    clearResolvedProxies();
    if (window.jQuery) {
      window.jQuery("#daform").off("invalid-form.hcdAccessibility").on("invalid-form.hcdAccessibility", scheduleErrorFocus);
      window.jQuery("#daform").off("change.hcdAccessibility input.hcdAccessibility")
        .on("change.hcdAccessibility input.hcdAccessibility", function () { setTimeout(clearResolvedProxies, 0); });
    }
    scheduleErrorFocus();
  }

  document.addEventListener("keydown", function (event) {
    if (event.key !== "Escape" || !window.bootstrap) { return; }
    document.querySelectorAll('#daquestion [data-bs-toggle="popover"][aria-describedby]').forEach(function (trigger) {
      var popup = document.getElementById(trigger.getAttribute("aria-describedby"));
      var instance = window.bootstrap.Popover.getInstance(trigger);
      if (!popup || !popup.classList.contains("show") || !instance) { return; }
      var returnFocus = popup.contains(document.activeElement);
      instance.disable();
      instance.hide();
      if (returnFocus) { trigger.focus({preventScroll: true}); }
      setTimeout(function () { instance.enable(); }, 0);
      event.preventDefault();
      event.stopPropagation();
    });
  });

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", repairPage);
  } else {
    repairPage();
  }
  if (window.jQuery) {
    window.jQuery(document).on("daPageLoad.hcdAccessibility", repairPage);
  }
}());
