const menu = document.querySelector("#menu");
const nextButton = document.querySelector("#next");
const question = document.querySelector("#question");
const reset = document.querySelector("#reset");
const reveal = document.querySelector("#reveal");
const sidebar = document.querySelector("#sidebar");

const results = new Map();
const correctCount = document.querySelector("#correct-count");
const incorrectCount = document.querySelector("#incorrect-count");
const links = [...sidebar.querySelectorAll("a")];
const root = new URL(document.baseURI);
const keyPrefix = `nix-quiz:${root.pathname}:completed:`;

let current = sidebar.querySelector('[aria-current="page"]');
let pending;

nextButton.addEventListener("click", () => visitQuestion(nextQuestion()));

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && !sidebar.hidden) {
    setSidebarOpen(false);
  }
});

menu.addEventListener("click", () => setSidebarOpen(sidebar.hidden));

question.addEventListener("click", (event) => {
  if (event.target.matches('input[name="answer"]')) {
    revealAnswer(event.target.value);
  }
});

question.addEventListener("click", async (event) => {
  const button = event.target.closest(".copy");
  if (!button) return;

  const code = question.querySelector("pre code");
  const path = button.dataset.url;
  const text = path ? new URL(path, root).href : code.textContent;

  try {
    await navigator.clipboard.writeText(text);
    button.classList.add("copied");
    setTimeout(() => button.classList.remove("copied"), 1500);
  } catch {
    if (path) {
      window.prompt("copy this link", text);
    } else {
      window.getSelection().selectAllChildren(code);
    }
  }
});

for (const link of links) {
  link.search = location.search;
  link.addEventListener("click", (event) => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;

    event.preventDefault();
    visitQuestion(link);
  });
}

reset.addEventListener("click", () => {
  for (const link of links) {
    try {
      localStorage.removeItem(keyPrefix + link.dataset.name);
    } catch {}
  }
  results.clear();
  renderProgress();
});

reveal.addEventListener("click", () => {
  revealAnswer("incorrect");
  question.querySelector("#explanation").focus({ preventScroll: true });
});

window.addEventListener("pageshow", (event) => {
  if (event.persisted) {
    loadProgress();
  }
});

window.addEventListener("popstate", () => {
  const link = links.find((link) => link.pathname === location.pathname);
  if (link) visitQuestion(link, { replace: true });
});

window.addEventListener("storage", (event) => {
  if (event.key === null || event.key.startsWith(keyPrefix)) {
    loadProgress();
  }
});

loadProgress();
if (current) {
  if (location.href !== current.href) {
    history.replaceState(null, "", current.href);
  }
  shuffleChoices();
} else {
  visitQuestion(nextQuestion(), { replace: true, keepHomepageMetadata: true });
}

function readResult(name) {
  const result = localStorage.getItem(keyPrefix + name);
  return result === "correct" || result === "incorrect" ? result : null;
}

function loadProgress() {
  try {
    for (const link of links) {
      const name = link.dataset.name;
      const result = readResult(name);
      if (result) {
        results.set(name, result);
      } else {
        results.delete(name);
      }
    }
  } catch {}
  renderProgress();
}

function nextQuestion() {
  const others = links.filter((link) => link !== current);
  if (others.length === 0) return current;

  const unfinished = others.filter((link) => !results.has(link.dataset.name));
  const candidates = unfinished.length > 0 ? unfinished : others;
  const index = Math.floor(Math.random() * candidates.length);
  return candidates[index];
}

function revealAnswer(result) {
  const explanation = question.querySelector("#explanation");
  if (explanation.hidden) {
    explanation.hidden = false;
    reveal.hidden = true;
    reveal.setAttribute("aria-expanded", "true");
    explanation.scrollIntoView({ block: "start" });
  }

  const name = current.dataset.name;
  if (results.has(name)) return;

  try {
    const stored = readResult(name);
    if (stored) {
      result = stored;
    } else {
      localStorage.setItem(keyPrefix + name, result);
    }
  } catch {}
  results.set(name, result);
  renderProgress();
}

function renderProgress() {
  let correct = 0;
  let incorrect = 0;
  for (const link of links) {
    const result = results.get(link.dataset.name);
    if (result === "correct") correct++;
    if (result === "incorrect") incorrect++;
    const status = link.querySelector('[role="img"]');
    status.setAttribute("aria-label", result ?? "incomplete");
  }
  correctCount.textContent = correct;
  incorrectCount.textContent = incorrect;
  reset.disabled = results.size === 0;
  nextButton.textContent = results.size === links.length ? "next (repeat)" : "next";
}

async function visitQuestion(link, { replace = false, keepHomepageMetadata = false } = {}) {
  pending?.abort();
  if (matchMedia("(width <= 36em)").matches) {
    setSidebarOpen(false);
  }

  if (link !== current) {
    const controller = new AbortController();
    pending = controller;
    try {
      const response = await fetch(link.href, { signal: controller.signal });
      if (!response.ok) throw new Error(response.statusText);

      const html = await response.text();
      if (controller.signal.aborted) return;

      const page = new DOMParser().parseFromString(html, "text/html");
      const next = page.querySelector("#question");
      question.replaceChildren(...next.childNodes);
      if (!keepHomepageMetadata) {
        question.removeAttribute("data-nosnippet");
        for (const selector of [
          "title",
          'link[rel="canonical"]',
          'meta[property="og:title"]',
          'meta[property="og:url"]',
        ]) {
          document.head.querySelector(selector).replaceWith(page.head.querySelector(selector));
        }
      }
    } catch {
      if (!controller.signal.aborted) {
        location.assign(link.href);
      }
      return;
    }

    current?.removeAttribute("aria-current");
    current = link;
    current.setAttribute("aria-current", "page");
    shuffleChoices();
    reveal.hidden = false;
    reveal.setAttribute("aria-expanded", "false");
  }

  if (location.href !== link.href) {
    if (replace) {
      history.replaceState(null, "", link.href);
    } else {
      history.pushState(null, "", link.href);
    }
  }
  window.scrollTo(0, 0);
}

function setSidebarOpen(open) {
  sidebar.hidden = !open;
  menu.setAttribute("aria-expanded", open);
  menu.setAttribute("aria-label", open ? "collapse sidebar" : "expand sidebar");
}

function shuffleChoices() {
  const fieldset = question.querySelector("fieldset");
  const choices = [...fieldset.querySelectorAll("label")];
  for (let last = choices.length - 1; last > 0; last--) {
    const pick = Math.floor(Math.random() * (last + 1));
    [choices[last], choices[pick]] = [choices[pick], choices[last]];
  }

  choices.forEach((label, index) => {
    const letter = String.fromCharCode("a".charCodeAt(0) + index);
    label.querySelector(".letter").textContent = letter + ".";
  });
  fieldset.append(...choices);
}
