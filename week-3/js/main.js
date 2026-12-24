// Uses PASS_MARK, FULL_MARK, hasPassed and calculateResult from result.js
(() => {
  const LOADING_TIME = 1000;

  const subjects = [
    { code: "IP", name: "Internet Programming", marks: 78 },
    { code: "DBMS", name: "Database Management Systems", marks: 65 },
    { code: "DSA", name: "Data Structures and Algorithms", marks: 71 },
    { code: "OS", name: "Operating Systems", marks: 36 },
    { code: "MATH", name: "Discrete Mathematics", marks: 54 },
  ];

  const form = document.querySelector("[data-result-form]");
  const submitBtn = form.querySelector("[data-submit]");
  const resultSection = document.querySelector("[data-result]");

  const programmes = [
    ...document.querySelectorAll("#programme-list option"),
  ].map(({ value }) => value);

  /* ---------- Form checks ---------- */

  // Each check returns an error message, or "" when the value is fine
  const checks = {
    fullName: ({ value }) => (value.trim() ? "" : "Enter your full name."),

    rollNumber: ({ value, validity }) => {
      if (!value) return "Enter your roll number.";
      return validity.patternMismatch ? "Roll number can only contain numbers." : "";
    },

    email: ({ value, validity }) => {
      if (!value) return "Enter your email address.";
      return validity.typeMismatch
        ? "Enter a valid email, for example sita@college.edu.np."
        : "";
    },

    programme: ({ value }) =>
      programmes.includes(value.trim())
        ? ""
        : `Choose a programme from the list: ${programmes.join(", ")}.`,

    semester: ({ value }) => (value ? "" : "Select your semester."),
  };

  const checkField = (name) => {
    const field = form.elements[name];
    const message = checks[name](field);

    document.getElementById(`${field.id}-error`).textContent = message;
    field.setAttribute("aria-invalid", String(Boolean(message)));
    return !message;
  };

  const checkForm = () => {
    const invalid = Object.keys(checks).filter((name) => !checkField(name));

    if (invalid.length > 0) {
      const [firstInvalid] = invalid;
      form.elements[firstInvalid].focus();
    }
    return invalid.length === 0;
  };

  /* ---------- Result ---------- */

  const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

  const badge = (passed) =>
    `<span class="badge badge--${passed ? "pass" : "fail"}">${passed ? "Pass" : "Fail"}</span>`;

  const subjectCard = (subject) => {
    const { code, name, marks } = subject;

    return `
      <article class="card">
        <p class="card__code">${code}</p>
        <h3 class="card__title">${name}</h3>
        <p class="card__marks">${marks} <span class="card__full">/ ${FULL_MARK}</span></p>
        ${badge(hasPassed(subject))}
      </article>
    `;
  };

  const overallCard = ({ total, fullTotal, percentage, passed }) => `
    <article class="card card--overall">
      <p class="card__code">Total ${total} / ${fullTotal}</p>
      <h3 class="card__title">Overall result</h3>
      <p class="card__marks">${percentage.toFixed(1)}%</p>
      ${badge(passed)}
    </article>
  `;

  const showSpinner = () => {
    resultSection.innerHTML = `
      <div class="spinner" role="status">
        <span class="spinner__circle" aria-hidden="true"></span>
        <p class="spinner__text">Loading your result…</p>
      </div>
    `;
    resultSection.classList.remove("is-hidden");
    resultSection.scrollIntoView({ block: "nearest" });
  };

  const showResult = ({ fullName, rollNumber, email, programme, semester }) => {
    resultSection.innerHTML = `
      <div class="result__head">
        <div>
          <h2 class="result__title" id="result-title" tabindex="-1"></h2>
          <p class="result__meta"></p>
        </div>
        <button class="btn btn--ghost" type="button" data-clear>Clear</button>
      </div>
      <div class="l-cards">
        ${subjects.map(subjectCard).join("")}
        ${overallCard(calculateResult(subjects))}
      </div>
    `;

    // The student typed these values, so add them as text and not as HTML
    const title = resultSection.querySelector(".result__title");
    title.textContent = `Result for ${fullName}`;
    resultSection.querySelector(".result__meta").textContent =
      `Roll no. ${rollNumber} · ${programme} · Semester ${semester} · ${email}`;

    title.focus({ preventScroll: true });
    resultSection.scrollIntoView({ block: "start" });
  };

  const clearResult = () => {
    resultSection.replaceChildren();
    resultSection.classList.add("is-hidden");
    form.elements.fullName.focus();
  };

  /* ---------- Events ---------- */

  // Turn off the browser's own pop-ups so our error messages show instead
  form.noValidate = true;

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    if (!checkForm()) return;

    const values = Object.entries(Object.fromEntries(new FormData(form)));
    const student = Object.fromEntries(
      values.map(([name, value]) => [name, value.trim()])
    );

    submitBtn.disabled = true;
    showSpinner();
    await wait(LOADING_TIME);
    showResult(student);
    submitBtn.disabled = false;
  });

  // Once a field has been marked wrong, re-check it as the student fixes it
  form.addEventListener("input", ({ target }) => {
    if (target.getAttribute("aria-invalid") === "true") checkField(target.name);
  });

  resultSection.addEventListener("click", ({ target }) => {
    if (target.closest("[data-clear]")) clearResult();
  });
})();
