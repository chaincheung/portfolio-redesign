import React from "react";

const COMP_CARDS = [
  {
    brand: "Warby Parker",
    badges: ["1"],
    takeaways: ["Labels scale cleanly into the upper-left corner on focus."],
    renderMock: () => (
      <div className="aig-bm-mock">
        <div className="aig-wp-row">
          <div className="aig-wp-field">
            <span>Optional</span>
            <small>APT / SUITE</small>
          </div>
          <div className="aig-wp-field">
            <span>Optional</span>
            <small>COMPANY</small>
          </div>
        </div>
        <div className="aig-wp-field is-filled">
          <span>ZIP CODE</span>
          <strong>11238</strong>
        </div>
      </div>
    ),
  },
  {
    brand: "Jet.com",
    badges: ["2"],
    takeaways: ["Card scan shortcut paired directly with manual entry."],
    renderMock: () => (
      <div className="aig-bm-mock">
        <div className="aig-jet-scan">
          <span>📷 Scan your card</span>
          <em className="aig-pin">2</em>
        </div>
        <div className="aig-jet-lines">
          <span>Name on card</span>
          <span>Card number</span>
        </div>
        <div className="aig-jet-btn">Save Payment</div>
      </div>
    ),
  },
  {
    brand: "Venmo · Banks",
    badges: ["3"],
    takeaways: ["Recognizable bank logos paired with direct bank login."],
    renderMock: () => (
      <div className="aig-bm-mock">
        <div className="aig-venmo-head">Choose bank</div>
        <div className="aig-venmo-list">
          <div>
            <i className="aig-bank-dot is-bofa" /> Bank of America
          </div>
          <div>
            <i className="aig-bank-dot is-chase" /> Chase
          </div>
          <div>
            <i className="aig-bank-dot is-citi" /> Citibank
          </div>
        </div>
      </div>
    ),
  },
  {
    brand: "Venmo · Alerts",
    badges: ["4"],
    takeaways: ["Inline treatment of task-related expired card alerts."],
    renderMock: () => (
      <div className="aig-bm-mock">
        <div className="aig-alert-row">
          <span className="aig-mc-circles" aria-hidden="true" />
          <div className="aig-alert-copy">
            <strong>Mastercard Debit ••5374</strong>
            <span className="aig-alert-red">Expired</span>
          </div>
          <span className="aig-chev">›</span>
        </div>
        <div className="aig-alert-add">Add Debit or Credit Card…</div>
      </div>
    ),
  },
  {
    brand: "Virgin America",
    badges: ["5"],
    takeaways: ["Clear high-contrast outline indicating the active field."],
    renderMock: () => (
      <div className="aig-bm-mock">
        <div className="aig-va-label">PAY WITH · ADD NEW CARD</div>
        <div className="aig-va-active">
          <span>Card number</span>
          <strong>3712 •••• ••••</strong>
        </div>
        <div className="aig-va-cards">AMEX · VISA · MC · DISC</div>
      </div>
    ),
  },
  {
    brand: "Zara",
    badges: ["6", "7"],
    takeaways: [
      "Green indicator confirms completed fields.",
      "Inline error border + helper copy on missing card details.",
    ],
    renderMock: () => (
      <div className="aig-bm-mock">
        <div className="aig-zara-field is-ok">
          <span>John Cheung</span>
          <i className="aig-dot-ok" />
        </div>
        <div className="aig-zara-field is-err">
          <span>Card Details</span>
          <i className="aig-dot-err" />
        </div>
        <div className="aig-zara-err-msg">Please add your credit card number.</div>
      </div>
    ),
  },
  {
    brand: "PayPal",
    badges: ["8"],
    takeaways: ["Inline CVV back-of-card visual hint inside the field."],
    renderMock: () => (
      <div className="aig-bm-mock aig-mock-center">
        <div className="aig-pp-field">
          <span>CSC (3 digits)</span>
          <span className="aig-pp-card-icon" aria-hidden="true">
            <i />
            <b>123</b>
          </span>
        </div>
      </div>
    ),
  },
  {
    brand: "Citi · Check Guide",
    badges: ["9", "10"],
    takeaways: [
      "Check diagram maps routing & account numbers visually.",
      "Requires re-entering account number to prevent ACH errors.",
    ],
    renderMock: () => (
      <div className="aig-bm-mock">
        <div className="aig-citi-check">
          <span className="aig-micr">⑆ 123456789 ⑆ 1234567890 ⑈</span>
        </div>
        <div className="aig-citi-inputs">
          <span>Routing #*</span>
          <span>Account #*</span>
          <span>Re-Enter Acct #*</span>
        </div>
      </div>
    ),
  },
  {
    brand: "American Express",
    badges: ["11"],
    takeaways: ["Oversized, prominent payment amount anchors the hierarchy."],
    renderMock: () => (
      <div className="aig-bm-mock aig-amex-mock">
        <small>Payment Due · By Aug 31</small>
        <div className="aig-amex-amt">$67<sup>11</sup></div>
        <div className="aig-amex-btn">Make Payment</div>
      </div>
    ),
  },
];

