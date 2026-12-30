/* Resume & Bio-data Website — scripts/app.js (jQuery + JavaScript) */
(function ($) {
  "use strict";

  $(function () {
    var page = $("body").data("page") || "home";

    // 1. Theme toggle with persistence
    var theme = localStorage.getItem("sh-theme") || "dark";
    $("html").attr("data-theme", theme);
    $("#themeToggle").text(theme === "dark" ? "\u263c Light" : "\u263d Dark");
    $("#themeToggle").on("click", function () {
      theme = theme === "dark" ? "light" : "dark";
      $("html").attr("data-theme", theme);
      localStorage.setItem("sh-theme", theme);
      $(this).text(theme === "dark" ? "\u263c Light" : "\u263d Dark");
    });

    // 2. Mobile drawer navigation
    $("#menuBtn").on("click", function () {
      var open = $("#sideRail").toggleClass("open").hasClass("open");
      $(this).attr("aria-expanded", String(open));
    });
    $("#sideRail").on("click", "a", function () {
      $("#sideRail").removeClass("open");
      $("#menuBtn").attr("aria-expanded", "false");
    });

    // 3. Highlight the current page in the sidebar
    $(".nav a").each(function () {
      if ($(this).data("route") === page) $(this).addClass("active");
    });

    // 4. Scroll reveal + animated skill bars + counters
    function revealOnScroll() {
      var fold = $(window).scrollTop() + $(window).height() - 40;
      $(".reveal").each(function () {
        if ($(this).offset().top < fold) {
          $(this).addClass("in");
          $(this).find(".bar i").each(function () {
            $(this).css("width", $(this).data("width") + "%");
          });
          $(this).find("[data-count]").each(function () {
            var $el = $(this);
            if ($el.data("done")) return;
            $el.data("done", true);
            var target = parseFloat($el.data("count"));
            $({ value: 0 }).animate({ value: target }, {
              duration: 900,
              easing: "swing",
              step: function () {
                $el.text(Number.isInteger(target) ? Math.round(this.value) : this.value.toFixed(1));
              },
              complete: function () { $el.text(target); }
            });
          });
        }
      });
    }
    $(window).on("scroll resize", revealOnScroll);
    revealOnScroll();

    // 5. Typing animation on the home page
    if (page === "home") {
      var phrases = [
        "a Computer Science student.",
        "a web developer.",
        "a problem solver.",
        "building for the web."
      ];
      var idx = 0, chr = 0, deleting = false;
      function typeLoop() {
        var word = phrases[idx];
        chr += deleting ? -1 : 1;
        $("#typed").text(word.slice(0, chr));
        var delay = deleting ? 45 : 85;
        if (!deleting && chr === word.length) { deleting = true; delay = 1400; }
        else if (deleting && chr === 0) { deleting = false; idx = (idx + 1) % phrases.length; delay = 350; }
        setTimeout(typeLoop, delay);
      }
      typeLoop();
    }

    // 6. Print / Save PDF buttons
    $("#printBtn").on("click", function () { window.print(); });

    // 7. Fill today's date on the bio-data declaration
    $("#todayDate").text(new Date().toLocaleDateString("en-IN", {
      day: "2-digit", month: "long", year: "numeric"
    }));

    // 8. jQuery validation for the contact form
    function setError(id, msg) {
      $("#err" + id).text(msg);
      $("#" + id.charAt(0).toLowerCase() + id.slice(1)).toggleClass("invalid", Boolean(msg));
      return !msg;
    }
    function checkName() {
      var v = $.trim($("#senderName").val());
      if (!v) return setError("SenderName", "Please enter your name.");
      if (v.length < 2) return setError("SenderName", "Name must be at least 2 characters.");
      return setError("SenderName", "");
    }
    function checkEmail() {
      var v = $.trim($("#senderEmail").val());
      if (!v) return setError("SenderEmail", "Please enter your email address.");
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)) return setError("SenderEmail", "Enter a valid email address.");
      return setError("SenderEmail", "");
    }
    function checkMessage() {
      var v = $.trim($("#senderMessage").val());
      if (!v) return setError("SenderMessage", "Please write a message.");
      if (v.length < 10) return setError("SenderMessage", "Message must be at least 10 characters.");
      return setError("SenderMessage", "");
    }
    $("#senderName").on("blur input", checkName);
    $("#senderEmail").on("blur input", checkEmail);
    $("#senderMessage").on("blur input", checkMessage);

    $("#contactForm").on("submit", function (e) {
      e.preventDefault();
      var ok = [checkName(), checkEmail(), checkMessage()].every(Boolean);
      if (ok) {
        $("#formSuccess")
          .text("Thank you, " + $.trim($("#senderName").val()) + "! Your message has been validated and sent.")
          .prop("hidden", false);
        this.reset();
        $(".field input, .field textarea").removeClass("invalid");
      } else {
        $("#formSuccess").prop("hidden", true);
      }
    });
  });
})(jQuery);
