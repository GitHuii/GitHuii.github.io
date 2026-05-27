import { computed, onBeforeUnmount, onMounted, ref } from "vue";
import { navItems } from "../data/portfolio";

export function useScrollObserver() {
  const activeSection = ref("hero");

  const navIds = computed(() => [
    "hero",
    ...navItems.map((item) => item.href.replace("#", "")),
  ]);

  let sectionObserver;
  let revealObserver;

  function initObservers() {
    sectionObserver = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible?.target?.id) {
          activeSection.value = visible.target.id;
        }
      },
      { rootMargin: "-35% 0px -55% 0px", threshold: [0.1, 0.35, 0.6] }
    );

    navIds.value.forEach((id) => {
      const el = document.getElementById(id);
      if (el) sectionObserver.observe(el);
    });

    revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.16 }
    );

    document
      .querySelectorAll(".reveal")
      .forEach((el) => revealObserver.observe(el));
  }

  onMounted(initObservers);

  onBeforeUnmount(() => {
    sectionObserver?.disconnect();
    revealObserver?.disconnect();
  });

  return { activeSection, navIds };
}