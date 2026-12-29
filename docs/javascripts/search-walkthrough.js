customElements.define("search-walkthrough", class extends HTMLElement {
  connectedCallback() {
    const image = this.querySelector("img");
    const link = this.querySelector("a");
    const [play, still] = this.querySelectorAll("button");
    const preview = image.src;
    const description = image.alt;

    play.hidden = false;
    play.onclick = () => {
      this.observer?.disconnect();
      // A fresh URL restarts the single-play APNG even after it has ended.
      image.src = this.dataset.src + "?play=" + Date.now();
      link.href = this.dataset.src;
      image.alt = "Ripgrep narrows four matches to one. The cursor visits the definition and returns to its citation.";
      play.textContent = "Replay walkthrough";
      still.hidden = false;
    };
    still.onclick = () => {
      image.src = preview;
      link.href = preview;
      image.alt = description;
      play.textContent = "Play walkthrough";
      play.focus({ preventScroll: true });
      still.hidden = true;
    };

    if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
      this.observer = new IntersectionObserver(([entry]) => {
        if (entry.intersectionRatio >= 0.6) play.click();
      }, { threshold: 0.6 });
      this.observer.observe(image);
    }
  }

  disconnectedCallback() {
    this.observer?.disconnect();
  }
});