export const AigCompetitiveAnalysis = ({ onZoom }) => {
  return (
    <div className="project-section mc-aig-bm-section">
      <div className="section-content">
        <div className="mc-ia-header-row">
          <div>
            <span className="mc-section-eyebrow">
              Benchmarking · 9 Payment Patterns &amp; 11 UX Callouts
            </span>
            <h2 className="section-title" style={{ marginBottom: "0.5rem" }}>
              Competitive Analysis
            </h2>
            <p className="mc-suite-lead" style={{ margin: 0 }}>
              Analyzed best-in-class payment interactions across retail, travel,
              and financial apps before our onsite Charlotte whiteboarding sprint
              with stakeholders and engineering.
            </p>
          </div>
          {onZoom && (
            <button
              type="button"
              className="mc-vwo-zoom-btn"
              onClick={() =>
                onZoom({
                  src: "/images/projects/aig-digital-payment/competitive-analysis.png",
                  caption: "Original Competitive Analysis Tearsheet (9 Benchmarks)",
                })
              }
            >
              Inspect Original Tearsheet ⤢
            </button>
          )}
        </div>

        <div className="aig-comp-grid">
          {COMP_CARDS.map((card) => (
            <article key={card.brand} className="aig-bm-card">
              <div className="aig-bm-card-head">
                <h4>{card.brand}</h4>
                <div className="aig-bm-badges">
                  {card.badges.map((b) => (
                    <span key={b} className="aig-bm-num">
                      {b}
                    </span>
                  ))}
                </div>
              </div>
              {card.renderMock()}
              <ul className="aig-bm-notes">
                {card.takeaways.map((note, idx) => (
                  <li key={idx}>{note}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
};

export const AigAutoPayResearch = ({ onZoom }) => {
  return (
    <div className="project-section mc-aig-bm-section">
      <div className="section-content">
        <div className="mc-ia-header-row">
          <div>
            <span className="mc-section-eyebrow">
              Auto-Pay Research · Citi Pattern Selected
            </span>
            <h2 className="section-title" style={{ marginBottom: "0.5rem" }}>
              Enrolling in Auto-Pay Flow Research
            </h2>
            <p className="mc-suite-lead" style={{ margin: 0 }}>
              Recurring payments weren&apos;t in the original brief, so we
              proactively benchmarked four major banks and selected{" "}
              <strong>Citi</strong> as the clearest fit for AIG&apos;s policy
              payment model.
            </p>
          </div>
          {onZoom && (
            <button
              type="button"
              className="mc-vwo-zoom-btn"
              onClick={() =>
                onZoom({
                  src: "/images/projects/aig-digital-payment/citi-autopay.png",
                  caption: "Original Citi Enrolling in AutoPay Annotated Research",
                })
              }
            >
              Inspect Original Research ⤢
            </button>
          )}
        </div>

        <div className="aig-bank-chips">
          <span>Chase</span>
          <span className="is-selected">Citi · Selected Model</span>
          <span>American Express</span>
          <span>Bank of America</span>
        </div>

        <div className="aig-autopay-grid">
          {/* Card 01 */}
          <article className="aig-bm-card">
            <div className="aig-bm-card-head">
              <h4>Manage AutoPay Overview</h4>
              <div className="aig-bm-badges">
                <span className="aig-bm-num">1</span>
              </div>
            </div>
            <div className="aig-bm-mock">
              <div className="aig-ap-table-head">
                <span>Card Number</span>
                <span>Status</span>
                <span>Action</span>
              </div>
              {["•••• 3041", "•••• 1106", "•••• 8489"].map((num) => (
                <div key={num} className="aig-ap-table-row">
                  <span>{num}</span>
                  <span>—</span>
                  <strong className="aig-ap-link">+ Enroll</strong>
                </div>
              ))}
            </div>
            <ul className="aig-bm-notes">
              <li>Overview of linked accounts with clear one-click AutoPay enrollment.</li>
            </ul>
          </article>

          {/* Card 02 */}
          <article className="aig-bm-card">
            <div className="aig-bm-card-head">
              <h4>Payment Type &amp; &ldquo;Other Amount&rdquo; Guardrail</h4>
              <div className="aig-bm-badges">
                <span className="aig-bm-num">2</span>
                <span className="aig-bm-num">3</span>
              </div>
            </div>
            <div className="aig-bm-mock aig-ap-type-grid">
              <div className="aig-ap-radios">
                <div>○ Last Statement Balance</div>
                <div>○ Minimum Payment Due</div>
                <div className="is-checked">◉ Other Amount</div>
                <div className="aig-ap-dollar">$ _____ ?</div>
              </div>
              <div className="aig-ap-tooltip">
                If less than minimum due, automatic payment adjusts up to help
                you avoid late fees.
              </div>
            </div>
            <ul className="aig-bm-notes">
              <li>Supports flexible payment options with an inline tooltip clarifying &ldquo;Other Amount&rdquo;.</li>
            </ul>
          </article>

          {/* Card 03 */}
          <article className="aig-bm-card">
            <div className="aig-bm-card-head">
              <h4>Billing Cycle Split Options</h4>
              <div className="aig-bm-badges">
                <span className="aig-bm-num">4</span>
              </div>
            </div>
            <div className="aig-bm-mock">
              <div className="aig-ap-dd-label">
                How often would you like to pay each billing cycle?
              </div>
              <div className="aig-ap-select">The amount in 1 payment ▾</div>
              <div className="aig-ap-menu">
                <div className="is-hi">The amount in 1 payment</div>
                <div>The amount split into 2 equal payments</div>
              </div>
            </div>
            <ul className="aig-bm-notes">
              <li>Lets users choose single or split installment billing cycles cleanly.</li>
            </ul>
          </article>

          {/* Card 04 */}
          <article className="aig-bm-card">
            <div className="aig-bm-card-head">
              <h4>Flexible Payment Date Window</h4>
              <div className="aig-bm-badges">
                <span className="aig-bm-num">5</span>
              </div>
            </div>
            <div className="aig-bm-mock">
              <div className="aig-ap-dd-label">Payment Date(s):</div>
              <div className="aig-ap-select">On Due Date — 7th ▾</div>
              <div className="aig-ap-menu">
                <div>5 eligible day(s) before due date — 2nd</div>
                <div>6 eligible day(s) before due date — 1st</div>
                <div className="is-hi">8 eligible day(s) before due date — 27th</div>
              </div>
            </div>
            <ul className="aig-bm-notes">
              <li>Flexible scheduling up to 8 eligible days away from the due date.</li>
            </ul>
          </article>
        </div>
      </div>
    </div>
  );
};
