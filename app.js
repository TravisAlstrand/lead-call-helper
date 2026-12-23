const THEME_KEY = "lead-call-theme";
const NAME_KEY = "lead-call-name";
const PHONE_KEY = "lead-call-phone";
const NAME_BLANK = "______";
const root = document.documentElement;
const toggle = document.getElementById("theme-toggle");
const toggleText = toggle.querySelector(".theme-toggle__text");
const leadType = document.getElementById("lead-type");
const yourName = document.getElementById("your-name");
const yourPhone = document.getElementById("your-phone");
const clientName = document.getElementById("client-name");
const scripts = document.querySelectorAll("[data-lead]");
const voicemailScripts = document.querySelectorAll("[data-voicemail]");
const callRest = document.getElementById("call-rest");
const scriptEditNote = document.getElementById("script-edit-note");
const leadDetails = document.getElementById("lead-details");
const openingJump = document.getElementById("opening-jump");
const notesJump = document.getElementById("notes-jump");
const extraNotesSection = document.getElementById("extra-notes-section");
const extraNotes = document.getElementById("extra-notes");
const voicemailJump = document.getElementById("voicemail-jump");
const voicemail = document.getElementById("voicemail");
const detailsForm = document.getElementById("lead-details-form");

function readStored(key) {
  try {
    return localStorage.getItem(key);
  } catch (error) {
    return null;
  }
}

function writeStored(key, value) {
  try {
    localStorage.setItem(key, value);
  } catch (error) {
    // Storage can be blocked; the page still works for this visit.
  }
}

function currentTheme() {
  return root.getAttribute("data-theme") === "dark" ? "dark" : "light";
}

function applyTheme(theme) {
  const isDark = theme === "dark";
  root.setAttribute("data-theme", isDark ? "dark" : "light");
  toggle.setAttribute("aria-pressed", String(isDark));
  toggle.setAttribute(
    "aria-label",
    isDark ? "Switch to Light Mode" : "Switch to Dark Mode",
  );
  toggleText.textContent = isDark ? "Dark" : "Light";
}

function applyName(name) {
  const trimmed = name.trim();
  document.querySelectorAll(".agent-name").forEach((slot) => {
    slot.textContent = trimmed || NAME_BLANK;
    slot.classList.toggle("is-set", trimmed.length > 0);
  });
}

function applyClientName(name) {
  const trimmed = name.trim();
  document.querySelectorAll(".client-name").forEach((slot) => {
    slot.textContent = trimmed || NAME_BLANK;
    slot.classList.toggle("is-set", trimmed.length > 0);
  });
}

function applyPhone(phone) {
  const trimmed = phone.trim();
  document.querySelectorAll(".agent-phone").forEach((slot) => {
    slot.textContent = trimmed || NAME_BLANK;
    slot.classList.toggle("is-set", trimmed.length > 0);
  });
}

toggle.addEventListener("click", () => {
  const next = currentTheme() === "dark" ? "light" : "dark";
  applyTheme(next);
  writeStored(THEME_KEY, next);
});

const colorScheme = window.matchMedia("(prefers-color-scheme: dark)");
colorScheme.addEventListener("change", (event) => {
  const stored = readStored(THEME_KEY);
  if (stored === "light" || stored === "dark") return;
  applyTheme(event.matches ? "dark" : "light");
});

const storedName = readStored(NAME_KEY);
if (storedName) {
  yourName.value = storedName;
  applyName(storedName);
}

yourName.addEventListener("change", () => {
  const name = yourName.value.trim();
  yourName.value = name;
  applyName(name);
  writeStored(NAME_KEY, name);
});

const storedPhone = readStored(PHONE_KEY);
if (storedPhone) {
  yourPhone.value = storedPhone;
  applyPhone(storedPhone);
}

yourPhone.addEventListener("change", () => {
  const phone = yourPhone.value.trim();
  yourPhone.value = phone;
  applyPhone(phone);
  writeStored(PHONE_KEY, phone);
});

clientName.addEventListener("change", () => {
  const name = clientName.value.trim();
  clientName.value = name;
  applyClientName(name);
});

function showSelectedLead() {
  const selected = leadType.value;
  scripts.forEach((script) => {
    script.hidden = script.dataset.lead !== selected;
  });
  voicemailScripts.forEach((script) => {
    script.hidden = script.dataset.voicemail !== selected;
  });
  callRest.hidden = !selected;
  scriptEditNote.hidden = !selected;
}

function resetLeadType() {
  leadType.value = "";
  showSelectedLead();
}

leadType.addEventListener("change", showSelectedLead);

// A restored choice would already be selected, so picking it again
// would not count as a change. Always start on the placeholder.
resetLeadType();
window.addEventListener("pageshow", () => {
  resetLeadType();
  updateHousehold();
});

detailsForm.addEventListener("submit", (event) => {
  event.preventDefault();
});

openingJump.addEventListener("click", (event) => {
  event.preventDefault();
  const opening = document.getElementById(
    leadType.value === "aged" ? "aged-opening" : "ao-opening",
  );
  if (!opening) return;
  const reduceMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;
  opening.scrollIntoView({
    behavior: reduceMotion ? "auto" : "smooth",
    block: "start",
  });
});

notesJump.addEventListener("click", (event) => {
  event.preventDefault();
  const reduceMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;
  extraNotesSection.scrollIntoView({
    behavior: reduceMotion ? "auto" : "smooth",
    block: "start",
  });
  extraNotes.focus({ preventScroll: true });
});

voicemailJump.addEventListener("click", (event) => {
  event.preventDefault();
  const reduceMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;
  voicemail.scrollIntoView({
    behavior: reduceMotion ? "auto" : "smooth",
    block: "start",
  });
});

const insuranceYesNotes = document.getElementById("insurance-notes");
const insuranceNoNotes = document.getElementById("insurance-why");
const insuranceDetails = document.getElementById("insurance-details");
const insuranceWhy = document.getElementById("insurance-why-details");
const healthNotes = document.getElementById("health-notes");
const healthDetails = document.getElementById("health");
const businessId = document.getElementById("business-id");
const householdLineGroup = document.getElementById("household-line-group");
const householdNoteGroup = document.getElementById("household-note-group");
const groupSize = document.getElementById("group-size");
const employeeCount = document.getElementById("employee-count");
const censusLine = document.getElementById("census-line");
const censusNote = document.getElementById("census-note");
const dobLine = document.getElementById("dob-line");
const dobLineFamily = document.getElementById("dob-line-family");
const healthLine = document.getElementById("health-line");
const healthReassure = document.getElementById("health-reassure");
const healthLineFamily = document.getElementById("health-line-family");
const healthReassureFamily = document.getElementById("health-reassure-family");
const members = document.getElementById("members");
const spouseCallLine = document.getElementById("spouse-call-line");
const addMember = document.getElementById("add-member");
let memberSeq = 0;

