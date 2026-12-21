function setupNavWalker() {
  const walker = document.querySelector(".nav-walker");
  const nav = document.querySelector(".main-nav");
  if (!walker || !nav || walker.dataset.ready) return;
  walker.dataset.ready = "true";
  let direction = 1;
  const speed = 42;
  const move = () => {
    const minLeft = nav.clientWidth * 0.5;
    const maxLeft = Math.max(minLeft, nav.clientWidth - walker.offsetWidth - 10);
    const currentLeft = parseFloat(walker.dataset.left || String(minLeft));
    const nextLeft = direction > 0 ? maxLeft : minLeft;
    const duration = Math.max(900, (Math.abs(nextLeft - currentLeft) / speed) * 1000);
    const cycles = Math.max(1, Math.round(duration / 720));
    walker.style.transitionDuration = `${duration}ms`;
    walker.style.animationDuration = `${duration / cycles}ms`;
    walker.style.transform = `translateX(-50%) scaleX(${direction > 0 ? "1" : "-1"})`;
    walker.classList.add("is-walking");
    walker.style.left = `${nextLeft}px`;
    walker.dataset.left = String(nextLeft);
  };
  walker.addEventListener("transitionend", (event) => {
    if (event.propertyName !== "left") return;
    walker.classList.remove("is-walking");
    direction *= -1;
    window.setTimeout(move, 1200);
  });
  window.setTimeout(move, 500);
}

setupNavWalker();
