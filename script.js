(() => {
  const stage = document.getElementById("stage");
  const carriage = document.getElementById("carriage");
  const rod = document.getElementById("rod");
  const gripHead = document.getElementById("grip-head");
  const units = Array.from(document.querySelectorAll(".container-unit"));

  // Balanced 8-container pile coordinates (clears bottom edge & PICK A CONTAINER pill cleanly)
  const DESKTOP_PILE = [
    { x: 0.38, y: 0.65, rx: -14, ry: -20, rz: 4 },
    { x: 0.14, y: 0.82, rx: -15, ry: 24, rz: 9 },
    { x: 0.38, y: 0.83, rx: -12, ry: -18, rz: -6 },
    { x: 0.62, y: 0.83, rx: -13, ry: 20, rz: 7 },
    { x: 0.86, y: 0.82, rx: -15, ry: -24, rz: -9 },
    { x: 0.62, y: 0.65, rx: -14, ry: 22, rz: -6 },
    { x: 0.85, y: 0.66, rx: -14, ry: -24, rz: 9 },
    { x: 0.15, y: 0.66, rx: -14, ry: 24, rz: -9 }
  ];

  // Balanced 8-container pile coordinates (phone: 2 + 3 + 3 rows)
  const PHONE_PILE = [
    { x: 0.32, y: 0.64, rx: -14, ry: -20, rz: 5 },
    { x: 0.18, y: 0.91, rx: -16, ry: 24, rz: 12 },
    { x: 0.50, y: 0.92, rx: -12, ry: -18, rz: -8 },
    { x: 0.50, y: 0.79, rx: -14, ry: -18, rz: 6 },
    { x: 0.82, y: 0.91, rx: -15, ry: -22, rz: 10 },
    { x: 0.69, y: 0.64, rx: -14, ry: 22, rz: -6 },
    { x: 0.82, y: 0.77, rx: -15, ry: -24, rz: 12 },
    { x: 0.18, y: 0.78, rx: -15, ry: 24, rz: -10 }
  ];

  const reducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const wait = (ms) => new Promise((r) => setTimeout(r, reducedMotion() ? 10 : ms));

  let heldIndex = null;
  let busy = false;
  let queuedIndex = null;

  function getMetrics() {
    const rect = stage.getBoundingClientRect();
    const isPhone = window.innerWidth <= 700;
    const isTablet = !isPhone && window.innerWidth <= 960;
    const baseW = isPhone
      ? Math.min(170, rect.width * 0.38)
      : Math.max(190, Math.min(310, rect.width * 0.20));
    const baseH = baseW * (isPhone ? 0.64 : 0.46);
    const baseD = baseW * (isPhone ? 0.56 : 0.40);
    const liftMult = isPhone ? 2.4 : (isTablet ? 2.35 : 1.95);

    // Cap lifted width so it never overflows stage width
    const maxLiftedW = rect.width - (isPhone ? 28 : 96);
    const liftedW = Math.min(baseW * liftMult, maxLiftedW);
    const liftedScale = liftedW / baseW;
    const liftedH = baseH * liftedScale;
    const liftedD = baseD * liftedScale;

    const liftedX = rect.width * 0.5;
    const liftedY = isPhone
      ? Math.max(110 + liftedH * 0.5, rect.height * 0.28)
      : Math.max(112 + liftedH * 0.5, rect.height * 0.29);

    return { rect, isPhone, baseW, baseH, baseD, liftedW, liftedH, liftedD, liftedX, liftedY };
  }

  function pilePos(idx, m) {
    const spec = (m.isPhone ? PHONE_PILE : DESKTOP_PILE)[idx];
    return {
      x: spec.x * m.rect.width,
      y: spec.y * m.rect.height,
      rx: spec.rx,
      ry: spec.ry,
      rz: spec.rz,
      zIndex: Math.round(spec.y * 100)
    };
  }

  function applyBoxVars(unit, { w, h, d, x, y, rx, ry, rz, dur = 0.85, zIndex }) {
    unit.style.setProperty("--move-dur", `${reducedMotion() ? 0 : dur}s`);
    unit.style.setProperty("--w", `${w}px`);
    unit.style.setProperty("--h", `${h}px`);
    unit.style.setProperty("--d", `${d}px`);
    unit.style.setProperty("--x", `${x}px`);
    unit.style.setProperty("--y", `${y}px`);
    unit.style.setProperty("--rx", `${rx}deg`);
    unit.style.setProperty("--ry", `${ry}deg`);
    unit.style.setProperty("--rz", `${rz}deg`);
    if (zIndex !== undefined) unit.style.zIndex = String(zIndex);
  }

  function setClaw({ x, rodH, spanW, open, xDur = 0.75, rodDur = 0.56, spanDur = 0.75 }) {
    if (x !== undefined) {
      carriage.style.setProperty("--claw-x-dur", `${reducedMotion() ? 0 : xDur}s`);
      carriage.style.setProperty("--claw-x", `${x}px`);
    }
    if (rodH !== undefined) {
      rod.style.setProperty("--rod-dur", `${reducedMotion() ? 0 : rodDur}s`);
      rod.style.setProperty("--rod-h", `${Math.max(18, rodH)}px`);
    }
    if (spanW !== undefined) {
      gripHead.style.setProperty("--span-dur", `${reducedMotion() ? 0 : spanDur}s`);
      gripHead.style.setProperty("--arm-span", `${(spanW * 1.075) / 2}px`);
    }
    if (open !== undefined) {
      gripHead.classList.toggle("open", open);
    }
  }

  // Rod height needed so grip head sits cleanly on container top edge
  function rodHeightForTop(boxTopY) {
    return Math.max(16, boxTopY - 94);
  }

  function layoutAll(instant = false) {
    const m = getMetrics();
    units.forEach((unit, idx) => {
      if (idx === heldIndex) {
        unit.classList.remove("in-pile");
        applyBoxVars(unit, {
          w: m.liftedW,
          h: m.liftedH,
          d: m.liftedD,
          x: m.liftedX,
          y: m.liftedY,
          rx: -7,
          ry: -11,
          rz: 0,
          dur: instant ? 0 : 0.35,
          zIndex: 250
        });
        setClaw({
          x: m.liftedX,
          rodH: rodHeightForTop(m.liftedY - m.liftedH / 2),
          spanW: m.liftedW,
          open: false,
          xDur: instant ? 0 : 0.35,
          rodDur: instant ? 0 : 0.35,
          spanDur: instant ? 0 : 0.35
        });
      } else {
        const p = pilePos(idx, m);
        unit.classList.add("in-pile");
        applyBoxVars(unit, {
          w: m.baseW,
          h: m.baseH,
          d: m.baseD,
          ...p,
          dur: instant ? 0 : 0.35
        });
      }
    });

    if (heldIndex === null) {
      setClaw({
        x: m.rect.width * 0.5,
        rodH: 40,
        spanW: m.baseW,
        open: true,
        xDur: 0,
        rodDur: 0,
        spanDur: 0
      });
    }
  }

  async function runPick(targetIndex) {
    if (targetIndex < 0 || targetIndex >= units.length) return;
    if (targetIndex === heldIndex && !busy) return;
    if (busy) {
      queuedIndex = targetIndex;
      return;
    }

    busy = true;
    const m = getMetrics();

    // Step 1: If already holding a container, close doors, lower back to pile, release
    if (heldIndex !== null) {
      const prevUnit = units[heldIndex];
      const prevInner = prevUnit.querySelector(".inner-content");
      if (prevInner) prevInner.inert = true;

      prevUnit.classList.add("is-closing");
      prevUnit.classList.remove("is-open");
      await wait(450);
      prevUnit.classList.remove("is-closing");

      const prevPile = pilePos(heldIndex, m);
      applyBoxVars(prevUnit, {
        w: m.baseW,
        h: m.baseH,
        d: m.baseD,
        ...prevPile,
        dur: 0.85,
        zIndex: 240
      });
      setClaw({
        x: prevPile.x,
        rodH: rodHeightForTop(prevPile.y - m.baseH / 2),
        spanW: m.baseW,
        xDur: 0.85,
        rodDur: 0.85,
        spanDur: 0.85
      });
      await wait(850);

      prevUnit.style.zIndex = String(prevPile.zIndex);
      prevUnit.classList.add("in-pile");
      setClaw({ open: true });
      await wait(200);
      heldIndex = null;
    }

    // Step 2: Travel along rail to above chosen container (0.75s), fingers open
    const targetUnit = units[targetIndex];
    const targetPile = pilePos(targetIndex, m);
    setClaw({
      x: targetPile.x,
      rodH: 38,
      spanW: m.baseW,
      open: true,
      xDur: 0.75,
      rodDur: 0.45,
      spanDur: 0.45
    });
    await wait(750);

    // Step 3: Drop down onto container (0.56s)
    setClaw({
      rodH: rodHeightForTop(targetPile.y - m.baseH / 2),
      rodDur: 0.56
    });
    await wait(560);

    // Step 4: Fingers close and grip (0.24s)
    setClaw({ open: false });
    await wait(240);

    // Step 5: Lift to top centre (0.95s), straighten tilt, grow real @property dimensions
    heldIndex = targetIndex;
    targetUnit.classList.remove("in-pile");
    applyBoxVars(targetUnit, {
      w: m.liftedW,
      h: m.liftedH,
      d: m.liftedD,
      x: m.liftedX,
      y: m.liftedY,
      rx: -7,
      ry: -11,
      rz: 0,
      dur: 0.95,
      zIndex: 250
    });
    setClaw({
      x: m.liftedX,
      rodH: rodHeightForTop(m.liftedY - m.liftedH / 2),
      spanW: m.liftedW,
      xDur: 0.95,
      rodDur: 0.95,
      spanDur: 0.95
    });
    await wait(950);

    // Step 6: Swing doors open (-122deg / +122deg, 0.75s), fade in content
    const inner = targetUnit.querySelector(".inner-content");
    if (inner) inner.inert = false;
    targetUnit.classList.add("is-open");
    await wait(750);

    // Step 7: Move keyboard focus to content heading
    const heading = targetUnit.querySelector(".in-heading");
    if (heading) heading.focus({ preventScroll: true });

    busy = false;
    if (queuedIndex !== null && queuedIndex !== heldIndex) {
      const next = queuedIndex;
      queuedIndex = null;
      runPick(next);
    } else {
      queuedIndex = null;
    }
  }

  // Delegated [data-pick] listener covers container fronts, nav links, and WHAT / I DO hub buttons
  document.addEventListener("click", (e) => {
    const trigger = e.target.closest("[data-pick]");
    if (!trigger) return;
    const idx = parseInt(trigger.dataset.pick, 10);
    if (!Number.isNaN(idx)) runPick(idx);
  });

  // Working Copy Email button inside SAY / HELLO container
  const copyBtn = document.getElementById("copy-email-btn");
  if (copyBtn) {
    let copyTimer = null;
    copyBtn.addEventListener("click", async () => {
      const email = copyBtn.dataset.copy || "roshankishore91@gmail.com";
      let copied = false;
      try {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          await navigator.clipboard.writeText(email);
          copied = true;
        }
      } catch (_) {
        copied = false;
      }
      if (!copied) {
        const ta = document.createElement("textarea");
        ta.value = email;
        ta.setAttribute("readonly", "");
        ta.style.position = "fixed";
        ta.style.opacity = "0";
        document.body.appendChild(ta);
        ta.select();
        try {
          document.execCommand("copy");
        } catch (_) {
          // Ignore clipboard errors in restricted environments
        }
        document.body.removeChild(ta);
      }
      copyBtn.textContent = "Copied ✓";
      clearTimeout(copyTimer);
      copyTimer = setTimeout(() => {
        copyBtn.textContent = "Copy Email";
      }, 2000);
    });
  }

  // Escape brings back container 0 (GROWTH / DEPOT)
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") runPick(0);
  });

  // Recalculate all sizes & positions on resize
  let resizeTimer = null;
  window.addEventListener("resize", () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => layoutAll(true), 60);
  });

  // Initial layout + auto-pick container 0 after 0.5s
  layoutAll(true);
  setTimeout(() => runPick(0), reducedMotion() ? 20 : 500);
})();
