import React, { useState } from "react";
import { SproutUserFlowMap } from "./SproutUserFlowMap.jsx";

const AIG_FLOWS = [
  {
    id: "add-card",
    tabLabel: "01 · Add Credit Card",
    name: "Payment Utility · Adding Credit Card Information",
    persona: "Policyholder · Card Setup (Scan or Manual)",
    goal: "Support both fast camera card scanning and manual entry, then optionally save and set the card as default before confirmation.",
    takeaway:
      "Scanning a card jumps straight from Name on Card to Security Code — skipping manual card number and expiration entry. 'Make Default' appears only when more than one payment method is saved.",
    originalSrc: "/images/projects/aig-digital-payment/user-flows.png",
    originalCaption: "Original AIG Payment Utility — Add Card & Bank Account Flow",
    nodes: [
      { id: "ac1", type: "screen", label: "Make a Payment Page" },
      { id: "ac2", type: "action", label: "Scan Card or Enter Manually" },
      { id: "ac3", type: "action", label: "Enters Name, Card #, Exp & CVV" },
      { id: "ac4", type: "screen", label: "Review & Submit" },
    ],
    branchFrom: "ac4",
    branches: [
      [
        { id: "ac5", type: "action", label: "Save for Future → Make Default" },
        { id: "ac6", type: "screen", label: "Confirmation Message" },
      ],
      [
        { id: "ac7", type: "action", label: "Submit One-Time Card" },
        { id: "ac8", type: "screen", label: "Confirmation Message" },
      ],
    ],
  },
  {
    id: "add-bank",
    tabLabel: "02 · Add Bank Account",
    name: "Payment Utility · Adding a Bank Account",
    persona: "Policyholder · Checking Account Setup",
    goal: "Guide users cleanly through check scanning or routing/account entry with double-entry confirmation to prevent ACH failures.",
    takeaway:
      "Re-entering the checking account number catches typos before ACH submission, while 'Save for Future Use' + conditional 'Make Default' mirrors the credit card flow for consistency.",
    originalSrc: "/images/projects/aig-digital-payment/user-flows.png",
    originalCaption: "Original AIG Payment Utility — Add Card & Bank Account Flow",
    nodes: [
      { id: "ab1", type: "screen", label: "Make a Payment Page" },
      { id: "ab2", type: "action", label: "Scan Check or Enter Manually" },
      { id: "ab3", type: "action", label: "Name, Routing & Re-Enter Acct #" },
      { id: "ab4", type: "screen", label: "Review & Submit" },
    ],
    branchFrom: "ab4",
    branches: [
      [
        { id: "ab5", type: "action", label: "Save for Future → Make Default" },
        { id: "ab6", type: "screen", label: "Confirmation Message" },
      ],
      [
        { id: "ab7", type: "action", label: "Submit One-Time Checking" },
        { id: "ab8", type: "screen", label: "Confirmation Message" },
      ],
    ],
  },
  {
    id: "make-payment",
    tabLabel: "03 · Make a Payment",
    name: "Payment Utility · Make a Payment End-to-End",
    persona: "Policyholder · One-Time or Saved Method Checkout",
    goal: "Walk users from amount, payment method, and date confirmation through optional 2FA verification to multi-channel payment confirmation.",
    takeaway:
      "Users can enter from Make a Payment or Saved Payment Methods, add a new method inline without losing progress, pass optional 2FA verification, and receive Email, Site, SMS, or Paper notifications.",
    originalSrc: "/images/projects/aig-digital-payment/make-payment-flow.png",
    originalCaption: "Original AIG Payment Utility — Make a Payment Flow",
    nodes: [
      { id: "mp1", type: "screen", label: "Payment / Saved Method" },
      { id: "mp2", type: "action", label: "Confirm Amount, Method & Date" },
      { id: "mp3", type: "action", label: "Accept T&Cs → Review & Submit" },
      { id: "mp4", type: "screen", label: "2FA (if triggered) → Verify" },
    ],
    branchFrom: "mp4",
    branches: [
      [
        { id: "mp5", type: "action", label: "Verification Succeeds" },
        { id: "mp6", type: "screen", label: "Confirmation" },
        { id: "mp7", type: "screen", label: "Email / Site / SMS / Paper" },
      ],
      [
        { id: "mp8", type: "action", label: "Verification Fails" },
        { id: "mp9", type: "screen", label: "Payment Error → Retry" },
      ],
    ],
  },
];

export const AigUserFlows = ({ onZoom }) => {
  const [activeId, setActiveId] = useState(AIG_FLOWS[0].id);
  const current = AIG_FLOWS.find((f) => f.id === activeId) || AIG_FLOWS[0];

  return (
    <div className="project-section mc-rs-flow-section">
      <div className="section-content">
        <div className="mc-ia-header-row">
          <div>
            <span className="mc-section-eyebrow">
              Payment Utility · Sprint Architecture Flows
            </span>
            <h2 className="section-title" style={{ marginBottom: "0.5rem" }}>
              User Flows
            </h2>
            <p className="mc-suite-lead" style={{ margin: 0 }}>
              Mapped end-to-end white-label payment journeys across credit card
              setup, checking account enrollment, and verified payment checkout
              with multi-channel receipts.
            </p>
          </div>
          {onZoom && (
            <button
              type="button"
              className="mc-vwo-zoom-btn"
              onClick={() =>
                onZoom({
                  src: current.originalSrc,
                  caption: current.originalCaption,
                })
              }
            >
              Inspect Original Flowchart ⤢
            </button>
          )}
        </div>

        <div className="mc-rs-flow-tabs" role="tablist" aria-label="AIG Payment Utility user flows">
          {AIG_FLOWS.map((flow) => (
            <button
              key={flow.id}
              type="button"
              role="tab"
              aria-selected={flow.id === current.id}
              className={`mc-rs-flow-tab ${flow.id === current.id ? "is-active" : ""}`}
              onClick={() => setActiveId(flow.id)}
            >
              {flow.tabLabel}
            </button>
          ))}
        </div>

        <div className="mc-flow-card mc-rs-flow-card">
          <div className="mc-flow-card-head">
            <div>
              <span className="mc-flow-persona">{current.persona}</span>
              <h3 className="mc-flow-title">{current.name}</h3>
            </div>
            <div className="mc-flow-legend">
              <span className="mc-legend-item">
                <i className="mc-legend-screen" /> Screen / State
              </span>
              <span className="mc-legend-item">
                <i className="mc-legend-action" /> User Action
              </span>
            </div>
          </div>
          <p className="mc-flow-goal">{current.goal}</p>

          <SproutUserFlowMap flow={current} mapId={`aig-full-${current.id}`} />

          <div className="mc-rs-flow-foot">
            <div className="mc-rs-flow-takeaway">
              <span className="mc-rs-flow-takeaway-label">UX TAKEAWAY</span>
              <p>{current.takeaway}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
