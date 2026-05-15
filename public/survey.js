const schema = window.SURVEY_SCHEMA;
const i18n = window.SurveyI18n;

let currentLanguage = i18n.languageFromUrl();
let formState = {};
let currentPageIndex = 0;

const landingView = document.getElementById("landingView");
const surveyView = document.getElementById("surveyView");
const successView = document.getElementById("successView");
const startButton = document.getElementById("startButton");
const landingQrImage = document.getElementById("landingQrImage");
const landingQrUrl = document.getElementById("landingQrUrl");
const formRoot = document.getElementById("formRoot");
const surveyForm = document.getElementById("surveyForm");
const sectionNav = document.getElementById("sectionNav");
const progressText = document.getElementById("progressText");
const progressBar = document.getElementById("progressBar");
const formMessage = document.getElementById("formMessage");
const prevButton = document.getElementById("prevButton");
const nextButton = document.getElementById("nextButton");
const submitButton = document.getElementById("submitButton");

const pageSectionIds = {
  basic: "basic",
  usage: "usage"
};

const speechLocales = {
  zh: "zh-CN",
  ja: "ja-JP",
  en: "en-US",
  ko: "ko-KR"
};

function optionValue(option) {
  return typeof option === "string" ? option : option.label;
}

function optionPlaceholder(option) {
  return typeof option === "string" ? "" : option.placeholder || "";
}

function isOtherOption(option) {
  return typeof option !== "string" && option.other;
}

function allQuestions() {
  return schema.sections.flatMap(section => section.questions.map(question => ({ section, question })));
}

function selectedPlatformValues() {
  return formState[schema.platformQuestionId]?.values || [];
}

function selectedValue(questionId) {
  return formState[questionId]?.value || "";
}

function isQuestionVisible(section, question) {
  if (section.platform && !selectedPlatformValues().includes(section.platform)) return false;
  if (question.showWhen) return selectedValue(question.showWhen.questionId) === question.showWhen.equals;
  return true;
}

function isSectionVisible(section) {
  if (section.platform && !selectedPlatformValues().includes(section.platform)) return false;
  return section.questions.some(question => isQuestionVisible(section, question));
}

function visiblePages() {
  const fixed = schema.sections.filter(section => section.id === pageSectionIds.basic || section.id === pageSectionIds.usage);
  const selectedPlatforms = schema.sections.filter(section => section.platform && isSectionVisible(section));
  const remaining = schema.sections.filter(section => !section.platform && section.id !== pageSectionIds.basic && section.id !== pageSectionIds.usage);
  return [...fixed, ...selectedPlatforms, ...remaining];
}

function currentPage() {
  const pages = visiblePages();
  if (currentPageIndex >= pages.length) currentPageIndex = Math.max(0, pages.length - 1);
  return pages[currentPageIndex];
}

function setUiText() {
  const langMeta = i18n.languages.find(item => item.code === currentLanguage) || i18n.languages[0];
  document.documentElement.lang = langMeta.htmlLang;
  document.title = i18n.text(schema.title, currentLanguage);
  document.querySelectorAll("[data-ui]").forEach(element => {
    const key = element.dataset.ui;
    if (key === "title") element.textContent = i18n.text(schema.title, currentLanguage);
    else if (key === "subtitle") element.textContent = i18n.text(schema.subtitle, currentLanguage);
    else element.textContent = i18n.uiText(key, currentLanguage);
  });
}

function renderLanguageSwitches() {
  for (const switcher of [
    document.getElementById("landingLanguageSwitch"),
    document.getElementById("surveyLanguageSwitch")
  ]) {
    if (!switcher) continue;
    switcher.innerHTML = "";
    for (const language of i18n.languages) {
      const button = document.createElement("button");
      button.type = "button";
      button.className = `language-button${language.code === currentLanguage ? " active" : ""}`;
      button.innerHTML = `<strong>${language.short}</strong><span>${language.label}</span>`;
      button.addEventListener("click", () => {
        captureFormState();
        currentLanguage = language.code;
        localStorage.setItem("surveyLanguage", currentLanguage);
        const params = new URLSearchParams(window.location.search);
        params.set("lang", currentLanguage);
        history.replaceState(null, "", `${window.location.pathname}?${params.toString()}`);
        render();
      });
      switcher.appendChild(button);
    }
  }
}

function ensureState(question) {
  if (formState[question.id]) return formState[question.id];
  if (question.type === "checkbox") formState[question.id] = { values: [], otherText: "" };
  else if (question.type === "radio") formState[question.id] = { value: "", otherText: "" };
  else formState[question.id] = { value: "" };
  return formState[question.id];
}

