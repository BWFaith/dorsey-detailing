(function () {
  const $ = (s, c = document) => c.querySelector(s),
    $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const reduce = matchMedia(
    "(prefers-reduced-motion:reduce)",
  ).matches;
  /* nav */
  const nav = $("header.nav"),
    menu = $(".menu"),
    burger = $(".burger");
  const onScroll = () =>
    nav.classList.toggle("solid", scrollY > 30);
  onScroll();
  addEventListener("scroll", onScroll, { passive: true });
  burger.addEventListener("click", () => {
    const o = menu.classList.toggle("open");
    burger.setAttribute("aria-expanded", o);
    document.body.style.overflow = o ? "hidden" : "";
  });
  $$(".has-sub>a").forEach((a) =>
    a.addEventListener("click", (e) => {
      if (innerWidth <= 940 && e.target.closest(".caret")) {
        e.preventDefault();
        a.parentElement.classList.toggle("open");
      }
    }),
  );
  $$(".menu a").forEach((a) =>
    a.addEventListener("click", () => {
      if (
        !a.closest(".has-sub>a") ||
        !a.querySelector(".caret")
      ) {
        menu.classList.remove("open");
        document.body.style.overflow = "";
      }
    }),
  );
  /* reveal (content stays visible if JS or observer fails) */
  if ("IntersectionObserver" in window && !reduce) {
    const io = new IntersectionObserver(
      (es) =>
        es.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            io.unobserve(e.target);
          }
        }),
      { threshold: 0.08, rootMargin: "0px 0px -6% 0px" },
    );
    $$(".rv").forEach((el) => io.observe(el));
  } else $$(".rv").forEach((el) => el.classList.add("in"));
  /* hero parallax: only the big word and car move, one rAF, light on mobile */
  const word = $(".hero-word"),
    car = $(".hero-car");
  if (word && !reduce) {
    let t = false;
    addEventListener(
      "scroll",
      () => {
        if (t) return;
        t = true;
        requestAnimationFrame(() => {
          const y = Math.min(scrollY, 900);
          word.style.transform = `translate(-50%,${y * 0.22}px)`;
          if (car)
            car.style.transform = `translate(-50%,${y * -0.06}px)`;
          t = false;
        });
      },
      { passive: true },
    );
  }
  /* counters */
  $$("[data-count]").forEach((el) => {
    const to = +el.dataset.count,
      suf = el.dataset.suf || "";
    const run = () => {
      let s = null;
      const f = (ts) => {
        s = s || ts;
        const p = Math.min((ts - s) / 1200, 1);
        el.textContent = Math.round(to * p) + suf;
        if (p < 1) requestAnimationFrame(f);
      };
      reduce
        ? (el.textContent = to + suf)
        : requestAnimationFrame(f);
    };
    new IntersectionObserver((e, o) => {
      if (e[0].isIntersecting) {
        run();
        o.disconnect();
      }
    }).observe(el);
  });
  /* gallery */
  $$(".chip").forEach((c) =>
    c.addEventListener("click", () => {
      $$(".chip").forEach((x) => x.classList.remove("on"));
      c.classList.add("on");
      const f = c.dataset.f;
      $$(".gal figure").forEach((g) =>
        g.classList.toggle(
          "hide",
          f !== "all" && g.dataset.c !== f,
        ),
      );
    }),
  );
  const lb = $(".lb");
  if (lb) {
    $$(".gal figure").forEach((g) =>
      g.addEventListener("click", () => {
        $("img", lb).src = $("img", g).src;
        lb.classList.add("on");
      }),
    );
    lb.addEventListener("click", () =>
      lb.classList.remove("on"),
    );
    addEventListener("keydown", (e) => {
      if (e.key === "Escape") lb.classList.remove("on");
    });
  }
  $$(".ba").forEach((b) =>
    $("input", b).addEventListener("input", (e) =>
      b.style.setProperty("--p", e.target.value + "%"),
    ),
  );
  /* chatbot */
  const bot = $(".bot"),
    log = $(".log", bot || document),
    P = (window.DD_CONFIG || {}).phone || "";
  const say = (t, c) => {
    const d = document.createElement("div");
    d.className = "bub " + c;
    d.innerHTML = t;
    log.appendChild(d);
    log.scrollTop = log.scrollHeight;
  };
  const KB = [
    [
      /price|cost|how much|rate/,
      'Packages start at $35 (Basic Exterior or Interior), Special is $75, Luxury $90 and Car Baptism $110. SUVs add $15; trucks and vans add $25. <a href="booking.html">Get an exact quote</a>.',
    ],
    [
      /book|appoint|schedul/,
      'You can book online in about two minutes: <a href="booking.html">Book now</a>. Or call or text <a href="tel:' +
        P +
        '">' +
        P +
        "</a>.",
    ],
    [
      /where|area|location|come|mobile|sandusky|norwalk/,
      "We are mobile. We come to you in Sandusky, Norwalk and surrounding Ohio areas.",
    ],
    [
      /water|electric|power/,
      "Our setup carries its own water and electricity. If yours is available we are happy to use it, but it is not required.",
    ],
    [
      /long|hour|time|take/,
      "Basic packages take about 1.5 hrs, Special 2.5 to 3 hrs, Luxury about 3 hrs and Car Baptism 4 to 4.5 hrs.",
    ],
    [
      /ceramic|wax|sealant/,
      'Luxury and Car Baptism include a ceramic wax sealant. Car Baptism adds iron remover first. <a href="service-luxury.html">See Luxury</a>.',
    ],
    [
      /pet|hair|stain|shampoo/,
      "Pet hair and stains: Car Baptism includes carpet and seat shampoo. Mention it in your booking notes and we will plan for it.",
    ],
  ];
  const ask = (q) => {
    say(q, "u");
    const m = KB.find((k) => k[0].test(q.toLowerCase()));
    setTimeout(
      () =>
        say(
          m
            ? m[1]
            : 'I am not sure about that one. Call or text <a href="tel:' +
                P +
                '">' +
                P +
                "</a> and we will answer fast.",
          "b",
        ),
      350,
    );
  };
  if (bot) {
    $(".chat").addEventListener("click", () => {
      bot.classList.toggle("on");
      if (!log.children.length)
        say(
          "Hi, I am the Dorsey Detailing assistant. Ask about pricing, booking, timing or where we work.",
          "b",
        );
    });
    $(".x", bot).addEventListener("click", () =>
      bot.classList.remove("on"),
    );
    $$(".qr button", bot).forEach((b) =>
      b.addEventListener("click", () => ask(b.textContent)),
    );
    $("form", bot).addEventListener("submit", (e) => {
      e.preventDefault();
      const i = $("input", e.target);
      if (i.value.trim()) ask(i.value.trim());
      i.value = "";
    });
  }
  /* booking + quote */
  const f = $("#bookForm");
  if (f) {
    const C = window.DD_CONFIG,
      fmt = (n) => "$" + n.toFixed(2).replace(".00", "");
    const sv = $("#svcList"),
      vh = $("#vehicle");
    Object.entries(C.services).forEach(([k, s], i) =>
      sv.insertAdjacentHTML(
        "beforeend",
        `<label class="opt"><span><input type="radio" name="service" value="${k}" ${i == 2 ? "checked" : ""}>${s.name}<small>${s.hours}</small></span><b>${fmt(s.price)}</b></label>`,
      ),
    );
    Object.entries(C.vehicles).forEach(([k, v]) =>
      vh.insertAdjacentHTML(
        "beforeend",
        `<option value="${k}">${v[0]}${v[1] ? " (+$" + v[1] + ")" : ""}</option>`,
      ),
    );
    const pre = new URLSearchParams(location.search).get(
      "service",
    );
    if (pre && C.services[pre])
      $(`input[value=${pre}]`, sv).checked = true;
    const d = $("#date");
    d.min = new Date(
      Date.now() - new Date().getTimezoneOffset() * 6e4,
    )
      .toISOString()
      .slice(0, 10);
    const calc = () => {
      const k = f.service.value,
        s = C.services[k],
        v = C.vehicles[vh.value];
      const tot = s.price + v[1];
      $("#qBody").innerHTML =
        `<div class="qline"><span>${s.name}</span><b>${fmt(s.price)}</b></div><div class="qline"><span>${v[0]}</span><b>${v[1] ? "+" + fmt(v[1]) : "Included"}</b></div><div class="qline"><span>Time needed</span><b>${s.hours}</b></div><div class="qline"><span>Travel to you</span><b>Included</b></div>`;
      $("#qTot").textContent = fmt(tot);
      return { k, s, v, tot };
    };
    f.addEventListener("input", calc);
    calc();
    const send = async (to, name, p) => {
      const E = C.emailjs;
      const r = await fetch(
        "https://api.emailjs.com/api/v1.0/email/send",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            service_id: E.serviceId,
            template_id: E.templateId,
            user_id: E.publicKey,
            template_params: {
              ...p,
              to_email: to,
              to_name: name,
            },
          }),
        },
      );
      if (!r.ok) throw new Error(await r.text());
    };
    f.addEventListener("submit", async (e) => {
      e.preventDefault();
      const q = calc(),
        m = $("#msg"),
        b = $("button[type=submit]", f);
      const id =
        "DD-" + Date.now().toString(36).toUpperCase();
      const p = {
        quote_id: id,
        service: q.s.name,
        vehicle: q.v[0],
        vehicle_note: $("#make").value,
        price: fmt(q.tot),
        duration: q.s.hours,
        date: f.date.value,
        time: f.time.value,
        address: f.address.value,
        phone: f.phone.value,
        customer_email: f.email.value,
        customer_name: f.name.value,
        notes: f.notes.value || "None",
        subject:
          "Your Dorsey Detailing quote " +
          id +
          " - " +
          fmt(q.tot),
      };
      p.message = `Quote ${id}\nService: ${p.service}\nVehicle: ${p.vehicle} ${p.vehicle_note}\nTotal: ${p.price}\nDuration: ${p.duration}\nDate: ${p.date} at ${p.time}\nLocation: ${p.address}\nPhone: ${p.phone}\nNotes: ${p.notes}\n\nWe will confirm your appointment shortly. Questions? Call or text ${C.phone}.`;
      b.disabled = true;
      b.textContent = "Sending...";
      m.className = "msg";
      try {
        if (!C.emailjs.publicKey)
          throw new Error("not-configured");
        await send(f.email.value, f.name.value, p);
        await send(C.ownerEmail, "Dorsey Detailing", {
          ...p,
          subject:
            "NEW BOOKING " +
            id +
            " from " +
            f.name.value +
            " - " +
            fmt(q.tot),
        });
        m.className = "msg ok";
        m.innerHTML = `<b>Booked, ${f.name.value.split(" ")[0]}.</b> Your quote ${id} (${fmt(q.tot)}) was emailed to ${f.email.value}. We will confirm your time shortly.`;
        f.reset();
        calc();
      } catch (err) {
        m.className = "msg err";
        m.innerHTML =
          err.message === "not-configured"
            ? `<b>Email is not connected yet.</b> Your quote is ${fmt(q.tot)}. <a href="mailto:${C.ownerEmail}?subject=${encodeURIComponent(p.subject)}&body=${encodeURIComponent(p.message)}">Send this booking by email</a> or call ${C.phone}.`
            : `<b>The quote email did not send.</b> Please call or text ${C.phone} to confirm your booking.`;
      }
      b.disabled = false;
      b.textContent = "Book and email my quote";
    });
  }
})();