function updateInsuranceNotes(focusNotes) {
  const selected = document.querySelector('input[name="insurance"]:checked');
  const value = selected ? selected.value : "";
  insuranceYesNotes.hidden = value !== "yes";
  insuranceNoNotes.hidden = value !== "no";
  if (!focusNotes) return;
  if (value === "yes") insuranceDetails.focus();
  if (value === "no") insuranceWhy.focus();
}

function updateHealthNotes(focusNotes) {
  const selected = document.querySelector(
    'input[name="health-answer"]:checked',
  );
  const value = selected ? selected.value : "";
  healthNotes.hidden = value !== "yes";
  if (focusNotes && value === "yes") healthDetails.focus();
}

function updateSelfEmployed(focusField) {
  const selected = document.querySelector(
    'input[name="self-employed"]:checked',
  );
  const isYes = selected?.value === "yes";
  businessId.hidden = !isYes;
  if (!focusField || !isYes) return;
  businessId
    .querySelector('input[type="radio"]:not(:disabled)')
    .focus({ preventScroll: true });
}

function createMember(kind) {
  const id = ++memberSeq;
  const row = document.createElement("article");
  row.className = "member";
  row.dataset.kind = kind;

  const relation =
    kind === "self"
      ? '<p class="member__role">Self</p>'
      : '<button type="button" class="member__remove">Remove Member</button>';
  const relationChoices =
    kind === "relative"
      ? `<div class="choice__options" role="radiogroup" aria-label="Relation">
          <label class="choice__option">
            <input type="radio" name="relation-${id}" value="spouse" />
            <span>Spouse</span>
          </label>
          <label class="choice__option">
            <input type="radio" name="relation-${id}" value="child" />
            <span>Child</span>
          </label>
        </div>`
      : "";

  row.innerHTML = `
    <div class="member__top">
      ${relation}
      <label class="member__tobacco">
        <span>Tobacco/Nicotine</span>
        <input type="checkbox" name="tobacco-${id}" />
      </label>
    </div>
    ${relationChoices}
    <div class="choice__options" role="radiogroup" aria-label="Sex">
      <label class="choice__option">
        <input type="radio" name="sex-${id}" value="male" />
        <span>Male</span>
      </label>
      <label class="choice__option">
        <input type="radio" name="sex-${id}" value="female" />
        <span>Female</span>
      </label>
    </div>
    <div class="member__dob">
      <div class="choice__options" role="radiogroup" aria-label="Date or Age">
        <label class="choice__option">
          <input type="radio" name="dob-mode-${id}" value="date" />
          <span>Date of Birth</span>
        </label>
        <label class="choice__option">
          <input type="radio" name="dob-mode-${id}" value="age" />
          <span>Age</span>
        </label>
      </div>
      <input class="member__date" type="date" aria-label="Date of Birth" autocomplete="off" hidden />
      <input class="member__age" type="text" inputmode="numeric" maxlength="3" placeholder="Age" aria-label="Age" autocomplete="off" hidden />
    </div>
    <div class="member__size">
      <label>
        <span>Approximate Height</span>
        <input class="member__height" type="text" name="height-${id}" autocomplete="off" spellcheck="false" placeholder="5' 10&quot;" />
      </label>
      <label>
        <span>Approximate Weight</span>
        <input class="member__weight" type="text" name="weight-${id}" autocomplete="off" spellcheck="false" placeholder="180 lbs" />
      </label>
    </div>
  `;
  return row;
}

function updateDobMode(radio, focusField) {
  const row = radio.closest(".member");
  if (!row) return;
  const date = row.querySelector(".member__date");
  const age = row.querySelector(".member__age");
  const useDate = row.querySelector(
    'input[name^="dob-mode-"][value="date"]',
  ).checked;
  const useAge = row.querySelector(
    'input[name^="dob-mode-"][value="age"]',
  ).checked;
  date.hidden = !useDate;
  age.hidden = !useAge;
  if (!focusField) return;
  if (useAge) age.focus();
  else if (useDate) date.focus();
}

function updateSpouseOptions() {
  const spouseRadios = members.querySelectorAll('input[value="spouse"]');
  const selected = Array.from(spouseRadios).find((radio) => radio.checked);
  spouseRadios.forEach((radio) => {
    radio.disabled = Boolean(selected) && radio !== selected;
  });
  updateSpouseCallLine();
}

function updateSpouseCallLine() {
  const household = document.querySelector(
    'input[name="household"]:checked',
  )?.value;
  const familyPlan =
    household === "family" ||
    household === "not-sure" ||
    household === "individual-spouse";
  const spouseIncluded = Boolean(
    members.querySelector('input[value="spouse"]:checked'),
  );
  spouseCallLine.hidden = !(familyPlan || spouseIncluded);
}

function updateHousehold(focusField) {
  const selected = document.querySelector('input[name="household"]:checked');
  const value = selected ? selected.value : "";
  const isFamily =
    value === "family" || value === "not-sure" || value === "individual-spouse";
  const isGroup = value === "group";
  dobLine.hidden = isFamily;
  dobLineFamily.hidden = !isFamily;
  healthLine.hidden = isFamily;
  healthReassure.hidden = isFamily;
  healthLineFamily.hidden = !isFamily;
  healthReassureFamily.hidden = !isFamily;
  householdLineGroup.hidden = !isGroup;
  householdNoteGroup.hidden = !isGroup;
  groupSize.hidden = !isGroup;
  censusLine.hidden = !isGroup;
  censusNote.hidden = !isGroup;
  if (focusField && isGroup) employeeCount.focus();
  updateSpouseCallLine();
}

members.append(createMember("self"));

detailsForm.addEventListener("pointerdown", (event) => {
  const option = event.target.closest(".choice__option");
  if (!option) return;
  const radio = option.querySelector("input");
  if (!radio) return;
  radio.dataset.wasChecked = String(radio.checked);
});

