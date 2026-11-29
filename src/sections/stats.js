export function renderStats(config) {
  const stats = config.stats || [];
  return `
    <section class="section" id="about" aria-label="About the clinic">
      <div class="container">
        <div class="about-editorial">
          <div class="about-editorial__left">
            <span class="pill-tag">About Us</span>
            <div class="about-editorial__portraits">
              <img
                src="${config.images.doctor}"
                alt="${config.doctorName}"
                width="160"
                height="160"
                loading="lazy"
              />
              <img
                src="${config.images.patient}"
                alt="Happy patient"
                width="160"
                height="160"
                loading="lazy"
              />
            </div>
          </div>

          <div class="about-editorial__right">
            <p class="about-editorial__statement" data-word-reveal>
              ${config.doctorBio}
            </p>
          </div>
        </div>

        <div class="kpi-split">
          <div>
            <p class="kpi-split__eyebrow">Thousands Trust Us for Smiles!</p>
            <div class="kpi-split__metrics" data-reveal-stagger="0.08">
              ${stats
                .map(
                  (stat) => `
                    <div class="kpi-item" data-reveal="fade-up">
                      <div
                        class="kpi-item__value"
                        data-count-to="${stat.value}"
                        data-decimals="${stat.decimals || 0}"
                        data-suffix="${stat.suffix || ""}"
                      >
                        0${stat.suffix || ""}
                      </div>
                      <div class="kpi-item__label">${stat.label}</div>
                    </div>
                  `
                )
                .join("")}
            </div>
          </div>

          <div class="kpi-split__media" data-reveal="fade-up">
            <img
              src="${config.images.patient}"
              alt="${config.clinicName} patient care"
              width="720"
              height="440"
              loading="lazy"
            />
          </div>
        </div>
      </div>
    </section>
  `;
}
