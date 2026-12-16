/* ==========================================================
   Prince Limbachiya – Portfolio
   Vanilla JavaScript
   ========================================================== */

(function () {
  "use strict";

  var OWNER_EMAIL = "limbachiyaprince5@gmail.com";

  var header = document.getElementById("header");
  var hamburger = document.getElementById("hamburger");
  var navLinks = document.getElementById("navLinks");
  var navOverlay = document.getElementById("navOverlay");
  var navItems = document.querySelectorAll(".nav-link");
  var sections = document.querySelectorAll("main section[id]");
  var progressBar = document.getElementById("scrollProgress");
  var toTop = document.getElementById("toTop");

  /* ---------- Mobile menu ---------- */
  function openMenu() {
    navLinks.classList.add("open");
    navOverlay.classList.add("show");
    hamburger.classList.add("open");
    hamburger.setAttribute("aria-expanded", "true");
    document.body.classList.add("menu-open");
  }

  function closeMenu() {
    navLinks.classList.remove("open");
    navOverlay.classList.remove("show");
    hamburger.classList.remove("open");
    hamburger.setAttribute("aria-expanded", "false");
    document.body.classList.remove("menu-open");
  }

  hamburger.addEventListener("click", function () {
    if (navLinks.classList.contains("open")) {
      closeMenu();
    } else {
      openMenu();
    }
  });

  navOverlay.addEventListener("click", closeMenu);

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") closeMenu();
  });

  window.addEventListener("resize", function () {
    if (window.innerWidth > 992) closeMenu();
  });

  /* ---------- Smooth scrolling ---------- */
  document.querySelectorAll('a[href^="#"]').forEach(function (link) {
    link.addEventListener("click", function (e) {
      var id = link.getAttribute("href");
      if (id.length < 2) return;
      var target = document.querySelector(id);
      if (!target) return;
      e.preventDefault();
      closeMenu();
      var offset = header.offsetHeight - 1;
      var top = target.getBoundingClientRect().top + window.pageYOffset - offset;
      window.scrollTo({ top: id === "#home" ? 0 : top, behavior: "smooth" });
      if (history.replaceState) history.replaceState(null, "", id);
    });
  });

  /* ---------- Scroll handlers (header, progress, active link, to-top) ---------- */
  var ticking = false;

  function onScroll() {
    var y = window.pageYOffset;
    var docHeight = document.documentElement.scrollHeight - window.innerHeight;

    header.classList.toggle("scrolled", y > 20);
    progressBar.style.width = (docHeight > 0 ? (y / docHeight) * 100 : 0) + "%";
    toTop.classList.toggle("show", y > 600);

    var current = "home";
    var marker = y + header.offsetHeight + window.innerHeight * 0.3;
    sections.forEach(function (section) {
      if (marker >= section.offsetTop) current = section.id;
    });
    if (window.innerHeight + y >= document.documentElement.scrollHeight - 4) {
      current = sections[sections.length - 1].id;
    }

    navItems.forEach(function (item) {
      item.classList.toggle("active", item.getAttribute("href") === "#" + current);
    });

    ticking = false;
  }

  window.addEventListener("scroll", function () {
    if (!ticking) {
      window.requestAnimationFrame(onScroll);
      ticking = true;
    }
  }, { passive: true });

  onScroll();

  toTop.addEventListener("click", function () {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  /* ---------- Scroll reveal animations ---------- */
  var revealEls = document.querySelectorAll(".reveal");

  function initReveal() {
  if ("IntersectionObserver" in window) {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          var el = entry.target;
          var siblings = el.parentElement ? Array.prototype.slice.call(el.parentElement.querySelectorAll(":scope > .reveal")) : [];
          var index = siblings.indexOf(el);
          el.style.transitionDelay = (index > 0 ? Math.min(index, 6) * 90 : 0) + "ms";
          el.classList.add("visible");
          observer.unobserve(el);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });

    revealEls.forEach(function (el) { observer.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add("visible"); });
  }
  }

  /* ---------- Hero canvas: animated neural-network particles ---------- */
  var canvas = document.getElementById("heroCanvas");
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (canvas && canvas.getContext) {
    var ctx = canvas.getContext("2d");
    var particles = [];
    var w = 0, h = 0, dpr = 1;
    var running = true;
    var mouse = { x: null, y: null };

    function resizeCanvas() {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      var count = Math.max(24, Math.min(75, Math.floor((w * h) / 20000)));
      particles = [];
      for (var i = 0; i < count; i++) {
        particles.push({
          x: Math.random() * w,
          y: Math.random() * h,
          vx: (Math.random() - 0.5) * 0.35,
          vy: (Math.random() - 0.5) * 0.35,
          r: Math.random() * 1.6 + 0.8
        });
      }
    }

    function draw() {
      ctx.clearRect(0, 0, w, h);
      var maxDist = 130;

      for (var i = 0; i < particles.length; i++) {
        var p = particles[i];
        if (!reduceMotion) {
          p.x += p.vx;
          p.y += p.vy;
          if (p.x < 0 || p.x > w) p.vx *= -1;
          if (p.y < 0 || p.y > h) p.vy *= -1;
        }

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(167, 139, 250, 0.8)";
        ctx.fill();

        for (var j = i + 1; j < particles.length; j++) {
          var q = particles[j];
          var dx = p.x - q.x;
          var dy = p.y - q.y;
          var dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < maxDist) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.strokeStyle = "rgba(124, 140, 255," + (0.22 * (1 - dist / maxDist)) + ")";
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }

        if (mouse.x !== null) {
          var mx = p.x - mouse.x;
          var my = p.y - mouse.y;
          var md = Math.sqrt(mx * mx + my * my);
          if (md < 150) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(mouse.x, mouse.y);
            ctx.strokeStyle = "rgba(96, 165, 250," + (0.35 * (1 - md / 150)) + ")";
            ctx.stroke();
          }
        }
      }

      if (running && !reduceMotion) window.requestAnimationFrame(draw);
    }

    resizeCanvas();
    draw();

    var resizeTimer;
    window.addEventListener("resize", function () {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(function () {
        resizeCanvas();
        if (reduceMotion) draw();
      }, 150);
    });

    canvas.parentElement.addEventListener("mousemove", function (e) {
      var rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
    });
    canvas.parentElement.addEventListener("mouseleave", function () {
      mouse.x = null;
      mouse.y = null;
    });

    // Pause animation when hero is off-screen
    if ("IntersectionObserver" in window) {
      new IntersectionObserver(function (entries) {
        var visible = entries[0].isIntersecting;
        if (visible && !running) {
          running = true;
          draw();
        } else if (!visible) {
          running = false;
        }
      }).observe(canvas);
    }
  }

  /* ---------- Contact form validation ---------- */
  var form = document.getElementById("contactForm");
  var statusEl = document.getElementById("formStatus");

  var validators = {
    name: function (v) {
      if (!v) return "Please enter your name.";
      if (v.length < 2) return "Name must be at least 2 characters.";
      return "";
    },
    email: function (v) {
      if (!v) return "Please enter your email address.";
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)) return "Please enter a valid email address.";
      return "";
    },
    subject: function (v) {
      if (!v) return "Please enter a subject.";
      if (v.length < 3) return "Subject must be at least 3 characters.";
      return "";
    },
    message: function (v) {
      if (!v) return "Please write a message.";
      if (v.length < 10) return "Message must be at least 10 characters.";
      return "";
    }
  };

  function validateField(field) {
    var value = field.value.trim();
    var message = validators[field.name](value);
    var group = field.closest(".form-group");
    var errorEl = document.getElementById(field.name + "Error");

    errorEl.textContent = message;
    group.classList.toggle("invalid", !!message);
    group.classList.toggle("valid", !message);
    field.setAttribute("aria-invalid", message ? "true" : "false");
    return !message;
  }

  if (form) {
    var fields = form.querySelectorAll("input, textarea");

    fields.forEach(function (field) {
      field.addEventListener("blur", function () { validateField(field); });
      field.addEventListener("input", function () {
        if (field.closest(".form-group").classList.contains("invalid")) validateField(field);
      });
    });

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      statusEl.className = "form-status";
      statusEl.textContent = "";

      var allValid = true;
      var firstInvalid = null;
      fields.forEach(function (field) {
        if (!validateField(field)) {
          allValid = false;
          if (!firstInvalid) firstInvalid = field;
        }
      });

      if (!allValid) {
        statusEl.classList.add("error");
        statusEl.textContent = "Please fix the highlighted fields and try again.";
        firstInvalid.focus();
        return;
      }

      var name = form.elements.name.value.trim();
      var email = form.elements.email.value.trim();
      var subject = form.elements.subject.value.trim();
      var message = form.elements.message.value.trim();

      var body = "Name: " + name + "\nEmail: " + email + "\n\n" + message;
      var mailto = "mailto:" + OWNER_EMAIL +
        "?subject=" + encodeURIComponent(subject) +
        "&body=" + encodeURIComponent(body);

      statusEl.classList.add("success");
      statusEl.textContent = "Thank you, " + name + "! Opening your email app to send the message...";

      window.location.href = mailto;

      form.reset();
      form.querySelectorAll(".form-group").forEach(function (g) {
        g.classList.remove("valid", "invalid");
      });
    });
  }

  /* ---------- Intro: AI/ML code typing screen, then portfolio ---------- */
  (function startIntro() {
    var intro = document.getElementById("intro");
    var finished = false;

    function finish() {
      if (finished) return;
      finished = true;
      if (intro) {
        intro.classList.add("hide");
        setTimeout(function () { if (intro.parentNode) intro.parentNode.removeChild(intro); }, 900);
      }
      document.body.classList.remove("intro-active");
      window.scrollTo(0, 0);
      onScroll();
      initReveal();
    }

    if (!intro || reduceMotion) {
      if (intro && intro.parentNode) intro.parentNode.removeChild(intro);
      finished = true;
      document.body.classList.remove("intro-active");
      initReveal();
      return;
    }

    var codeEl = document.getElementById("introCode");
    var outEl = document.getElementById("introOut");
    var barEl = document.getElementById("introBar");
    var skipBtn = document.getElementById("introSkip");

    var LINES = [
      '<span class="c-cm"># AI/ML pipeline</span>',
      '<span class="c-k">import</span> numpy <span class="c-k">as</span> np',
      '<span class="c-k">from</span> sklearn.ensemble <span class="c-k">import</span> <span class="c-c">RandomForestClassifier</span>',
      '<span class="c-k">from</span> sklearn.model_selection <span class="c-k">import</span> train_test_split',
      '',
      'X, y = <span class="c-f">load_data</span>()',
      'X_train, X_test, y_train, y_test = <span class="c-f">train_test_split</span>(X, y)',
      '',
      'model = <span class="c-c">RandomForestClassifier</span>(n_estimators=<span class="c-n">100</span>)',
      'model.<span class="c-f">fit</span>(X_train, y_train)',
      'accuracy = model.<span class="c-f">score</span>(X_test, y_test)',
      '<span class="c-f">print</span>(<span class="c-s">"Accuracy:"</span>, accuracy)'
    ];
    var OUTPUT = [
      "&gt; Training model... <span class=\"ok\">done</span>",
      "&gt; Accuracy: <span class=\"ok\">96.4%</span>",
      "&gt; Launching portfolio..."
    ];

    function visLen(html) { return html.replace(/<[^>]*>/g, "").length; }

    function cut(html, n) {
      var out = "", count = 0, i = 0;
      while (i < html.length && count < n) {
        if (html.charAt(i) === "<") {
          var end = html.indexOf(">", i);
          out += html.slice(i, end + 1);
          i = end + 1;
        } else {
          out += html.charAt(i);
          i++;
          count++;
        }
      }
      var open = (out.match(/<span/g) || []).length - (out.match(/<\/span>/g) || []).length;
      while (open-- > 0) out += "</span>";
      return out;
    }

    var total = 0;
    LINES.forEach(function (l) { total += visLen(l); });
    var li = 0, ci = 0, typed = 0;

    function render(caret) {
      var done = LINES.slice(0, li).join("\n");
      var cur = li < LINES.length ? cut(LINES[li], ci) : "";
      codeEl.innerHTML = done + (li > 0 && li < LINES.length ? "\n" : "") + cur + (caret ? '<span class="caret"></span>' : "");
    }

    function showOutput(k) {
      if (finished) return;
      if (k >= OUTPUT.length) {
        barEl.style.width = "100%";
        setTimeout(finish, 650);
        return;
      }
      var line = document.createElement("div");
      line.innerHTML = OUTPUT[k];
      outEl.appendChild(line);
      barEl.style.width = (82 + ((k + 1) / OUTPUT.length) * 18) + "%";
      setTimeout(function () { showOutput(k + 1); }, 520);
    }

    function tick() {
      if (finished) return;
      if (li >= LINES.length) {
        render(false);
        setTimeout(function () { showOutput(0); }, 300);
        return;
      }
      var len = visLen(LINES[li]);
      ci += 3;
      typed += 3;
      if (ci >= len) {
        typed -= (ci - len);
        ci = len;
        render(true);
        li++;
        ci = 0;
        barEl.style.width = Math.min(80, (typed / total) * 80) + "%";
        setTimeout(tick, 110);
        return;
      }
      render(true);
      barEl.style.width = Math.min(80, (typed / total) * 80) + "%";
      setTimeout(tick, 16);
    }

    skipBtn.addEventListener("click", finish);
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") finish(); });
    setTimeout(finish, 12000); // safety net

    setTimeout(tick, 350);
  })();

  /* ---------- Footer year ---------- */
  var yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();
})();