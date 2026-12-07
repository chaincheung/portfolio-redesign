import React from "react";
import { SproutUserFlowMap } from "./SproutUserFlowMap.jsx";

const CASE_STUDY_HIGHLIGHTS = {
  "yellowheart-app": {
    eyebrow: "Blockchain Ticketing & Media Wallet · Impact & Architecture",
    metrics: [
      { value: "27K+", label: "Web3 Users Onboarded" },
      { value: "70K+", label: "NFTs Minted" },
      { value: "~10K", label: "Event Tickets Redeemed" },
      { value: "2 Apps", label: "Fan Wallet + Door Scanner" },
    ],
    usersIntro:
      "Grounded in live Discord user interviews across fans, artists, and crypto natives — clarifying why seamless ticket access and desktop-to-mobile wallet sync mattered more than Web3 jargon.",
    personas: [
      {
        num: "01",
        name: "Music & Sports Fan",
        role: "Primary Ticketholder",
        accent: "#F59E0B",
        summary:
          "Buys concert or sports tickets on the marketplace and wants instant mobile access at the venue door without memorizing private keys.",
        pain:
          "Creating a separate mobile wallet than desktop caused purchased tickets to appear missing right before an event.",
        surfaces: "Ticket Wallet · Spinning QR · Transfer Flow",
      },
      {
        num: "02",
        name: "Music NFT Creator",
        role: "Artist & Drop Partner",
        accent: "#FF4D3D",
        summary:
          "Launches video tickets, exclusive albums, and digital collectibles to reward superfans and engage attendees before and after shows.",
        pain:
          "Mixing playable music albums inside the raw ticket list diluted both event entry speed and media playback.",
        surfaces: "Media Wallet · Video Tickets · Fan Messaging",
      },
      {
        num: "03",
        name: "Crypto Enthusiast",
        role: "Web3 Native & Venue Staff",
        accent: "#2DD4BF",
        summary:
          "Expects true decentralized self-custody, fast peer-to-peer transfers to friends, and reliable on-site door redemption and badge printing.",
        pain:
          "Early redemption prototypes lacked instant success/error color cues, confirmation safeguards, and role-based usher vs. box-office views.",
        surfaces: "QR Wallet Sync · Redemption App · Bluetooth Badges",
      },
    ],
    flowsIntro:
      "Mapped from Nick's Scope Miami ticket journey and live on-site venue observation — covering purchase-to-door handoff and usher scanning.",
    flows: [
      {
        name: "Purchase, Sync & Transfer NFT Ticket",
        persona: "Music & Sports Fan (Nick's Scope Miami Journey)",
        goal: "Sync desktop marketplace purchases onto mobile, send a ticket to a late friend, and enter the venue smoothly.",
        nodes: [
          { id: "y1", type: "screen", label: "Desktop Marketplace" },
          { id: "y2", type: "action", label: "Buys 3 NFT tickets" },
          { id: "y3", type: "screen", label: "Mobile Wallet App" },
          { id: "y4", type: "action", label: "Scans QR to sync wallet" },
          { id: "y5", type: "screen", label: "Event Ticket Wallet" },
        ],
        branchFrom: "y5",
        branches: [
          [
            { id: "y6", type: "action", label: "Pastes friend's address & sends" },
            { id: "y7", type: "screen", label: "Friend receives ticket" },
          ],
          [
            { id: "y8", type: "action", label: "Taps spinning QR at door" },
            { id: "y9", type: "screen", label: "Ticket verified & admitted" },
          ],
        ],
      },
      {
        name: "Through The Door · Venue Redemption",
        persona: "Usher & Box Office Staff",
        goal: "Validate spinning QR codes at speed with clear visual feedback and optional Bluetooth conference badge printing.",
        nodes: [
          { id: "d1", type: "screen", label: "Redemption App" },
          { id: "d2", type: "action", label: "Selects Usher or Box Office role" },
          { id: "d3", type: "action", label: "Scans attendee spinning QR" },
          { id: "d4", type: "screen", label: "Green / Red status check" },
        ],
        branchFrom: "d4",
        branches: [
          [
            { id: "d5", type: "action", label: "Confirms valid scan" },
            { id: "d6", type: "screen", label: "Entry logged + Bluetooth badge" },
          ],
          [
            { id: "d7", type: "action", label: "Checks box office report" },
            { id: "d8", type: "screen", label: "Live usage pie chart" },
          ],
        ],
      },
    ],
  },

  "relationshipscience-com": {
    eyebrow: "B2B Relationship Intelligence · Impact & Architecture",
    metrics: [
      { value: "10M+", label: "Verified Decision Makers" },
      { value: "7", label: "Enterprise Verticals" },
      { value: "12", label: "Moderated Test Subjects" },
      { value: "3+ min", label: "Target Session Engagement" },
    ],
    usersIntro:
      "Informed by stakeholder interviews, competitive benchmarks (LinkedIn, BoardEx, RelPro), and 7 vertical user profiles — pinpointing why Google search visitors bounced before discovering RelSci's full platform.",
    personas: [
      {
        num: "01",
        name: "Enterprise Dealmaker",
        role: "Private Equity · B2B · Legal",
        accent: "#60A5FA",
        summary:
          "Lands on a profile page via Google search looking for an executive's network, board seats, and warm introduction paths.",
        pain:
          "Profile pages buried the Relationships module beneath News and dumped all data at once — causing endless scrolling and low trial signups.",
        surfaces: "Profile Pages · Relationships Module · Trial Funnel",
      },
      {
        num: "02",
        name: "Strategic Advisor",
        role: "Management Consulting · Wealth",
        accent: "#FF4D3D",
        summary:
          "Evaluates institutional connections and decision-maker overlap to prepare client outreach and unlock warm referrals.",
        pain:
          "Homepage value propositions were unclear and failed to educate visitors on how RelSci differed from LinkedIn.",
        surfaces: "Homepage · What Is RelSci · Product Suite",
      },
      {
        num: "03",
        name: "Institutional Leader",
        role: "Non-Profit · Higher Education",
        accent: "#2DD4BF",
        summary:
          "Maps donor boards, alumni executives, and shared affiliations across organizations to support fundraising and partnerships.",
        pain:
          "High Pro churn driven by unclear platform capabilities and missing cross-navigation to related profiles and industry reports.",
        surfaces: "Search People & Orgs · Similar Profiles · Reports",
      },
    ],
    flowsIntro:
      "Mapped around the primary organic entry point (Google Search → Profile Page) and the product education funnel designed to reduce churn and grow Pro trials.",
    flows: [
      {
        name: "Organic Search → Profile Teaser → Free Trial",
        persona: "Enterprise Dealmaker (Primary Entry Point)",
        goal: "Deliver immediate verified value on profile pages while guiding visitors into product education and 30-day trial conversion.",
        nodes: [
          { id: "rs1", type: "screen", label: "Google Search" },
          { id: "rs2", type: "action", label: "Clicks target executive profile" },
          { id: "rs3", type: "screen", label: "RelSci Profile Page" },
          { id: "rs4", type: "action", label: "Scans top 3 relationship listings" },
        ],
        branchFrom: "rs4",
        branches: [
          [
            { id: "rs5", type: "action", label: "Clicks Unlock More / Upsell" },
            { id: "rs6", type: "screen", label: "RelSci Education → 30d Trial" },
          ],
          [
            { id: "rs7", type: "action", label: "Clicks similar profile or carousel" },
            { id: "rs8", type: "screen", label: "Deeper session + Pro discovery" },
          ],
        ],
      },
      {
        name: "Homepage Orientation & Suite Discovery",
        persona: "Strategic Advisor & Institutional Leader",
        goal: "Clarify what RelSci does within seconds and route visitors to the right product offering via card-sorted IA.",
        nodes: [
          { id: "rs9", type: "screen", label: "RelSci Homepage" },
          { id: "rs10", type: "action", label: "Reads clear value proposition" },
          { id: "rs11", type: "action", label: "Searches person or explores suite" },
          { id: "rs12", type: "screen", label: "What Is RelSci / Products" },
        ],
        branchFrom: "rs12",
        branches: [
          [
            { id: "rs13", type: "action", label: "Reviews vertical case studies" },
            { id: "rs14", type: "screen", label: "Enterprise demo request" },
          ],
          [
            { id: "rs15", type: "action", label: "Starts self-serve trial" },
            { id: "rs16", type: "screen", label: "Pro onboarding flow" },
          ],
        ],
      },
    ],
  },

  "relsci-radar": {
    eyebrow: "Enterprise Contact Intelligence · Impact & Architecture",
    metrics: [
      { value: "400+", label: "Colleague Network Scale" },
      { value: "6", label: "Enterprise Test Subjects" },
      { value: "5", label: "Verticals Validated" },
      { value: "2-Click", label: "Week / Month Switch" },
    ],
    usersIntro:
      "Enterprise user interviews uncovered critical ergonomic and cognitive issues for 45+ executives — stacked tab bars, heavy toolbars stealing canvas space, hidden dropdown view switches, and cramped targets.",
    personas: [
      {
        num: "01",
        name: "Enterprise Executive (45+)",
        role: "Business Development · Consulting",
        accent: "#8B5CF6",
        summary:
          "Prepares each morning for upcoming external meetings and needs to see who inside a 400-person firm last spoke with the target company.",
        pain:
          "Tiny UI elements, stacked tabs, redundant 'My Agenda' labels, and dropdown view toggles slowed down daily meeting prep.",
        surfaces: "Calendar Dashboard · Interactions Module · Pre-Filled Email",
      },
      {
        num: "02",
        name: "Partner & Legal Lead",
        role: "Legal · Private Equity",
        accent: "#FF4D3D",
        summary:
          "Needs clean printable meeting briefings for specific dates and fast control over contact interaction strength scores.",
        pain:
          "Heavy high-contrast toolbars crowded core calendar content and buried report printing workflows.",
        surfaces: "Print Briefing Flow · Strength Controls · Mobile App",
      },
      {
        num: "03",
        name: "Non-Profit Director",
        role: "Institutional Development",
        accent: "#2DD4BF",
        summary:
          "Coordinates donor outreach across colleagues so board members and partners never receive uncoordinated cold emails.",
        pain:
          "Static relationship totals took prime screen space without helping identify the most recent colleague interaction.",
        surfaces: "Company Profile · Colleague History · Mobile Parity",
      },
    ],
    flowsIntro:
      "Mapped from Andrew Jaffe's Tuesday 9AM Microsoft meeting prep journey and the Print Briefing Report workflow validated across 6 enterprise users.",
    flows: [
      {
        name: "Prepare for an Upcoming Client Meeting",
        persona: "Enterprise Executive (Andrew Jaffe · 9AM → 1PM Meeting)",
        goal: "Identify which colleague most recently interacted with Microsoft and coordinate warm context before the 1PM call.",
        nodes: [
          { id: "rd1", type: "screen", label: "Email Calendar (1PM)" },
          { id: "rd2", type: "action", label: "Opens RelSci Radar agenda" },
          { id: "rd3", type: "action", label: "Clicks Microsoft attendee link" },
          { id: "rd4", type: "screen", label: "Company Profile" },
        ],
        branchFrom: "rd4",
        branches: [
          [
            { id: "rd5", type: "action", label: "Finds last colleague interaction" },
            { id: "rd6", type: "screen", label: "Launches pre-filled email" },
          ],
          [
            { id: "rd7", type: "action", label: "Updates interaction strength" },
            { id: "rd8", type: "screen", label: "Contact intel refreshed" },
          ],
        ],
      },
      {
        name: "Generate & Print Meeting Briefing Report",
        persona: "Partner & Legal Lead",
        goal: "Switch effortlessly between Week and Month views, select specific dates, and export a clean meeting briefing.",
        nodes: [
          { id: "rd9", type: "screen", label: "Radar Month / Week" },
          { id: "rd10", type: "action", label: "Toggles direct Week / Month view" },
          { id: "rd11", type: "action", label: "Selects target date range" },
          { id: "rd12", type: "screen", label: "Briefing Preview" },
          { id: "rd13", type: "action", label: "Clicks Print Report" },
          { id: "rd14", type: "screen", label: "Formatted PDF Briefing" },
        ],
      },
    ],
  },

  audiyo: {
    eyebrow: "Voice-First Social Media iOS App · Impact & Architecture",
    metrics: [
      { value: "18–24", label: "Core Social Demographic" },
      { value: "2+ hrs", label: "Daily Social Usage Target" },
      { value: "4 Apps", label: "Social Models Dissected" },
      { value: "3-Track", label: "CoLab Audio Mixing" },
    ],
    usersIntro:
      "Surveyed heavy 18–24 social users and benchmarked Soundbyte, Twitter, Instagram, and Snapchat to design a voice-first community prototype built for spontaneous recording, saved playback, and effortless sharing.",
    personas: [
      {
        num: "01",
        name: "Elijah — Campus Creator",
        role: "Primary Persona · College Student",
        accent: "#FF4D3D",
        summary:
          "Hangs out on campus with friends, checks who listened to his clips, replays saved Audiyos, and records spontaneous guitar & voice moments.",
        pain:
          "Early tap-start/stop/play recording felt awkward compared to hold-to-record, and multi-screen share menus slowed spontaneous posting.",
        surfaces: "Hold-to-Record · Saved Audiyos · Home Feed",
      },
      {
        num: "02",
        name: "Social Explorer & Listener",
        role: "Daily Feed Consumer",
        accent: "#F59E0B",
        summary:
          "Discovers trending audio clips, podcast excerpts, and friends' voice updates — expecting crisp waveform visuals and recognizable icons.",
        pain:
          "Unfamiliar metaphors (like a fire icon for Favorites) and text-free nav icons confused first-time testers.",
        surfaces: "Activity Feed · Favorites · Podcast Downloads",
      },
      {
        num: "03",
        name: "CoLab Collaborator",
        role: "Multi-Track Creator",
        accent: "#2DD4BF",
        summary:
          "Mixes up to 3 Audiyo clips together with friends via Inbox CoLab requests and shares finished waves across external social channels.",
        pain:
          "Forced pre-selected categories felt rigid compared to hashtags, and CoLab requests needed a clear home inside the Profile Inbox.",
        surfaces: "Me Profile · Inbox CoLab · Single-Screen Share",
      },
    ],
    flowsIntro:
      "Mapped from Elijah's live campus afternoon journey and the usability-tested redesign of the Sharing flow (from 4 fragmented screens down to one inline flow).",
    flows: [
      {
        name: "Notification → Saved Replay → Record Live Clip",
        persona: "Elijah — Campus Creator",
        goal: "Jump from a listener notification to saved favorites, then capture and publish a live guitar clip with cropped cover photo.",
        nodes: [
          { id: "au1", type: "screen", label: "Push Notification" },
          { id: "au2", type: "action", label: "Checks listeners & saved clips" },
          { id: "au3", type: "action", label: "Holds button to record clip" },
          { id: "au4", type: "screen", label: "Audiyo Wave Editor" },
        ],
        branchFrom: "au4",
        branches: [
          [
            { id: "au5", type: "action", label: "Snaps & crops photo + titles" },
            { id: "au6", type: "screen", label: "Published to Home Feed" },
          ],
          [
            { id: "au7", type: "action", label: "Applies audio filter / podcast" },
            { id: "au8", type: "screen", label: "Enhanced wave saved" },
          ],
        ],
      },
      {
        name: "Streamlined Single-Screen Sharing & CoLab",
        persona: "Elijah & CoLab Collaborator",
        goal: "Eliminate back-and-forth sub-screens by letting users add hashtags, tag people, and set location inline before posting.",
        nodes: [
          { id: "au9", type: "screen", label: "Audiyo Created" },
          { id: "au10", type: "action", label: "Adds hashtags, tags & location" },
          { id: "au11", type: "action", label: "Chooses Listeners or CoLab" },
          { id: "au12", type: "screen", label: "Post Live + Share Overlay" },
        ],
      },
    ],
  },

  "aig-digital-payment": {
    eyebrow: "White-Label FinTech Payments Engine · Impact & Architecture",
    metrics: [
      { value: "White-Label", label: "AIG Ecosystem Standard" },
      { value: "4 Banks", label: "Auto-Pay Flows Benchmarked" },
      { value: "9 Users", label: "UserZoom Study Cohort" },
      { value: "6 Flows", label: "3-Stage Iterated Screens" },
    ],
    usersIntro:
      "Kicked off with an onsite Charlotte, NC sprint alongside engineering and stakeholders, followed by banking Auto-Pay benchmarks (Chase, Citi, Amex, BofA) and moderated UserZoom testing with 9 participants.",
    personas: [
      {
        num: "01",
        name: "Policyholder Paying a Bill",
        role: "Primary Payer",
        accent: "#50C878",
        summary:
          "Signs in to check policy balances and quickly settle a payment due without navigating dense insurance menus.",
        pain:
          "Placing Payment Date before Payment Method caused all UserZoom testers to miss changing the date, and 'Expiry' jargon slowed card entry.",
        surfaces: "Policy Dashboard · Pay Now Bar · Make a Payment",
      },
      {
        num: "02",
        name: "Auto-Pay Enrollee",
        role: "Recurring Payment User",
        accent: "#FF4D3D",
        summary:
          "Links a checking/savings account or credit card once and enrolls in recurring Auto-Pay — sometimes specifying a custom amount.",
        pain:
          "Routing numbers, multi-bank CVV locations, and bouncing to a separate page for 'Other Amount' created avoidable form anxiety.",
        surfaces: "Add Bank / Card · Inline Other Amount · Auto-Pay",
      },
      {
        num: "03",
        name: "AIG Product & Sales Teams",
        role: "Internal Ecosystem Adopters",
        accent: "#60A5FA",
        summary:
          "Needs a clean, product-neutral Digital Payments Interface that can plug seamlessly into every AIG digital line of business.",
        pain:
          "Fragmented legacy payment experiences created inconsistent patterns, unclear CTAs, and repeated engineering effort across teams.",
        surfaces: "Modular DPI System · Design Standards",
      },
    ],
    flowsIntro:
      "Mapped from the Charlotte sprint whiteboard flows and refined through three design iterations and UserZoom validation findings.",
    flows: [
      {
        name: "Policy Dashboard → Make a Payment",
        persona: "Policyholder Paying a Bill",
        goal: "Surface the Payment Due alert clearly, order Method before Date, highlight Payment Amount in green, and provide a clear exit at any step.",
        nodes: [
          { id: "ag1", type: "screen", label: "Payments Dashboard" },
          { id: "ag2", type: "action", label: "Clicks Pay Now due alert" },
          { id: "ag3", type: "screen", label: "Select Payment Method" },
          { id: "ag4", type: "action", label: "Confirms date & green amount" },
        ],
        branchFrom: "ag4",
        branches: [
          [
            { id: "ag5", type: "action", label: "Submits verified payment" },
            { id: "ag6", type: "screen", label: "Payment confirmed" },
          ],
          [
            { id: "ag7", type: "action", label: "Taps top-right close icon" },
            { id: "ag8", type: "screen", label: "Returns to Dashboard safely" },
          ],
        ],
      },
      {
        name: "Add Bank / Card & Enroll in Auto-Pay",
        persona: "Auto-Pay Enrollee",
        goal: "Reduce input friction with Google Address Autocomplete, auto-detected bank logos, inline CVV hints, and inline 'Other Amount' entry.",
        nodes: [
          { id: "ag9", type: "screen", label: "Add Account / Card" },
          { id: "ag10", type: "action", label: "Picks Checking, Savings, or Card" },
          { id: "ag11", type: "action", label: "Enters routing / expiration info" },
          { id: "ag12", type: "screen", label: "Validated Green Checkmarks" },
        ],
        branchFrom: "ag12",
        branches: [
          [
            { id: "ag13", type: "action", label: "Enrolls in standard Auto-Pay" },
            { id: "ag14", type: "screen", label: "Recurring schedule active" },
          ],
          [
            { id: "ag15", type: "action", label: "Enters Other Amount inline" },
            { id: "ag16", type: "screen", label: "Custom Auto-Pay saved" },
          ],
        ],
      },
    ],
  },
};

