function setupNavWalker() {
  const walker = document.querySelector(".nav-walker");
  const poster = document.querySelector(".nav-walker-poster");
  const nav = document.querySelector(".main-nav");
  const resumeLink = document.querySelector('[data-resume-download]');
  if (!walker || !poster || !nav || walker.dataset.ready) return;
  walker.dataset.ready = "true";
  let direction = 1;
  const speed = 42;
  const move = () => {
    const isDesktop = window.matchMedia("(min-width: 981px)").matches;
    const movementWidth = isDesktop ? window.innerWidth : nav.clientWidth;
    const minLeft = isDesktop ? movementWidth * 0.5 : movementWidth * 0.5;
    const resumeCenter = resumeLink?.getBoundingClientRect().left + resumeLink?.getBoundingClientRect().width / 2;
    const maxLeft = isDesktop && Number.isFinite(resumeCenter)
      ? resumeCenter
      : Math.max(minLeft, movementWidth - walker.offsetWidth - 10);
    const currentLeft = parseFloat(walker.dataset.left || String(minLeft));
    const nextLeft = direction > 0 ? maxLeft : minLeft;
    const duration = Math.max(900, (Math.abs(nextLeft - currentLeft) / speed) * 1000);
    const cycles = Math.max(1, Math.round(duration / 720));
    walker.style.transitionDuration = `${duration}ms`;
    walker.style.animationDuration = `${duration / cycles}ms`;
    walker.classList.remove("is-watching");
    walker.style.top = "";
    poster.style.top = "";
    walker.style.transform = `translateX(-50%) scaleX(${direction > 0 ? "1" : "-1"})`;
    poster.style.left = `${nextLeft}px`;
    poster.classList.remove("is-visible");
    walker.classList.add("is-walking");
    walker.style.left = `${nextLeft}px`;
    walker.dataset.left = String(nextLeft);
  };
  walker.addEventListener("transitionend", (event) => {
    if (event.propertyName !== "left") return;
    const isDesktop = window.matchMedia("(min-width: 981px)").matches;
    walker.classList.remove("is-walking");
    walker.classList.add("is-watching");
    if (isDesktop && resumeLink) {
      const resumeRect = resumeLink.getBoundingClientRect();
      walker.style.top = `${resumeRect.top - walker.offsetHeight - 6}px`;
      poster.style.top = `${resumeRect.top - 2}px`;
    }
    poster.classList.add("is-visible");
    direction *= -1;
    window.setTimeout(move, 6000);
  });
  window.setTimeout(move, 500);
}

setupNavWalker();