detailsForm.addEventListener("click", (event) => {
  const remove = event.target.closest(".member__remove");
  if (remove) {
    remove.closest(".member").remove();
    updateSpouseOptions();
    refreshChecks();
    addMember.focus();
    return;
  }

  if (event.target.closest("#add-member")) {
    const row = createMember("relative");
    members.append(row);
    updateSpouseOptions();
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    row.scrollIntoView({
      behavior: reduceMotion ? "auto" : "smooth",
      block: "nearest",
    });
    row
      .querySelector('input[type="radio"]:not(:disabled)')
      .focus({ preventScroll: true });
    refreshChecks();
    return;
  }

  const radio = event.target.closest('input[type="radio"]');
  if (!radio || radio.disabled) return;
  const locked = radio.name.startsWith("dob-mode-");
  if (!locked && radio.dataset.wasChecked === "true") {
    radio.checked = false;
  }
  detailsForm
    .querySelectorAll(`input[type="radio"][name="${CSS.escape(radio.name)}"]`)
    .forEach((item) => {
      item.dataset.wasChecked = String(item.checked);
    });
  if (radio.name === "insurance") updateInsuranceNotes(radio.checked);
  if (radio.name === "health-answer") updateHealthNotes(radio.checked);
  if (radio.name === "self-employed") updateSelfEmployed(radio.checked);
  if (radio.name === "household") updateHousehold(radio.checked);
  if (radio.name.startsWith("relation-")) updateSpouseOptions();
  refreshChecks();
});

detailsForm.addEventListener("change", (event) => {
  const radio = event.target;
  if (radio.type === "radio") {
    if (radio.name === "insurance") updateInsuranceNotes(true);
    if (radio.name === "health-answer") updateHealthNotes(true);
    if (radio.name === "self-employed") updateSelfEmployed(true);
    if (radio.name === "household") updateHousehold(true);
    if (radio.name.startsWith("dob-mode-")) updateDobMode(radio, true);
    if (radio.name.startsWith("relation-")) updateSpouseOptions();
  }
  refreshChecks();
});

detailsForm.addEventListener("input", refreshChecks);

updateInsuranceNotes(false);
updateHealthNotes(false);
updateSelfEmployed(false);
updateHousehold();

function coverageTypeOutput() {
  const focus = checkedLabel("coverage-focus");
  const extras = checkedLabel("coverage-extras");
  if (!focus) return "";
  const type =
    focus === '"Both"' || focus === "Both"
      ? "Catastrophic + Routine Coverage"
      : focus;
  if (!extras) return type;
  if (extras === "Health Only") return `${type} - Health Only`;
  return `${type} + ${extras.replace(/^Also\s+/, "")}`;
}

function splitCoverageOutput(value) {
  const suffixes = [
    [" - Health Only", "Health Only"],
    [" + Dental / Vision", "Also Dental / Vision"],
    [" + Dental", "Also Dental"],
    [" + Vision", "Also Vision"],
  ];
  let type = String(value || "");
  let extras = "";
  for (const [suffix, label] of suffixes) {
    if (!type.endsWith(suffix)) continue;
    extras = label;
    type = type.slice(0, -suffix.length);
    break;
  }
  if (type === "Catastrophic + Routine Coverage" || type === "Both")
    type = '"Both"';
  return { type, extras };
}

function checkedLabel(name) {
  const radio = document.querySelector(
    `input[type="radio"][name="${CSS.escape(name)}"]:checked`,
  );
  if (!radio) return "";
  const span = radio.closest("label")?.querySelector("span");
  return span ? span.textContent.trim() : radio.value;
}

function fieldValue(id) {
  const field = document.getElementById(id);
  return field ? field.value.trim() : "";
}

function formatDate(value) {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value);
  if (!match) return value;
  return `${match[2]}/${match[3]}/${match[1]}`;
}

function ageFromDate(value) {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value);
  if (!match) return "";
  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  const birth = new Date(year, month - 1, day);
  if (
    birth.getFullYear() !== year ||
    birth.getMonth() !== month - 1 ||
    birth.getDate() !== day
  ) {
    return "";
  }
  const today = new Date();
  let age = today.getFullYear() - year;
  const birthdayPassed =
    today.getMonth() > month - 1 ||
    (today.getMonth() === month - 1 && today.getDate() >= day);
  if (!birthdayPassed) age -= 1;
  return age >= 0 ? String(age) : "";
}

function describeMember(row) {
  const role = row.querySelector(".member__role");
  const relation = row.querySelector('input[name^="relation-"]:checked');
  const who = relation
    ? relation.closest("label").querySelector("span").textContent.trim()
    : role
      ? role.textContent.trim()
      : "";
  const sex = row.querySelector('input[name^="sex-"]:checked');
  const sexLabel = sex
    ? sex.closest("label").querySelector("span").textContent.trim()
    : "";
  const useAge = row.querySelector(
    'input[name^="dob-mode-"][value="age"]',
  )?.checked;
  let when = "";
  if (useAge) {
    const age = row.querySelector(".member__age").value.trim();
    if (age) when = `Age ${age}`;
  } else {
    const rawDate = row.querySelector(".member__date").value;
    const date = formatDate(rawDate);
    const age = ageFromDate(rawDate);
    if (age && date) when = `Age ${age}, Date of Birth ${date}`;
    else if (date) when = `Date of Birth ${date}`;
  }
  const height = row.querySelector(".member__height")?.value.trim() ?? "";
  const weight = row.querySelector(".member__weight")?.value.trim() ?? "";
  const tobacco = row.querySelector(".member__tobacco input")?.checked;
  if (!sexLabel && !when && !tobacco && !height && !weight) return "";
  const parts = [who, sexLabel, when].filter(Boolean);
  if (height) parts.push(`Approximate Height: ${height}`);
  if (weight) parts.push(`Approximate Weight: ${weight}`);
  if (tobacco) parts.push("Tobacco/Nicotine: Yes");
  return parts.join(", ");
}