export const CaseStudyHighlights = ({ projectSlug }) => {
  const data = CASE_STUDY_HIGHLIGHTS[projectSlug];
  if (!data) return null;

  return (
    <div className="mc-suite-study mc-case-highlights">
      {/* 1. Impact & Scope Snapshot */}
      <section className="mc-suite-block">
        <div className="mc-suite-header">
          <span className="mc-section-eyebrow">{data.eyebrow}</span>
          <h2 className="mc-suite-heading">Project Snapshot</h2>
        </div>

        <div className="mc-metrics-strip">
          {data.metrics.map((m) => (
            <div key={m.label} className="mc-metric-card">
              <div className="mc-metric-val">{m.value}</div>
              <div className="mc-metric-label">{m.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* 2. Who We Designed For (Personas) */}
      <section className="mc-suite-block">
        <div className="mc-suite-header">
          <span className="mc-section-eyebrow">Users &amp; Research</span>
          <h2 className="mc-suite-heading">Who We Designed For</h2>
          <p className="mc-suite-lead">{data.usersIntro}</p>
        </div>

        <div className="mc-personas-grid">
          {data.personas.map((persona) => (
            <article key={persona.num} className="mc-persona-card">
              <div className="mc-persona-head">
                <span
                  className="mc-persona-num"
                  style={{ color: persona.accent }}
                >
                  {persona.num}
                </span>
                <span className="mc-persona-role">{persona.role}</span>
              </div>
              <h3 className="mc-persona-name">{persona.name}</h3>
              <p className="mc-persona-summary">{persona.summary}</p>
              <div className="mc-persona-pain">
                <span className="mc-persona-pain-label">Core Pain</span>
                <p>{persona.pain}</p>
              </div>
              <div className="mc-persona-surfaces">{persona.surfaces}</div>
            </article>
          ))}
        </div>
      </section>

      {/* 3. Core User Flows */}
      <section className="mc-suite-block">
        <div className="mc-suite-header">
          <span className="mc-section-eyebrow">
            Interaction Architecture · Screen / Action Flows
          </span>
          <h2 className="mc-suite-heading">Core User Flows</h2>
          <p className="mc-suite-lead">{data.flowsIntro}</p>
        </div>

        <div className="user-flows-legend" aria-hidden="true">
          <span className="user-flows-legend-item user-flows-legend-screen">
            Screen / state
          </span>
          <span className="user-flows-legend-item user-flows-legend-action">
            User action
          </span>
        </div>

        <div className="user-flows-list">
          {data.flows.map((flow, flowIdx) => (
            <article key={flow.name} className="user-flow-block mc-flow-card">
              <header className="user-flow-header">
                <span className="user-flow-index" aria-hidden="true">
                  {String(flowIdx + 1).padStart(2, "0")}
                </span>
                <div className="user-flow-heading">
                  <h3 className="user-flow-name">{flow.name}</h3>
                  {flow.persona && (
                    <p className="user-flow-persona">{flow.persona}</p>
                  )}
                  {flow.goal && <p className="user-flow-goal">{flow.goal}</p>}
                </div>
              </header>
              <SproutUserFlowMap
                flow={flow}
                mapId={`${projectSlug}-flow-${flowIdx}`}
              />
            </article>
          ))}
        </div>
      </section>
    </div>
  );
};