function createOption(question, option, index) {
  const value = optionValue(option);
  const state = ensureState(question);
  const id = `${question.id}_${index}`;
  const label = document.createElement("label");
  label.className = "option-tile";
  label.htmlFor = id;

  const input = document.createElement("input");
  input.id = id;
  input.type = question.type === "checkbox" ? "checkbox" : "radio";
  input.name = question.id;
  input.value = value;
  input.checked = question.type === "checkbox"
    ? state.values.includes(value)
    : state.value === value;

  const mark = document.createElement("span");
  mark.className = "option-mark";

  const text = document.createElement("span");
  text.className = "option-label";
  text.textContent = i18n.text(value, currentLanguage);

  label.append(input, mark, text);

  if (isOtherOption(option)) {
    const otherInput = document.createElement("input");
    otherInput.className = "other-input";
    otherInput.placeholder = i18n.text(optionPlaceholder(option), currentLanguage) || i18n.uiText("otherInput", currentLanguage);
    otherInput.value = state.otherText || "";
    otherInput.disabled = !input.checked;
    otherInput.addEventListener("input", () => {
      ensureState(question).otherText = otherInput.value;
      updateProgress();
    });
    label.appendChild(otherInput);
  }

  return label;
}

function createQuestion(section, question, index) {
  ensureState(question);
  const card = document.createElement("fieldset");
  card.className = "question-card";
  card.dataset.sectionId = section.id;
  card.dataset.questionId = question.id;

  const legend = document.createElement("legend");
  const number = document.createElement("span");
  number.className = "question-number";
  number.textContent = String(index + 1).padStart(2, "0");
  const title = document.createElement("span");
  title.className = "question-title";
  title.textContent = i18n.text(question.text, currentLanguage);
  const tag = document.createElement("span");
  tag.className = `question-tag${question.required ? " required" : ""}`;
  tag.textContent = question.max
    ? i18n.uiText("selectUpTo", currentLanguage, { max: question.max })
    : i18n.uiText(question.required ? "required" : "optional", currentLanguage);
  const speak = document.createElement("button");
  speak.type = "button";
  speak.className = "speak-button";
  speak.title = i18n.uiText("speak", currentLanguage);
  speak.setAttribute("aria-label", i18n.uiText("speak", currentLanguage));
  speak.textContent = ">";
  speak.addEventListener("click", () => speakQuestion(question));
  legend.append(number, title, tag, speak);
  card.appendChild(legend);

  if (question.type === "text" || question.type === "textarea") {
    const input = document.createElement(question.type === "textarea" ? "textarea" : "input");
    input.name = question.id;
    input.className = "text-input";
    input.placeholder = i18n.text(question.placeholder || "", currentLanguage);
    input.value = ensureState(question).value || "";
    if (question.type === "textarea") input.rows = 5;
    input.addEventListener("input", () => {
      formState[question.id] = { value: input.value };
      updateProgress();
    });
    card.appendChild(input);
  } else {
    const options = document.createElement("div");
    options.className = "option-grid";
    question.options.forEach((option, optionIndex) => options.appendChild(createOption(question, option, optionIndex)));
    card.appendChild(options);
  }

  const error = document.createElement("p");
  error.className = "question-error";
  error.hidden = true;
  card.appendChild(error);
  return card;
}

function speakQuestion(question) {
  if (!("speechSynthesis" in window) || !("SpeechSynthesisUtterance" in window)) {
    showMessage(i18n.uiText("speechUnavailable", currentLanguage), "warn");
    return;
  }
  const parts = [i18n.text(question.text, currentLanguage)];
  if (question.options?.length) {
    parts.push(...question.options.map(option => i18n.text(optionValue(option), currentLanguage)));
  }
  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(parts.join(". "));
  utterance.lang = speechLocales[currentLanguage] || "zh-CN";
  utterance.rate = 0.95;
  window.speechSynthesis.speak(utterance);
}

function renderPage() {
  formRoot.innerHTML = "";
  const section = currentPage();
  if (!section) return;

  const sectionElement = document.createElement("section");
  sectionElement.className = "survey-section";
  sectionElement.id = section.id;
  sectionElement.dataset.sectionId = section.id;

  section.questions.forEach((question, index) => {
    if (isQuestionVisible(section, question)) sectionElement.appendChild(createQuestion(section, question, index));
  });
  formRoot.appendChild(sectionElement);
}

function renderNav() {
  const pages = visiblePages();
  if (!sectionNav) return;
  sectionNav.innerHTML = "";
  pages.forEach((section, index) => {
    const navItem = document.createElement("button");
    navItem.type = "button";
    navItem.className = `section-link${index === currentPageIndex ? " active" : ""}`;
    navItem.textContent = i18n.text(section.title, currentLanguage).replace(/^([0-9一二三四五六七八]+[、.]?\s*)/, "");
    navItem.addEventListener("click", () => {
      captureFormState();
      if (index > currentPageIndex && !validateCurrentPage()) return;
      currentPageIndex = index;
      showMessage("");
      render();
    });
    sectionNav.appendChild(navItem);
  });
}

