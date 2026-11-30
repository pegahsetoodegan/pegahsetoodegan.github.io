/* Reveal existing project images. Missing files keep their gray placeholders. */
function revealImage(image) {
    const show = () => { if (image.naturalWidth > 0) image.hidden = false; };
    image.addEventListener("load", show);
    if (image.complete) show();
}

const projectCards = [...document.querySelectorAll(".project-card")];
projectCards.forEach(card => {
    const image = card.querySelector(".project-image img");
    if (image) revealImage(image);
});

/* Build the moving strip from the same nine project cards. */
const marqueeTrack = document.getElementById("marqueeTrack");
const marqueeToggle = document.getElementById("marqueeToggle");
const marqueeSection = document.querySelector(".work-marquee");

if (marqueeTrack && marqueeSection && projectCards.length > 0) {
    function makeGroup(duplicate) {
        const group = document.createElement("div");
        group.className = "marquee-group";
        if (duplicate) group.setAttribute("aria-hidden", "true");

        projectCards.forEach(card => {
            const preview = card.querySelector(".project-image");
            if (!preview) return;
            const link = document.createElement("a");
            link.className = "marquee-card";
            link.href = card.querySelector(".project-link")?.getAttribute("href") || "#" + card.id;
            const title = card.querySelector("h3")?.textContent.trim();
            const label = card.querySelector(".placeholder-label")?.textContent.trim();
            link.setAttribute("aria-label", title && title !== "Project title" ? title : label || "View project");
            if (duplicate) link.tabIndex = -1;
            const copy = preview.cloneNode(true);
            const image = copy.querySelector("img");
            if (image) revealImage(image);
            link.appendChild(copy);
            group.appendChild(link);
        });
        return group;
    }
    marqueeTrack.append(makeGroup(false), makeGroup(true));
    marqueeSection.hidden = false;
    marqueeTrack.classList.add("is-moving");

    if (marqueeToggle) {
        marqueeToggle.addEventListener("click", () => {
            const paused = marqueeTrack.classList.toggle("is-paused");
            marqueeToggle.textContent = paused ? "Play" : "Pause";
        });
    }
}