function resultItems() {
  const items = [{ type: "title", text: "Lead Call Notes" }];
  const add = (label, value, header, multiline) => {
    if (value)
      items.push({
        type: "field",
        label,
        value: String(value),
        header,
        multiline: Boolean(multiline),
      });
  };

  add("Client", fieldValue("client-name"), true);
  add("Agent", fieldValue("your-name"), true);
  const lead = document.getElementById("lead-type");
  const leadLabel =
    lead && lead.value ? lead.selectedOptions[0].textContent.trim() : "";
  add("Lead Type", leadLabel, true);

  add("State", fieldValue("state"));
  add("Zip Code", fieldValue("zip"));
  const household = checkedLabel("household");
  add("Plan Type", household);
  if (household === "Group")
    add("Employees Covered", fieldValue("employee-count"));

  const insurance = checkedLabel("insurance");
  add("Has Current Insurance", insurance);
  if (insurance === "Yes")
    add(
      "Current Insurance Details",
      fieldValue("insurance-details"),
      false,
      true,
    );
  if (insurance === "No")
    add("Why Is That?", fieldValue("insurance-why-details"), false, true);

  if (!members.hidden) {
    const people = [...members.querySelectorAll(".member")]
      .filter((row) => !row.hidden)
      .map(describeMember)
      .filter(Boolean);
    if (people.length) items.push({ type: "people", people });
  }

  const health = checkedLabel("health-answer");
  add("Health Conditions", health);
  if (health === "Yes")
    add("Health Condition Details", fieldValue("health"), false, true);
  add("Additional Health Notes", fieldValue("health-followup"), false, true);

  const coverageType = coverageTypeOutput();
  if (coverageType) add("Coverage Type", coverageType);
  else add("Additional Coverage", checkedLabel("coverage-extras"));

  const selfEmployed = checkedLabel("self-employed");
  add("Self-Employed Income", selfEmployed);
  if (selfEmployed === "Yes")
    add("Business Tax ID", checkedLabel("business-id"));

  add("Household Income", fieldValue("household-income"));
  add("Extra Notes", fieldValue("extra-notes"), false, true);
  add("Email Address", fieldValue("email"));
  return items;
}

function slackPerson(line) {
  return line.replace(/, Date of Birth \d{2}\/\d{2}\/\d{4}/, "");
}

function slackItems() {
  return resultItems()
    .filter((item) => {
      if (item.type === "title" || item.header) return false;
      if (item.label === "Health Conditions" && item.value === "Yes")
        return false;
      if (item.label === "Has Current Insurance") return false;
      return item.label !== "Email Address" && item.label !== "Zip Code";
    })
    .map((item) => {
      if (item.type === "people") {
        return { ...item, people: item.people.map(slackPerson) };
      }
      if (item.label === "Why Is That?") {
        return { ...item, label: "Reason for No Current Coverage" };
      }
      return item;
    });
}

function buildResults() {
  const lines = [];
  let detailsStarted = false;
  let hasDetails = false;
  resultItems().forEach((item) => {
    if (item.type === "title") {
      lines.push(item.text);
      return;
    }
    if (!item.header && !detailsStarted) {
      lines.push("");
      detailsStarted = true;
    }
    if (!item.header) hasDetails = true;
    if (item.type === "people") {
      lines.push("Who Needs Coverage:");
      item.people.forEach((person) => lines.push(`- ${person}`));
      return;
    }
    lines.push(`${item.label}: ${item.value}`);
  });
  if (!hasDetails) lines.push("", "No details entered yet.");
  return `${lines.join("\n")}\n`;
}

// Slack joins a single line break onto the line above unless the line is a
// quote or list item. Pasted **double asterisks** become bold labels. A blank
// line after quotes and lists keeps those blocks separate from the next note.
function buildSlackResults() {
  const blocks = [];
  const noteLines = (value) =>
    String(value)
      .split(/\r?\n/)
      .map((line) => line.trim())
      .filter(Boolean);
  const pushBlock = (text, spacedAfter) => {
    blocks.push({ text, spacedAfter: Boolean(spacedAfter) });
  };
  const pushLines = (label, value, multiline) => {
    const lines = noteLines(value);
    if (!lines.length) return;
    if (multiline) {
      pushBlock(
        `**${label}:**\n${lines.map((line) => `> ${escapeSlack(line)}`).join("\n")}`,
        true,
      );
      return;
    }
    pushBlock(`**${label}:** ${escapeSlack(lines[0])}`);
    lines.slice(1).forEach((line) => pushBlock(escapeSlack(line)));
  };
  const slackNotes = slackItems();
  for (let i = 0; i < slackNotes.length; i += 1) {
    const item = slackNotes[i];
    if (item.type === "people") {
      pushBlock(
        `**Who Needs Coverage:**\n${item.people
          .map((person) => `• ${escapeSlack(person)}`)
          .join("\n")}`,
        true,
      );
      continue;
    }
    const next = slackNotes[i + 1];
    if (
      item.label === "Self-Employed Income" &&
      next?.label === "Business Tax ID"
    ) {
      pushBlock(
        `**Self-Employed Income:** ${escapeSlack(item.value)}\n• Business Tax ID: ${escapeSlack(next.value)}`,
        true,
      );
      i += 1;
      continue;
    }
    pushLines(item.label, item.value, item.multiline);
  }
  if (!blocks.length) return "No details entered yet.\n";
  return `${blocks
    .map((block, index) => {
      const gap =
        index === blocks.length - 1 ? "\n" : block.spacedAfter ? "\n\n" : "\n";
      return `${block.text}${gap}`;
    })
    .join("")}`;
}

