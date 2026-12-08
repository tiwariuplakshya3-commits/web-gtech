const menuToggle = document.querySelector(".menu-toggle");
const nav = document.querySelector(".main-nav");
if (menuToggle && nav) {
  menuToggle.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(open));
  });
}

const rainForm = document.querySelector("#rainForm");
if (rainForm) {
  const efficiency = document.querySelector("#efficiency");
  const efficiencyValue = document.querySelector("#efficiencyValue");

  efficiency.addEventListener("input", () => {
    efficiencyValue.textContent = `${efficiency.value}%`;
  });

  rainForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const length = Number(document.querySelector("#roofLength").value);
    const width = Number(document.querySelector("#roofWidth").value);
    const rainfall = Number(document.querySelector("#rainfall").value);
    const collection = Number(efficiency.value) / 100;
    const roofRunoff = Number(document.querySelector("#roofType").value);

    if (length < 1 || width < 1 || rainfall < 1) return;

    const area = length * width;
    // 1 mm of rain over 1 m² produces 1 litre; roof runoff and collection efficiency are both applied.
    const litres = area * rainfall * roofRunoff * collection;
    const monthlyLitres = litres / 12;
    const tank = litres < 15000 ? 3000 : litres < 50000 ? 5000 : litres < 100000 ? 8000 : 15000;

    document.querySelector("#litresResult").textContent = Math.round(litres).toLocaleString("en-IN");
    document.querySelector("#areaResult").textContent = `${area.toLocaleString("en-IN")} m²`;
    document.querySelector("#tankResult").textContent = `${tank.toLocaleString("en-IN")} L`;
    document.querySelector("#resultNote").textContent = `Enough for roughly ${Math.round(litres / 365).toLocaleString("en-IN")} litres every day.`;
    document.querySelector("#rainfallAssumption").textContent = `${rainfall.toLocaleString("en-IN")} mm/year`;
    document.querySelector("#monthlyResult").textContent = `${Math.round(monthlyLitres).toLocaleString("en-IN")} L`;
    document.querySelector("#waterGauge").style.width = `${Math.min(100, 35 + collection * 55)}%`;
  });

  document.querySelector("#saveResult").addEventListener("click", (event) => {
    const length = document.querySelector("#roofLength").value;
    const width = document.querySelector("#roofWidth").value;
    const rainfall = document.querySelector("#rainfall").value;
    const saved = { length, width, rainfall, litres: document.querySelector("#litresResult").textContent };
    localStorage.setItem("rainwiseEstimate", JSON.stringify(saved));
    event.currentTarget.innerHTML = "Estimate saved <span>✓</span>";
  });
}

const contactForm = document.querySelector("#contactForm");
if (contactForm) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const status = document.querySelector("#contactStatus");
    status.textContent = "Thank you! Your message has been received.";
    contactForm.reset();
  });
}
