(() => {
  const videoLinks = Array.from(document.querySelectorAll(".mastermind-story-media[href*='youtube.com/watch']"));
  if (!videoLinks.length) return;

  const modal = document.createElement("div");
  modal.className = "testimonial-video-modal";
  modal.hidden = true;
  modal.innerHTML = `
    <button class="testimonial-video-modal-backdrop" type="button" aria-label="Close testimonial video"></button>
    <div class="testimonial-video-modal-dialog" role="dialog" aria-modal="true" aria-label="Recorded testimonial">
      <button class="testimonial-video-modal-close" type="button" aria-label="Close testimonial video">×</button>
      <div class="testimonial-video-modal-frame"></div>
    </div>`;
  document.body.appendChild(modal);

  const frame = modal.querySelector(".testimonial-video-modal-frame");
  const closeButton = modal.querySelector(".testimonial-video-modal-close");
  const backdrop = modal.querySelector(".testimonial-video-modal-backdrop");
  let opener = null;

  const closeModal = () => {
    modal.hidden = true;
    frame.replaceChildren();
    document.body.classList.remove("testimonial-modal-open");
    if (opener) opener.focus();
    opener = null;
  };

  const openModal = (link) => {
    const videoId = link.dataset.testimonialVideo;
    if (!videoId || !/^[\w-]{6,20}$/.test(videoId)) return;

    opener = link;
    const iframe = document.createElement("iframe");
    iframe.src = `https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&rel=0&modestbranding=1`;
    iframe.title = link.getAttribute("aria-label") || "Recorded testimonial";
    iframe.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";
    iframe.allowFullscreen = true;
    frame.replaceChildren(iframe);
    modal.hidden = false;
    document.body.classList.add("testimonial-modal-open");
    closeButton.focus();
  };

  videoLinks.forEach((link) => {
    const sourceUrl = new URL(link.href);
    link.dataset.testimonialVideo = sourceUrl.searchParams.get("v") || "";
    link.href = "#testimonial-video";
    link.removeAttribute("target");
    link.removeAttribute("rel");
    link.addEventListener("click", (event) => {
      event.preventDefault();
      openModal(link);
    });
  });

  closeButton.addEventListener("click", closeModal);
  backdrop.addEventListener("click", closeModal);
  document.addEventListener("keydown", (event) => {
    if (modal.hidden) return;
    if (event.key === "Escape") closeModal();
    if (event.key === "Tab") {
      event.preventDefault();
      closeButton.focus();
    }
  });
})();
