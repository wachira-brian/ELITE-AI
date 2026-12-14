const menuButton = document.querySelector(".menu-button");

menuButton?.addEventListener("click", () => {
  const expanded = menuButton.getAttribute("aria-expanded") === "true";
  menuButton.setAttribute("aria-expanded", String(!expanded));

  const nav = document.querySelector(".desktop-nav");
  nav?.classList.toggle("mobile-open", !expanded);
});

const applicationDialog = document.querySelector(".application-dialog");
const applicationForm = document.querySelector(".application-form");
const selectedPlatform = document.querySelector("#selected-platform");
const platformFields = document.querySelector(".platform-fields");
const formError = document.querySelector(".form-error");

const sharedFields = [
  { name: "Full name", type: "text", required: true, autocomplete: "name" },
  { name: "Date of birth", type: "date", required: true, autocomplete: "bday" },
  { name: "Residential address", type: "textarea", required: true, autocomplete: "street-address" },
  { name: "State of residence", type: "text", required: true, autocomplete: "address-level1" },
  { name: "Phone number (real mobile, not virtual or VoIP)", type: "tel", required: true, autocomplete: "tel" },
];

const platformRequirements = {
  Handshake: [
    ...sharedFields.slice(0, 3),
    { ...sharedFields[3], name: "State of residence (USA only)" },
    { ...sharedFields[4] },
    {
      name: "LinkedIn profile URL",
      type: "url",
      required: true,
      help: "An existing LinkedIn account is required. If it is not verified, verify your own profile.",
    },
    {
      name: "Handshake verification history",
      type: "checkbox",
      required: true,
      value: "Never completed verification before",
      text: "I have never completed Handshake verification before.",
    },
  ],
  Meridial: [
    ...sharedFields,
    {
      name: "Proof of address",
      type: "checkbox",
      required: true,
      value: "Recent document available (dated within the last 3 months)",
      text: "I can provide recent proof of address dated within the last 3 months.",
      help: "A bank statement is acceptable; conceal sensitive financial details. Attach it yourself in WhatsApp after opening the draft.",
    },
    {
      name: "Laptop or computer",
      type: "checkbox",
      required: true,
      value: "Available for the online interview",
      text: "I have a laptop or computer for the online interview.",
    },
  ],
  AfterQuery: [...sharedFields],
  Mercor: [
    ...sharedFields,
    {
      name: "Proof of address",
      type: "checkbox",
      value: "Available",
      uncheckedValue: "Not available",
      text: "I can provide proof of address dated within the last 3 months (preferred).",
      help: "A bank statement is acceptable; conceal sensitive financial details. Attach it yourself in WhatsApp after opening the draft.",
    },
    {
      name: "Laptop or computer",
      type: "checkbox",
      required: true,
      value: "Available for the interview",
      text: "I have a laptop or computer for the interview.",
    },
  ],
  Outlier: [
    ...sharedFields,
    {
      name: "Proof of address",
      type: "checkbox",
      value: "Available",
      uncheckedValue: "Not available",
      text: "I can provide proof of address dated within the last 3 months (preferred).",
      help: "A bank statement is acceptable; conceal sensitive financial details. Attach it yourself in WhatsApp after opening the draft.",
    },
    {
      name: "Laptop or computer",
      type: "checkbox",
      required: true,
      value: "Available for the interview",
      text: "I have a laptop or computer for the interview.",
    },
  ],
  TELUS: [
    ...sharedFields,
    {
      name: "Proof of address",
      type: "checkbox",
      value: "Available",
      uncheckedValue: "Not available",
      text: "I can provide proof of address dated within the last 3 months (preferred).",
      help: "A bank statement is acceptable; conceal sensitive financial details. Attach it yourself in WhatsApp after opening the draft.",
    },
    {
      name: "Laptop or computer",
      type: "checkbox",
      required: true,
      value: "Available for the interview",
      text: "I have a laptop or computer for the interview.",
    },
  ],
};

function renderPlatformFields(platform) {
  platformFields.replaceChildren();

  platformRequirements[platform].forEach((field, index) => {
    const wrapper = document.createElement("div");
    wrapper.className = "application-field";

    if (field.type === "checkbox") {
      const label = document.createElement("label");
      label.className = "field-checkbox";
      const input = document.createElement("input");
      input.type = "checkbox";
      input.name = `field-${index}`;
      input.required = Boolean(field.required);
      input.dataset.applicationField = "true";
      input.dataset.label = field.name;
      input.dataset.value = field.value;
      input.dataset.uncheckedValue = field.uncheckedValue || "";
      const text = document.createElement("span");
      text.textContent = field.text;
      label.append(input, text);
      wrapper.append(label);
    } else {
      const id = `application-field-${index}`;
      const label = document.createElement("label");
      label.htmlFor = id;
      label.textContent = field.name;

      const control = field.type === "textarea"
        ? document.createElement("textarea")
        : document.createElement("input");
      control.id = id;
      control.name = `field-${index}`;
      control.required = Boolean(field.required);
      control.dataset.applicationField = "true";
      control.dataset.label = field.name;
      if (field.type !== "textarea") control.type = field.type;
      if (field.autocomplete) control.autocomplete = field.autocomplete;
      wrapper.append(label, control);
    }

    if (field.help) {
      const help = document.createElement("small");
      help.className = "field-help";
      help.textContent = field.help;
      wrapper.append(help);
    }

    platformFields.append(wrapper);
  });
}

document.querySelectorAll(".apply-button").forEach((button) => {
  button.addEventListener("click", () => {
    const platform = button.dataset.platform;
    selectedPlatform.textContent = platform;
    renderPlatformFields(platform);
    formError.hidden = true;
    applicationDialog.showModal();
  });
});

document.querySelector(".dialog-close").addEventListener("click", () => {
  applicationDialog.close();
});

applicationForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const fields = [...applicationForm.querySelectorAll("[data-application-field]")];
  const details = fields
    .map((field) => {
      const value = field.type === "checkbox"
        ? (field.checked ? field.dataset.value : field.dataset.uncheckedValue)
        : field.value.trim();
      return value ? `${field.dataset.label}: ${value}` : null;
    })
    .filter(Boolean);
  const message = [`Hi, I'm applying for ${selectedPlatform.textContent}.`, ...details].join("\n");
  const whatsappUrl = `https://wa.me/18127959056?text=${encodeURIComponent(message)}`;
  const whatsappWindow = window.open(whatsappUrl, "_blank");

  if (!whatsappWindow) {
    formError.hidden = false;
    return;
  }

  whatsappWindow.opener = null;
  applicationForm.reset();
  applicationDialog.close();
});
