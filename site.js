const legacyPages = {"skills": "projects", "work": "projects", "guard": "projects", "diffusion": "projects", "lunar": "projects", "trash": "projects", "local": "projects", "source": "contributions", "sound": "contributions", "terraform": "contributions", "dask": "contributions", "rpi": "background", "experience": "background", "handshake": "background", "aortem": "background", "research": "background", "games": "outside", "mehr": "outside"};
const destination = legacyPages[location.hash.slice(1)];
if (destination && /(?:\/|\/index\.html)$/.test(location.pathname)) location.replace(destination + ".html" + location.hash);
function showLinkedProject() {
  const target = document.getElementById(location.hash.slice(1));
  if (target instanceof HTMLDetailsElement) {
    target.open = true;
    target.scrollIntoView({block: "start"});
  }
}
window.addEventListener("hashchange", showLinkedProject);
showLinkedProject();
if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (entry.isIntersecting) {
        entry.target.classList.add("seen");
        observer.unobserve(entry.target);
      }
    }
  });
  document.querySelectorAll(".sectiontitle").forEach(title => observer.observe(title));
}
