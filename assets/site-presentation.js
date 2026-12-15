// Keep the original full-size link usable when JavaScript is unavailable.
const viewer = document.querySelector("#zoom");
const caption = viewer.querySelector("#caption");
const photo = viewer.querySelector("img");
const original = viewer.querySelector("a");
if (typeof viewer.showModal === "function") {
  document.querySelectorAll(".content a[href]").forEach((link) => {
    if (!/\.(png|jpg|svg)$/i.test(new URL(link.href).pathname)) return;
    link.addEventListener("click", (event) => {
      if (event.ctrlKey || event.shiftKey || event.altKey || event.metaKey)
        return;
      event.preventDefault();
      caption.textContent =
        link.querySelector("img")?.alt ||
        link.closest("figure,section")?.querySelector("h3")?.textContent ||
        link.textContent;
      photo.alt = caption.textContent;
      photo.src = original.href = link.href;
      viewer.showModal();
    });
  });
  viewer
    .querySelector("button")
    .addEventListener("click", () => viewer.close());
  viewer.addEventListener("click", (event) => {
    if (event.target === viewer) viewer.close();
  });
}