function renderControls() {
  const pages = visiblePages();
  const isFirst = currentPageIndex === 0;
  const isLast = currentPageIndex === pages.length - 1;
  prevButton.classList.toggle("hidden", isFirst);
  nextButton.classList.toggle("hidden", isLast);
  submitButton.classList.toggle("hidden", !isLast);
}

function render() {
  setUiText();
  renderLanguageSwitches();
  if (!surveyView.classList.contains("hidden")) {
    renderPage();
    renderNav();
    renderControls();
    updateProgress();
  }
}

function captureFormState() {
  for (const { question } of allQuestions()) {
    const card = document.querySelector(`[data-question-id="${question.id}"]`);
    if (!card) continue;
    if (question.type === "checkbox") {
      formState[question.id] = {
        values: Array.from(card.querySelectorAll("input[type='checkbox']:checked")).map(input => input.value),
        otherText: card.querySelector(".other-input")?.value || ""
      };
    } else if (question.type === "radio") {
      formState[question.id] = {
        value: card.querySelector("input[type='radio']:checked")?.value || "",
        otherText: card.querySelector(".other-input")?.value || ""
      };
    } else {
      formState[question.id] = { value: card.querySelector(".text-input")?.value || "" };
    }
  }
}

function updateQuestionState(question, card, changedInput) {
  if (question.type === "checkbox") {
    let values = Array.from(card.querySelectorAll("input[type='checkbox']:checked")).map(input => input.value);
    if (question.max && values.length > question.max) {
      changedInput.checked = false;
      values = values.filter(value => value !== changedInput.value);
      showMessage(i18n.uiText("maxReached", currentLanguage, { max: question.max }), "warn");
    }
    card.querySelectorAll(".option-tile").forEach(tile => {
      const checkbox = tile.querySelector("input[type='checkbox']");
      const other = tile.querySelector(".other-input");
      if (other) other.disabled = !checkbox.checked;
    });
    formState[question.id] = {
      values,
      otherText: card.querySelector(".other-input")?.value || ""
    };
  } else if (question.type === "radio") {
    card.querySelectorAll(".option-tile").forEach(tile => {
      const radio = tile.querySelector("input[type='radio']");
      const other = tile.querySelector(".other-input");
      if (other) other.disabled = !radio.checked;
    });
    formState[question.id] = {
      value: card.querySelector("input[type='radio']:checked")?.value || "",
      otherText: card.querySelector(".other-input")?.value || ""
    };
  }
}

function showMessage(message, type = "info") {
  formMessage.textContent = message || "";
  formMessage.dataset.type = type;
}

function isAnswered(section, question) {
  if (!isQuestionVisible(section, question)) return true;
  const answer = formState[question.id];
  if (question.type === "checkbox") {
    if (!answer?.values?.length) return false;
    const otherSelected = question.options.some(option => isOtherOption(option) && answer.values.includes(optionValue(option)));
    return !otherSelected || Boolean(answer.otherText?.trim());
  }
  if (question.type === "radio") {
    if (!answer?.value) return false;
    const otherSelected = question.options.some(option => isOtherOption(option) && answer.value === optionValue(option));
    return !otherSelected || Boolean(answer.otherText?.trim());
  }
  return Boolean(answer?.value?.trim());
}

function validateCurrentPage() {
  const section = currentPage();
  let firstInvalid = null;
  for (const question of section.questions) {
    const card = document.querySelector(`[data-question-id="${question.id}"]`);
    const invalid = question.required && isQuestionVisible(section, question) && !isAnswered(section, question);
    card?.classList.toggle("invalid", invalid);
    const error = card?.querySelector(".question-error");
    if (error) {
      error.textContent = i18n.uiText("incomplete", currentLanguage);
      error.hidden = !invalid;
    }
    if (invalid && !firstInvalid) firstInvalid = card;
  }
  if (firstInvalid) {
    firstInvalid.scrollIntoView({ behavior: "smooth", block: "center" });
    showMessage(i18n.uiText("incomplete", currentLanguage), "error");
    return false;
  }
  return true;
}

function validateAllVisible() {
  for (const section of visiblePages()) {
    for (const question of section.questions) {
      if (question.required && !isAnswered(section, question)) return false;
    }
  }
  return true;
}

