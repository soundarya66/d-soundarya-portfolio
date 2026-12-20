/* =========================================================
   D Soundarya - Student Portfolio Scripts
   Uses jQuery + Vanilla JavaScript.
   Strictly preserves normal mouse-wheel, touchpad, keyboard,
   and touch scrolling across all 10 pages.
   ========================================================= */

(function ($) {
  "use strict";

  var VISITOR_STORAGE_KEY = "dsoundarya_portfolio_visitor_entries_v1";

  $(document).ready(function () {
    // 1. Dynamic Footer Year
    $("#currentYear").text(new Date().getFullYear());

    // 2. Responsive Mobile Hamburger Navigation Toggle
    var $navToggle = $("#navToggle");
    var $primaryNav = $("#primaryNav");

    $navToggle.on("click", function () {
      var isOpen = $primaryNav.hasClass("is-open");
      $primaryNav.toggleClass("is-open");
      $navToggle.attr("aria-expanded", String(!isOpen));
    });

    $primaryNav.find("a").on("click", function () {
      if ($primaryNav.hasClass("is-open")) {
        $primaryNav.removeClass("is-open");
        $navToggle.attr("aria-expanded", "false");
      }
    });

    // 3. Back to Top Button (user-initiated click only)
    $("#backToTop").on("click", function () {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });

    // 4. Animate Skill Progress Bars
    $(".progress-fill").each(function () {
      var target = $(this).data("level") || 0;
      $(this).css("width", target + "%");
    });

    // 5. Gentle Non-Blocking Section Reveal (respects prefers-reduced-motion)
    var prefersReduced =
      window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    var revealEls = document.querySelectorAll(".reveal-item");

    if (revealEls.length > 0) {
      if (prefersReduced || !("IntersectionObserver" in window)) {
        revealEls.forEach(function (el) {
          el.classList.add("is-visible");
        });
      } else {
        var observer = new IntersectionObserver(
          function (entries, obs) {
            entries.forEach(function (entry) {
              if (entry.isIntersecting) {
                entry.target.classList.add("is-visible");
                obs.unobserve(entry.target);
              }
            });
          },
          { threshold: 0.08 }
        );
        revealEls.forEach(function (el) {
          observer.observe(el);
        });
      }
    }

    // 6. Category Filtering (Projects & Skills pages)
    $(".filter-btn").on("click", function () {
      var $btn = $(this);
      var filter = $btn.data("filter");
      var targetSelector = $btn.data("target");

      $btn.siblings(".filter-btn").removeClass("active");
      $btn.addClass("active");

      var $items = $(targetSelector);
      if (filter === "all") {
        $items.stop(true, true).fadeIn(200);
      } else {
        $items.each(function () {
          var category = $(this).data("category") || "";
          if (category.split(" ").indexOf(filter) !== -1) {
            $(this).stop(true, true).fadeIn(200);
          } else {
            $(this).stop(true, true).fadeOut(160);
          }
        });
      }
    });

    // 7. Print / Save as PDF Button (Resume Page)
    $("#printResumeBtn").on("click", function () {
      window.print();
    });

    // 8. Visitor Details Page (localStorage Guestbook)
    if ($("#visitorForm").length) {
      renderVisitorEntries();

      $("#visitorForm").on("submit", function (e) {
        e.preventDefault();
        var name = $.trim($("#visitorName").val());
        var email = $.trim($("#visitorEmail").val());
        var message = $.trim($("#visitorMessage").val());
        var $status = $("#visitorStatus");

        if (!name || !email || !message) {
          $status
            .removeClass("success")
            .addClass("error")
            .text("Please enter your Name, Email, and Message before submitting.")
            .show();
          return;
        }

        var emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailPattern.test(email)) {
          $status
            .removeClass("success")
            .addClass("error")
            .text("Please enter a valid email address.")
            .show();
          return;
        }

        var entries = loadVisitorEntries();
        entries.unshift({
          name: name,
          email: email,
          message: message,
          submittedAt: new Date().toLocaleString()
        });
        saveVisitorEntries(entries);

        $("#visitorForm")[0].reset();
        $status
          .removeClass("error")
          .addClass("success")
          .text("Thank you! Your entry has been saved in this browser using localStorage.")
          .show();

        renderVisitorEntries();
      });

      $("#clearEntriesBtn").on("click", function () {
        try {
          localStorage.removeItem(VISITOR_STORAGE_KEY);
        } catch (err) {
          // Ignore storage errors in restricted environments
        }
        $("#visitorStatus")
          .removeClass("error")
          .addClass("success")
          .text("All saved visitor entries have been cleared.")
          .show();
        renderVisitorEntries();
      });
    }

    // 9. Contact Page Working Email Preparation (no invented email address)
    if ($("#contactForm").length) {
      var preparedText = "";

      $("#contactForm").on("submit", function (e) {
        e.preventDefault();
        var name = $.trim($("#contactName").val());
        var email = $.trim($("#contactEmail").val());
        var message = $.trim($("#contactMessage").val());
        var $status = $("#contactStatus");

        if (!name || !email || !message) {
          $status
            .removeClass("success")
            .addClass("error")
            .text("Please complete Name, Email, and Message to prepare your email.")
            .show();
          return;
        }

        var subject = "Portfolio Inquiry from " + name;
        preparedText =
          "Subject: " + subject + "\n" +
          "From: " + name + " <" + email + ">\n\n" +
          message;

        $("#preparedEmailContent").text(preparedText);
        var mailtoUrl =
          "mailto:?subject=" +
          encodeURIComponent(subject) +
          "&body=" +
          encodeURIComponent("From: " + name + " (" + email + ")\n\n" + message);
        $("#openMailClientBtn").attr("href", mailtoUrl);
        $("#preparedEmailBox").slideDown(220);

        $status
          .removeClass("error")
          .addClass("success")
          .text("Your email draft is ready below. Open it in your email app or copy the text.")
          .show();
      });

      $("#copyPreparedBtn").on("click", function () {
        if (!preparedText) return;
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(preparedText).then(function () {
            $("#copyPreparedBtn").text("Copied!");
            setTimeout(function () {
              $("#copyPreparedBtn").text("Copy Draft");
            }, 1800);
          });
        }
      });
    }
  });

  function loadVisitorEntries() {
    try {
      var raw = localStorage.getItem(VISITOR_STORAGE_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch (err) {
      return [];
    }
  }

  function saveVisitorEntries(entries) {
    try {
      localStorage.setItem(VISITOR_STORAGE_KEY, JSON.stringify(entries));
    } catch (err) {
      // Fail gracefully
    }
  }

  function escapeHtml(text) {
    return $("<div>").text(text).html();
  }

  function renderVisitorEntries() {
    var entries = loadVisitorEntries();
    var $list = $("#visitorEntriesList");
    var $count = $("#entryCount");
    $count.text(entries.length + (entries.length === 1 ? " Entry" : " Entries"));

    if (entries.length === 0) {
      $list.html(
        '<div class="empty-state">' +
          '<p style="margin:0;">No visitor entries yet. Submit the form to leave a note.</p>' +
        '</div>'
      );
      return;
    }

    var html = entries
      .map(function (entry) {
        return (
          '<article class="entry-card">' +
            '<div class="entry-meta">' +
              '<span class="entry-name">' + escapeHtml(entry.name) + '</span>' +
              '<span>' + escapeHtml(entry.submittedAt || "") + '</span>' +
            '</div>' +
            '<div style="font-size:0.86rem;color:#475569;margin-bottom:0.45rem;">' +
              escapeHtml(entry.email) +
            '</div>' +
            '<p style="margin:0;color:#0f172a;">' + escapeHtml(entry.message) + '</p>' +
          '</article>'
        );
      })
      .join("");

    $list.html(html);
  }
})(jQuery);
