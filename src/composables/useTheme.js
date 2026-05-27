import { ref } from "vue";

export function useTheme() {
  const dark = ref(false);

  function setTheme(value) {
    dark.value = value;
    document.documentElement.classList.toggle("dark", value);
    window.localStorage.setItem("theme", value ? "dark" : "light");
  }

  function initTheme() {
    const saved = window.localStorage.getItem("theme");
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    setTheme(saved ? saved === "dark" : prefersDark);
  }

  return { dark, setTheme, initTheme };
}