function updateProgress() {
  let required = 0;
  let answered = 0;
  for (const section of visiblePages()) {
    for (const question of section.questions) {
      if (!question.required || !isQuestionVisible(section, question)) continue;
      required += 1;
      if (isAnswered(section, question)) answered += 1;
    }
  }
  const percent = required ? Math.round((answered / required) * 100) : 0;
  if (progressText) progressText.textContent = `${percent}%`;
  if (progressBar) progressBar.style.width = `${percent}%`;
}

function answerFromQuestion(section, question) {
  const answer = formState[question.id];
  const translatedQuestion = i18n.text(question.text, currentLanguage);
  if (question.type === "checkbox") {
    const values = answer.values || [];
    const display = values.map(value => {
      const option = question.options.find(item => optionValue(item) === value);
      const base = i18n.text(value, currentLanguage);
      return isOtherOption(option) && answer.otherText?.trim() ? `${base}: ${answer.otherText.trim()}` : base;
    });
    const storedValues = values.map(value => {
      const option = question.options.find(item => optionValue(item) === value);
      return isOtherOption(option) && answer.otherText?.trim() ? `${value}: ${answer.otherText.trim()}` : value;
    });
    return { question: question.text, questionDisplay: translatedQuestion, type: question.type, values: storedValues, display, language: currentLanguage };
  }
  if (question.type === "radio") {
    const option = question.options.find(item => optionValue(item) === answer.value);
    const display = isOtherOption(option) && answer.otherText?.trim()
      ? `${i18n.text(answer.value, currentLanguage)}: ${answer.otherText.trim()}`
      : i18n.text(answer.value, currentLanguage);
    const value = isOtherOption(option) && answer.otherText?.trim() ? `${answer.value}: ${answer.otherText.trim()}` : answer.value;
    return { question: question.text, questionDisplay: translatedQuestion, type: question.type, value, display, language: currentLanguage };
  }
  return {
    question: question.text,
    questionDisplay: translatedQuestion,
    type: question.type,
    value: answer.value.trim(),
    display: answer.value.trim(),
    language: currentLanguage
  };
}

function collectAnswers() {
  const answers = {};
  for (const section of visiblePages()) {
    for (const question of section.questions) {
      if (isQuestionVisible(section, question)) answers[question.id] = answerFromQuestion(section, question);
    }
  }
  return answers;
}

startButton.addEventListener("click", () => {
  landingView.classList.add("hidden");
  surveyView.classList.remove("hidden");
  currentPageIndex = 0;
  render();
  window.scrollTo({ top: 0, behavior: "smooth" });
});

prevButton.addEventListener("click", () => {
  captureFormState();
  currentPageIndex = Math.max(0, currentPageIndex - 1);
  showMessage("");
  render();
  window.scrollTo({ top: 0, behavior: "smooth" });
});

nextButton.addEventListener("click", () => {
  captureFormState();
  if (!validateCurrentPage()) return;
  currentPageIndex = Math.min(visiblePages().length - 1, currentPageIndex + 1);
  showMessage("");
  render();
  window.scrollTo({ top: 0, behavior: "smooth" });
});

surveyForm.addEventListener("change", event => {
  const card = event.target.closest(".question-card");
  if (!card) return;
  const found = allQuestions().find(item => item.question.id === card.dataset.questionId);
  if (!found || (found.question.type !== "checkbox" && found.question.type !== "radio")) return;
  updateQuestionState(found.question, card, event.target);
  if (currentPage().questions.some(question => question.showWhen?.questionId === found.question.id)) {
    render();
    return;
  }
  updateProgress();
});

surveyForm.addEventListener("submit", async event => {
  event.preventDefault();
  captureFormState();
  if (!validateCurrentPage() || !validateAllVisible()) return;
  submitButton.disabled = true;
  showMessage("");
  try {
    const response = await fetch("/api/submissions", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        meta: {
          language: currentLanguage,
          url: window.location.href,
          submittedClientAt: new Date().toISOString()
        },
        answers: collectAnswers()
      })
    });
    if (!response.ok) throw new Error("submit failed");
    surveyView.classList.add("hidden");
    successView.classList.remove("hidden");
    window.scrollTo({ top: 0, behavior: "smooth" });
  } catch {
    submitButton.disabled = false;
    showMessage(i18n.uiText("submitError", currentLanguage), "error");
  }
});

async function loadLandingQr() {
  try {
    const response = await fetch("/api/access-info");
    const info = await response.json();
    const url = info.recommendedUrl || info.publicUrl || window.location.href;
    landingQrUrl.textContent = url;
    landingQrImage.innerHTML = `<img src="https://api.qrserver.com/v1/create-qr-code/?size=320x320&margin=18&data=${encodeURIComponent(url)}" alt="Survey QR code" referrerpolicy="no-referrer">`;
  } catch {
    landingQrUrl.textContent = window.location.href;
    landingQrImage.innerHTML = "";
  }
}

render();
loadLandingQr();
