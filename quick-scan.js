const quickScan = document.querySelector(".scan-list");

if (quickScan) {
  quickScan.querySelectorAll("li").forEach((card) => {
    let startX = 0;
    let startY = 0;
    let offsetX = 0;
    let offsetY = 0;

    card.addEventListener("pointerdown", (event) => {
      card.setPointerCapture(event.pointerId);
      card.classList.add("is-dragging");
      startX = event.clientX;
      startY = event.clientY;
      offsetX = parseFloat(card.dataset.dragX || "0");
      offsetY = parseFloat(card.dataset.dragY || "0");
    });

    card.addEventListener("pointermove", (event) => {
      if (!card.hasPointerCapture(event.pointerId)) return;
      const nextX = offsetX + event.clientX - startX;
      const nextY = offsetY + event.clientY - startY;
      const tilt = Math.max(-4, Math.min(4, (event.clientX - startX) / 18));
      card.dataset.dragX = String(nextX);
      card.dataset.dragY = String(nextY);
      card.style.setProperty("--drag-x", `${nextX}px`);
      card.style.setProperty("--drag-y", `${nextY}px`);
      card.style.setProperty("--drag-tilt", `${tilt}deg`);
    });

    card.addEventListener("pointerup", (event) => {
      card.releasePointerCapture(event.pointerId);
      card.classList.remove("is-dragging");
      card.style.setProperty("--drag-tilt", "0deg");
    });
  });
}
