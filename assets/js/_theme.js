(function() {
    "use strict";

    const getCachedTheme = () => {
      const cachedTheme = localStorage.getItem("color-scheme");
      const preferDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
      return cachedTheme || (preferDark ? "dark" : "light")
    };

    document.documentElement.setAttribute("color-scheme", getCachedTheme());

    window.addEventListener("DOMContentLoaded", () => {
      requestAnimationFrame(() => document.body.classList.remove("notransition"))
      document.getElementById("theme-switcher").addEventListener("click", e => {
        e.preventDefault();
        const state = getCachedTheme() === "light" ? "dark" : "light";
        document.documentElement.setAttribute("color-scheme", state);
        localStorage.setItem("color-scheme", state);
      });

      document.querySelectorAll("pre > code").forEach(code => {
        const pre = code.parentElement;
        const button = document.createElement("button");
        button.className = "code-copy-button";
        button.type = "button";
        button.textContent = "Copy";
        button.setAttribute("aria-label", "Copy code to clipboard");

        button.addEventListener("click", async () => {
          try {
            if (navigator.clipboard?.writeText) {
              await navigator.clipboard.writeText(code.textContent);
            } else {
              const textarea = document.createElement("textarea");
              textarea.value = code.textContent;
              textarea.setAttribute("readonly", "");
              textarea.style.position = "fixed";
              textarea.style.opacity = "0";
              document.body.append(textarea);
              textarea.select();
              const copied = document.execCommand("copy");
              textarea.remove();
              if (!copied) throw new Error("Clipboard copy failed");
            }
            button.textContent = "Copied!";
          } catch {
            button.textContent = "Copy failed";
          }
          window.setTimeout(() => {
            button.textContent = "Copy";
          }, 1500);
        });

        pre.append(button);
      });
    });
})();