function escapeSlack(text) {
  return String(text).replace(/[*_~`]/g, (mark) => `\u200B${mark}`);
}

function escapeHtml(text) {
  return String(text)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function buildSlackHtml() {
  const parts = [];
  const noteLines = (value) =>
    String(value)
      .split(/\r?\n/)
      .map((line) => line.trim())
      .filter(Boolean);
  const pushLines = (label, value, multiline) => {
    const lines = noteLines(value);
    if (!lines.length) return;
    if (multiline) {
      parts.push(`<b>${escapeHtml(label)}:</b><br>`);
      parts.push(
        `<blockquote>${lines
          .map((line) => escapeHtml(line))
          .join("<br>")}</blockquote><br>`,
      );
      return;
    }
    parts.push(`<b>${escapeHtml(label)}:</b> ${escapeHtml(lines[0])}<br>`);
    lines.slice(1).forEach((line) => {
      parts.push(`${escapeHtml(line)}<br>`);
    });
  };
  const slackNotes = slackItems();
  for (let i = 0; i < slackNotes.length; i += 1) {
    const item = slackNotes[i];
    if (item.type === "people") {
      const items = item.people
        .map((person) => `<li>${escapeHtml(person)}</li>`)
        .join("");
      parts.push(
        `<b>Who Needs Coverage:</b><br><ul style="margin:0;padding-left:1.2em">${items}</ul><br>`,
      );
      continue;
    }
    const next = slackNotes[i + 1];
    if (
      item.label === "Self-Employed Income" &&
      next?.label === "Business Tax ID"
    ) {
      parts.push(
        `<b>Self-Employed Income:</b> ${escapeHtml(item.value)}<br><ul style="margin:0;padding-left:1.2em"><li>Business Tax ID: ${escapeHtml(next.value)}</li></ul><br>`,
      );
      i += 1;
      continue;
    }
    pushLines(item.label, item.value, item.multiline);
  }
  if (!parts.length) parts.push("No details entered yet.");
  return `<!--StartFragment-->${parts.join("")}<!--EndFragment-->`;
}

// Slack's composer pastes its own rich text from a Quill delta. A single
// newline before a quote keeps the quote on the next line, without the blank
// line that an HTML blockquote paste inserts.
function buildSlackDelta() {
  const ops = [];
  const noteLines = (value) =>
    String(value)
      .split(/\r?\n/)
      .map((line) => line.trim())
      .filter(Boolean);
  const pushText = (text, attributes) => {
    ops.push(attributes ? { insert: text, attributes } : { insert: text });
  };
  const pushBreak = (attributes) => {
    pushText("\n", attributes);
  };
  const slackNotes = slackItems();
  slackNotes.forEach((item, index) => {
    const last = index === slackNotes.length - 1;
    if (item.type === "people") {
      pushText("Who Needs Coverage:", { bold: true });
      pushBreak();
      item.people.forEach((person) => {
        pushText(person);
        pushBreak({ list: "bullet" });
      });
      if (!last) pushBreak();
      return;
    }
    const next = slackNotes[index + 1];
    if (
      item.label === "Self-Employed Income" &&
      next?.label === "Business Tax ID"
    ) {
      pushText("Self-Employed Income:", { bold: true });
      pushText(` ${item.value}`);
      pushBreak();
      pushText(`Business Tax ID: ${next.value}`);
      pushBreak({ list: "bullet" });
      if (index + 1 < slackNotes.length - 1) pushBreak();
      return;
    }
    if (item.label === "Business Tax ID") return;
    if (item.multiline) {
      const lines = noteLines(item.value);
      if (!lines.length) return;
      pushText(`${item.label}:`, { bold: true });
      pushBreak();
      lines.forEach((line) => {
        pushText(line);
        pushBreak({ blockquote: true });
      });
      if (!last) pushBreak();
      return;
    }
    const lines = noteLines(item.value);
    if (!lines.length) return;
    pushText(`${item.label}:`, { bold: true });
    pushText(` ${lines[0]}`);
    pushBreak();
    lines.slice(1).forEach((line) => {
      pushText(line);
      pushBreak();
    });
  });
  if (!ops.length) pushText("No details entered yet.\n");
  return JSON.stringify({ ops });
}

function resultsFilename() {
  const client = fieldValue("client-name")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
  return client ? `lead-notes-${client}.txt` : "lead-notes.txt";
}

function flashResults(button, message) {
  window.clearTimeout(Number(button.dataset.timer));
  if (!button.dataset.label) button.dataset.label = button.textContent.trim();
  button.textContent = message;
  button.dataset.timer = String(
    window.setTimeout(() => {
      button.textContent = button.dataset.label;
    }, 1600),
  );
}

function copyText(text) {
  if (navigator.clipboard?.writeText) {
    return navigator.clipboard
      .writeText(text)
      .catch(() => copyTextFallback(text));
  }
  return copyTextFallback(text);
}

function copySlackRich(plain, html, delta) {
  return new Promise((resolve, reject) => {
    const handler = (event) => {
      if (!event.clipboardData) return;
      event.preventDefault();
      event.clipboardData.setData("text/plain", plain);
      event.clipboardData.setData("text/html", html);
      if (!delta) return;
      try {
        // Slack reads this from Chromium's copy-event custom data. The async
        // Clipboard API stores web custom formats somewhere Slack ignores.
        event.clipboardData.setData("slack/texty", delta);
      } catch {
        // HTML and plain text still paste if this browser blocks custom types.
      }
    };
    document.addEventListener("copy", handler);
    const area = document.createElement("textarea");
    area.value = plain;
    area.setAttribute("readonly", "");
    area.style.position = "fixed";
    area.style.top = "0";
    area.style.left = "0";
    area.style.opacity = "0";
    document.body.append(area);
    area.select();
    let copied = false;
    try {
      copied = document.execCommand("copy");
    } catch {
      copied = false;
    }
    document.removeEventListener("copy", handler);
    area.remove();
    if (copied) resolve();
    else reject(new Error("copy failed"));
  });
}

function copySlackText(plain, html, delta) {
  return copySlackRich(plain, html, delta).catch(() => {
    if (navigator.clipboard?.write && window.ClipboardItem) {
      try {
        const item = new ClipboardItem({
          "text/plain": new Blob([plain], { type: "text/plain" }),
          "text/html": new Blob([html], { type: "text/html" }),
        });
        return navigator.clipboard.write([item]).catch(() => copyText(plain));
      } catch {
        return copyText(plain);
      }
    }
    return copyText(plain);
  });
}

function copyTextFallback(text) {
  const area = document.createElement("textarea");
  area.value = text;
  area.setAttribute("readonly", "");
  area.style.position = "fixed";
  area.style.top = "0";
  area.style.left = "0";
  area.style.opacity = "0";
  document.body.append(area);
  area.select();
  const copied = document.execCommand("copy");
  area.remove();
  return copied ? Promise.resolve() : Promise.reject(new Error("copy failed"));
}

function memberComplete(row) {
  if (row.hidden) return true;
  const sex = row.querySelector('input[name^="sex-"]:checked');
  const useAge = row.querySelector(
    'input[name^="dob-mode-"][value="age"]',
  )?.checked;
  const useDate = row.querySelector(
    'input[name^="dob-mode-"][value="date"]',
  )?.checked;
  const when = useAge
    ? row.querySelector(".member__age").value.replace(/\D/g, "").length >= 2
    : useDate && row.querySelector(".member__date").value.trim() !== "";
  if (row.dataset.kind === "relative") {
    const relation = row.querySelector('input[name^="relation-"]:checked');
    return Boolean(relation && sex && when);
  }
  return Boolean(sex && when);
}

function sectionComplete(section) {
  switch (section.dataset.check) {
    case "zip":
      return fieldValue("zip").replace(/\D/g, "").length >= 5;
    case "household":
      return Boolean(document.querySelector('input[name="household"]:checked'));
    case "insurance":
      return Boolean(document.querySelector('input[name="insurance"]:checked'));
    case "covered":
      return [...members.querySelectorAll(".member")].every(memberComplete);
    case "health": {
      const value = document.querySelector(
        'input[name="health-answer"]:checked',
      )?.value;
      if (value === "no") return true;
      if (value === "yes") return fieldValue("health") !== "";
      return false;
    }
    case "coverage":
      return Boolean(
        document.querySelector('input[name="coverage-focus"]:checked'),
      );
    case "extras":
      return Boolean(
        document.querySelector('input[name="coverage-extras"]:checked'),
      );
    case "self-employed": {
      const value = document.querySelector(
        'input[name="self-employed"]:checked',
      )?.value;
      if (value === "no") return true;
      if (value === "yes") {
        return Boolean(
          document.querySelector('input[name="business-id"]:checked'),
        );
      }
      return false;
    }
    case "income":
      return fieldValue("household-income") !== "";
    default:
      return true;
  }
}

function refreshChecks() {
  document.querySelectorAll("[data-check]").forEach((section) => {
    const complete = sectionComplete(section);
    section.classList.toggle("is-complete", complete);
    const status = section.querySelector(".ask__status");
    if (status) status.textContent = complete ? "Complete" : "Incomplete";
  });
}

function missingSections() {
  return [...document.querySelectorAll("[data-check]")].filter(
    (section) => !section.classList.contains("is-complete"),
  );
}

document.querySelectorAll("[data-check]").forEach((section) => {
  const status = document.createElement("span");
  status.className = "ask__status";
  section.prepend(status);
});
refreshChecks();

const resultsWarn = document.getElementById("results-warn");
const resultsWarnList = document.getElementById("results-warn-list");
const resultsWarnContinue = document.getElementById("results-warn-continue");
let pendingResults = null;

function openResultsWarn(action, label) {
  pendingResults = action;
  resultsWarnContinue.textContent = label;
  resultsWarnList.replaceChildren(
    ...missingSections().map((section) => {
      const item = document.createElement("li");
      item.textContent = section.dataset.label;
      return item;
    }),
  );
  resultsWarn.showModal();
}

function runResults(action, anywayLabel) {
  refreshChecks();
  if (!missingSections().length) {
    action();
    return;
  }
  openResultsWarn(action, anywayLabel);
}

resultsWarn.addEventListener("close", () => {
  pendingResults = null;
});

resultsWarn.addEventListener("click", (event) => {
  if (event.target === resultsWarn) resultsWarn.close();
});

document.getElementById("results-warn-back").addEventListener("click", () => {
  const first = missingSections()[0];
  resultsWarn.close();
  if (!first) return;
  const reduceMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;
  first.scrollIntoView({
    behavior: reduceMotion ? "auto" : "smooth",
    block: "center",
  });
  first.querySelector("input, textarea, select, button")?.focus({
    preventScroll: true,
  });
});

resultsWarnContinue.addEventListener("click", () => {
  const action = pendingResults;
  resultsWarn.close();
  action?.();
});

function copyResults() {
  const button = document.getElementById("copy-results");
  copyText(buildResults()).then(
    () => flashResults(button, "Copied"),
    () => flashResults(button, "Copy Failed"),
  );
}

function copySlackResults() {
  const button = document.getElementById("copy-slack");
  copySlackText(buildSlackResults(), buildSlackHtml(), buildSlackDelta()).then(
    () => flashResults(button, "Copied"),
    () => flashResults(button, "Copy Failed"),
  );
}

function downloadResults() {
  const file = new Blob([buildResults()], { type: "text/plain;charset=utf-8" });
  const url = URL.createObjectURL(file);
  const link = document.createElement("a");
  link.href = url;
  link.download = resultsFilename();
  link.click();
  URL.revokeObjectURL(url);
}

document.getElementById("copy-results").addEventListener("click", () => {
  runResults(copyResults, "Copy Anyway");
});

document.getElementById("download-results").addEventListener("click", () => {
  runResults(downloadResults, "Download Anyway");
});

document.getElementById("copy-slack").addEventListener("click", () => {
  runResults(copySlackResults, "Copy Anyway");
});

const NOTE_LABELS = [
  "Client",
  "Agent",
  "Lead Type",
  "State",
  "Zip Code",
  "Plan Type",
  "Who Needs Coverage",
  "Employees Covered",
  "Has Current Insurance",
  "Current Insurance",
  "Current Insurance Details",
  "Type/Amount",
  "Why Is That?",
  "Reason for No Current Coverage",
  "Who's Covered",
  "Health Conditions",
  "Health Condition Details",
  "Details",
  "Additional Health Notes",
  "Optional Follow-Up",
  "Coverage Type",
  "Additional Coverage",
  "Self-Employed Income",
  "Business Tax ID",
  "Household Income",
  "Extra Notes",
  "Email Address",
];

const noteLabelPattern = new RegExp(
  `^(${NOTE_LABELS.slice()
    .sort((a, b) => b.length - a.length)
    .map((label) => label.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"))
    .join("|")}):\\s*(.*)$`,
);

function parseNotes(text) {
  const fields = {};
  const people = [];
  let current = "";
  let inPeople = false;
  text
    .replace(/^\uFEFF/, "")
    .split(/\r?\n/)
    .forEach((rawLine) => {
      const line = rawLine.trim();
      if (
        !line ||
        line === "Lead Call Notes" ||
        line === "No details entered yet."
      ) {
        return;
      }
      const match = line.match(noteLabelPattern);
      if (match) {
        current = match[1];
        inPeople =
          current === "Who's Covered" ||
          (current === "Who Needs Coverage" && !match[2]);
        if (!inPeople) fields[current] = match[2];
        return;
      }
      const bullet = line.match(/^-\s+(.*)$/);
      if (inPeople && bullet) {
        people.push(bullet[1]);
        current = "";
        return;
      }
      if (current && !inPeople) fields[current] += `\n${line}`;
    });
  return { fields, people };
}

function isNotesFile(text) {
  const first = text
    .replace(/^\uFEFF/, "")
    .split(/\r?\n/)
    .find((line) => line.trim());
  return first?.trim() === "Lead Call Notes";
}

function selectByLabel(name, label) {
  if (!label) return;
  const radios = document.querySelectorAll(
    `input[type="radio"][name="${CSS.escape(name)}"]`,
  );
  radios.forEach((radio) => {
    const span = radio.closest("label")?.querySelector("span");
    if (span && span.textContent.trim() === label) radio.checked = true;
  });
}

function setField(id, value) {
  const field = document.getElementById(id);
  if (field) field.value = value || "";
}

function parsePerson(text) {
  let rest = text.trim();
  const person = {
    relation: "",
    sex: "",
    mode: "",
    age: "",
    date: "",
    height: "",
    weight: "",
    tobacco: false,
  };
  const tobacco = ", Tobacco/Nicotine: Yes";
  if (rest.endsWith(tobacco)) {
    person.tobacco = true;
    rest = rest.slice(0, -tobacco.length);
  }
  const weight = rest.match(/, Approximate Weight: (.*)$/);
  if (weight) {
    person.weight = weight[1];
    rest = rest.slice(0, weight.index);
  }
  const height = rest.match(/, Approximate Height: (.*)$/);
  if (height) {
    person.height = height[1];
    rest = rest.slice(0, height.index);
  }
  const date = rest.match(/, Date of Birth (\d{2})\/(\d{2})\/(\d{4})$/);
  if (date) {
    person.mode = "date";
    person.date = `${date[3]}-${date[1]}-${date[2]}`;
    rest = rest.slice(0, date.index);
  }
  const age = rest.match(/, Age (.+)$/);
  if (age) {
    person.age = age[1];
    if (!person.mode) person.mode = "age";
    rest = rest.slice(0, age.index);
  }
  const sex = rest.match(/, (Male|Female)$/);
  if (sex) {
    person.sex = sex[1].toLowerCase();
    rest = rest.slice(0, sex.index);
  }
  const who = rest.trim();
  if (who === "Self") person.relation = "self";
  else if (who === "Spouse") person.relation = "spouse";
  else if (who === "Child") person.relation = "child";
  else return null;
  return person;
}

function fillMember(row, person) {
  if (person.relation !== "self") {
    const relation = row.querySelector(
      `input[name^="relation-"][value="${person.relation}"]`,
    );
    if (relation) relation.checked = true;
  }
  if (person.sex) {
    const sex = row.querySelector(`input[name^="sex-"][value="${person.sex}"]`);
    if (sex) sex.checked = true;
  }
  if (person.mode) {
    const mode = row.querySelector(
      `input[name^="dob-mode-"][value="${person.mode}"]`,
    );
    if (mode) {
      mode.checked = true;
      updateDobMode(mode, false);
    }
    if (person.mode === "age")
      row.querySelector(".member__age").value = person.age;
    if (person.mode === "date")
      row.querySelector(".member__date").value = person.date;
  }
  if (person.height) row.querySelector(".member__height").value = person.height;
  if (person.weight) row.querySelector(".member__weight").value = person.weight;
  const tobacco = row.querySelector(".member__tobacco input");
  if (tobacco) tobacco.checked = person.tobacco;
}

function clearCall() {
  detailsForm.querySelectorAll("input, textarea").forEach((field) => {
    if (field.type === "radio" || field.type === "checkbox")
      field.checked = false;
    else field.value = "";
  });
  members.replaceChildren(createMember("self"));
  clientName.value = "";
  applyClientName("");
  const state = document.getElementById("state");
  if (state) state.value = "";
  updateInsuranceNotes(false);
  updateHealthNotes(false);
  updateSelfEmployed(false);
  updateHousehold();
  updateSpouseOptions();
}

function selectLeadType(label) {
  if (!label) return;
  const option = [...leadType.options].find(
    (item) => item.textContent.trim() === label,
  );
  if (!option || !option.value) return;
  leadType.value = option.value;
  showSelectedLead();
}

function selectState(label) {
  const state = document.getElementById("state");
  if (!state || !label) return;
  const option = [...state.options].find(
    (item) => item.textContent.trim() === label,
  );
  if (option) state.value = option.value;
}

function applyNotes(parsed) {
  clearCall();
  const fields = parsed.fields;
  clientName.value = fields.Client || "";
  applyClientName(clientName.value);
  selectLeadType(fields["Lead Type"]);
  selectState(fields.State);
  setField("zip", fields["Zip Code"]);
  selectByLabel(
    "household",
    fields["Plan Type"] || fields["Who Needs Coverage"],
  );
  setField("employee-count", fields["Employees Covered"]);
  selectByLabel(
    "insurance",
    fields["Has Current Insurance"] || fields["Current Insurance"],
  );
  setField(
    "insurance-details",
    fields["Current Insurance Details"] || fields["Type/Amount"],
  );
  setField(
    "insurance-why-details",
    fields["Why Is That?"] || fields["Reason for No Current Coverage"],
  );
  selectByLabel("health-answer", fields["Health Conditions"]);
  setField("health", fields["Health Condition Details"] || fields.Details);
  setField(
    "health-followup",
    fields["Additional Health Notes"] || fields["Optional Follow-Up"],
  );
  if (fields["Additional Coverage"]) {
    selectByLabel(
      "coverage-focus",
      splitCoverageOutput(fields["Coverage Type"]).type,
    );
    selectByLabel("coverage-extras", fields["Additional Coverage"]);
  } else {
    const coverage = splitCoverageOutput(fields["Coverage Type"]);
    selectByLabel("coverage-focus", coverage.type);
    selectByLabel("coverage-extras", coverage.extras);
  }
  selectByLabel("self-employed", fields["Self-Employed Income"]);
  selectByLabel(
    "business-id",
    fields["Business Tax ID"] === "No EIN"
      ? "Uses SSN"
      : fields["Business Tax ID"],
  );
  setField("household-income", fields["Household Income"]);
  setField("extra-notes", fields["Extra Notes"]);
  setField("email", fields["Email Address"]);
  const selfRow = members.querySelector('.member[data-kind="self"]');
  parsed.people.forEach((line) => {
    const person = parsePerson(line);
    if (!person) return;
    if (person.relation === "self") {
      fillMember(selfRow, person);
      return;
    }
    const row = createMember("relative");
    members.append(row);
    fillMember(row, person);
  });
  updateInsuranceNotes(false);
  updateHealthNotes(false);
  updateSelfEmployed(false);
  updateHousehold();
  updateSpouseOptions();
  refreshChecks();
}

const loadNotesDialog = document.getElementById("load-notes-dialog");
const loadNotesFile = document.getElementById("load-notes-file");
const loadNotesError = document.getElementById("load-notes-error");

function openLoadNotes() {
  loadNotesError.hidden = true;
  loadNotesError.textContent = "";
  loadNotesFile.value = "";
  loadNotesDialog.showModal();
}

document.getElementById("load-notes").addEventListener("click", openLoadNotes);

document.getElementById("load-notes-cancel").addEventListener("click", () => {
  loadNotesDialog.close();
});

loadNotesDialog.addEventListener("click", (event) => {
  if (event.target === loadNotesDialog) loadNotesDialog.close();
});

loadNotesFile.addEventListener("change", () => {
  const file = loadNotesFile.files?.[0];
  if (!file) return;
  file.text().then(
    (text) => {
      if (!isNotesFile(text)) {
        loadNotesError.textContent =
          "That file doesn't look like notes from this page.";
        loadNotesError.hidden = false;
        loadNotesFile.value = "";
        return;
      }
      applyNotes(parseNotes(text));
      loadNotesFile.value = "";
      loadNotesDialog.close();
      if (callRest.hidden) return;
      const reduceMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;
      leadDetails.scrollIntoView({
        behavior: reduceMotion ? "auto" : "smooth",
        block: "start",
      });
    },
    () => {
      loadNotesError.textContent = "That file couldn't be read.";
      loadNotesError.hidden = false;
      loadNotesFile.value = "";
    },
  );
});

const LINES_KEY = "lead-call-lines";

function readLines() {
  try {
    const parsed = JSON.parse(readStored(LINES_KEY) || "{}");
    return parsed && typeof parsed === "object" ? parsed : {};
  } catch (error) {
    return {};
  }
}

function writeLines(lines) {
  writeStored(LINES_KEY, JSON.stringify(lines));
}

function escapeHtml(value) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
}

function lineTemplateFrom(line) {
  const clone = line.cloneNode(true);
  clone.querySelectorAll(".client-name").forEach((slot) => {
    slot.replaceWith("{client}");
  });
  clone.querySelectorAll(".agent-name").forEach((slot) => {
    slot.replaceWith("{name}");
  });
  clone.querySelectorAll(".agent-phone").forEach((slot) => {
    slot.replaceWith("{phone}");
  });
  return clone.textContent.replace(/\s+/g, " ").trim();
}

function renderLine(line, template) {
  const text = template.trim().replace(/\s+/g, " ");
  line.innerHTML = escapeHtml(text)
    .replaceAll("{client}", '<span class="client-name"></span>')
    .replaceAll("{name}", '<span class="agent-name"></span>')
    .replaceAll("{phone}", '<span class="agent-phone"></span>');
  applyName(yourName.value);
  applyClientName(clientName.value);
  applyPhone(yourPhone.value);
}

function markEdited(line, panel, template) {
  const edited = template !== line.dataset.default;
  line.classList.toggle("is-edited", edited);
  let flag = line.querySelector(".line-flag");
  if (edited && !flag) {
    flag = document.createElement("span");
    flag.className = "line-flag";
    flag.setAttribute("aria-hidden", "true");
    flag.textContent = "Edited";
    line.append(flag);
  }
  if (flag) flag.hidden = !edited;
  panel.querySelector("[data-action='revert']").hidden = !edited;
}

function closeLine(line) {
  const panel = line.linePanel;
  if (!panel) return;
  panel.hidden = true;
  panel.querySelector(".line-edit__editor").hidden = true;
  panel.querySelector(".line-edit__actions").hidden = false;
  line.classList.remove("is-open");
  line.setAttribute("aria-expanded", "false");
}

function openLine(line) {
  document.querySelectorAll("p.line.is-open").forEach((open) => {
    if (open !== line) closeLine(open);
  });
  line.linePanel.hidden = false;
  line.classList.add("is-open");
  line.setAttribute("aria-expanded", "true");
}

function setupScriptLines() {
  const saved = readLines();
  document.querySelectorAll("p.line[data-line]").forEach((line) => {
    const fallback = lineTemplateFrom(line);
    line.dataset.default = fallback;
    const storedValue = saved[line.dataset.line];
    const template = typeof storedValue === "string" ? storedValue : fallback;
    if (template !== fallback) renderLine(line, template);

    const panel = document.createElement("div");
    panel.className = "line-edit";
    panel.hidden = true;
    const usesTokens = /\{(client|name|phone)\}/.test(fallback);
    panel.innerHTML = `
      <div class="line-edit__actions">
        <button type="button" data-action="edit">Edit</button>
        <button type="button" data-action="revert" hidden>Revert to Default</button>
      </div>
      <div class="line-edit__editor" hidden>
        <textarea rows="4" aria-label="Script line"></textarea>
        <p class="line-edit__note">Saved on this device only.${
          usesTokens
            ? " Leave {client}, {name}, and {phone} as written. Those fill in from the fields above."
            : ""
        }</p>
        <div class="line-edit__actions">
          <button type="button" data-action="save">Save</button>
          <button type="button" data-action="cancel">Cancel</button>
        </div>
      </div>
    `;
    line.insertAdjacentElement("afterend", panel);
    line.linePanel = panel;
    line.tabIndex = 0;
    line.setAttribute("aria-expanded", "false");
    markEdited(line, panel, template);

    const editor = panel.querySelector(".line-edit__editor");
    const field = panel.querySelector("textarea");
    const actions = panel.querySelector(".line-edit__actions");

    const showEditor = () => {
      field.value = line.classList.contains("is-edited")
        ? savedLine(line)
        : line.dataset.default;
      actions.hidden = true;
      editor.hidden = false;
      field.focus();
    };

    line.addEventListener("click", () => {
      if (editor.hidden && panel.hidden) openLine(line);
      else if (editor.hidden) closeLine(line);
    });
    line.addEventListener("keydown", (event) => {
      if (event.key !== "Enter" && event.key !== " ") return;
      event.preventDefault();
      line.click();
    });

    panel.addEventListener("click", (event) => {
      const action = event.target.closest("button")?.dataset.action;
      if (action === "edit") showEditor();
      if (action === "cancel") {
        editor.hidden = true;
        actions.hidden = false;
        line.focus();
      }
      if (action === "save") storeLine(line, panel, field.value);
      if (action === "revert") storeLine(line, panel, line.dataset.default);
    });
  });
}

function savedLine(line) {
  return readLines()[line.dataset.line] || line.dataset.default;
}

function storeLine(line, panel, draft) {
  const template = draft.trim().replace(/\s+/g, " ");
  const lines = readLines();
  const next = template && template !== line.dataset.default ? template : "";
  if (next) lines[line.dataset.line] = next;
  else delete lines[line.dataset.line];
  writeLines(lines);
  renderLine(line, next || line.dataset.default);
  markEdited(line, panel, next || line.dataset.default);
  closeLine(line);
  line.focus();
}

setupScriptLines();

applyTheme(currentTheme());
