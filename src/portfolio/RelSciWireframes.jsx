import React from "react";

const RelSciWfHeader = () => (
  <>
    <div className="rswf-topbar">
      <div className="rswf-logo" aria-label="RelSci">
        <span>R</span>
        <span>E</span>
        <span>L</span>
        <span>S</span>
        <span>C</span>
        <span>I</span>
      </div>
      <div className="rswf-nav-links">
        <span>DISCOVER ▾</span>
        <span>RELSCI PRO ▾</span>
        <span>ABOUT RELSCI ▾</span>
        <span>LOG IN</span>
      </div>
    </div>
    <div className="rswf-searchbar">
      <div className="rswf-news-btn">News Home</div>
      <div className="rswf-search-input">
        Search Profiles of People and Organizations by typing here
      </div>
      <div className="rswf-search-btn">Search</div>
    </div>
  </>
);

const WfCirclePlaceholder = ({ size = 72, cross = true, white = false }) => (
  <div
    className={`rswf-circle-ph ${white ? "is-white" : ""}`}
    style={{ width: size, height: size, minWidth: size }}
    aria-hidden="true"
  >
    {cross && (
      <svg viewBox="0 0 100 100" className="rswf-cross-svg">
        <line x1="15" y1="15" x2="85" y2="85" />
        <line x1="85" y1="15" x2="15" y2="85" />
      </svg>
    )}
  </div>
);

const WfUserIcon = () => (
  <svg viewBox="0 0 40 40" className="rswf-user-svg" aria-hidden="true">
    <circle cx="20" cy="20" r="18" fill="#FFFFFF" stroke="#8A8A8A" strokeWidth="1.5" />
    <circle cx="20" cy="14" r="5.5" fill="none" stroke="#8A8A8A" strokeWidth="1.5" />
    <path
      d="M10.5 31c1.6-4.8 5.2-7.2 9.5-7.2s7.9 2.4 9.5 7.2"
      fill="none"
      stroke="#8A8A8A"
      strokeWidth="1.5"
    />
  </svg>
);

export const RelSciWireframeHome = () => (
  <div className="rswf-page">
    <RelSciWfHeader />

    {/* Hero Band */}
    <section className="rswf-hero-band">
      <h4>The World&apos;s Most Powerful Database of Decision Makers</h4>
      <p>
        Relationship Science, also known as RelSci, aggregates deep and verified
        information on over 6 million influential decision makers and the 2
        million organizations with which they are associated.
      </p>
      <div className="rswf-hero-btns">
        <span className="rswf-btn-white">Learn More</span>
        <span className="rswf-btn-white">Start My Free Trial</span>
      </div>
    </section>

    {/* Feature Row 1 */}
    <section className="rswf-feature-row">
      <WfCirclePlaceholder size={76} />
      <div className="rswf-feature-copy">
        <h5>Ramp up your business strategy with our actionable News &amp; Alerts</h5>
        <p>
          RelSci Pro lets you create custom alerts on your target individuals and
          organizations. We even get you unrestricted access to content from
          200+ subscription services.
        </p>
        <span className="rswf-btn-gray">Explore RelSci News</span>
      </div>
    </section>

    {/* Feature Row 2 */}
    <section className="rswf-feature-row is-reverse">
      <div className="rswf-feature-copy is-right">
        <h5>
          Search over 6 million people and 1.5 million organizations in our
          database. Then see how you can connect to them.
        </h5>
        <p>
          Through verified public data, third party data partners, and a
          research team over 300 strong, RelSci creates deep and accurate
          profiles on people and companies so you can find your strongest
          connection paths.
        </p>
        <span className="rswf-btn-gray">Search People/Organization</span>
      </div>
      <WfCirclePlaceholder size={76} />
    </section>

    {/* Feature Row 3 */}
    <section className="rswf-feature-row">
      <WfCirclePlaceholder size={76} />
      <div className="rswf-feature-copy">
        <h5>
          Create a strong action plan with comprehensive and relevant business
          intelligence from RelSci Reports for your specific industry.
        </h5>
        <p>
          Whether you&apos;re in financial services, professional services,
          legal, or nonprofits, RelSci Reports compiles actionable intelligence
          on your target industry. Learn about the power players, whom to
          contact, and much more!
        </p>
        <span className="rswf-btn-gray">Explore RelSci Reports</span>
      </div>
    </section>

    {/* Bottom Video Section */}
    <section className="rswf-video-section">
      <h5>Harness the power of relationship capital</h5>
      <p>
        RelSci aggregates deep and comprehensive profiles on your target
        entities so you can unlock the power of your relationships and propel
        your career to the next level. We handle the science of relationships.
        You handle the art.
      </p>
      <div className="rswf-video-box" aria-label="Product overview video placeholder">
        <div className="rswf-play-circle">
          <svg viewBox="0 0 24 24" width="18" height="18">
            <polygon points="9,6 19,12 9,18" fill="none" stroke="#666666" strokeWidth="1.6" />
          </svg>
        </div>
      </div>
      <span className="rswf-btn-gray">Learn More About RelSci Pro</span>
    </section>
  </div>
);

export const RelSciWireframeProfile = () => (
  <div className="rswf-page rswf-page-gray">
    <RelSciWfHeader />

    <div className="rswf-shell">
      <aside className="rswf-sidebar">
        <div className="rswf-side-item is-active">
          <span>OVERVIEW</span>
          <i />
        </div>
        <div className="rswf-side-item">IN THE NEWS</div>
        <div className="rswf-side-item">RELATIONSHIPS</div>
        <div className="rswf-side-item">PATHS</div>
        <div className="rswf-side-item">CAREER HISTORY</div>
        <div className="rswf-side-item">BOARDS &amp; COMMITTEES</div>
      </aside>

      <div className="rswf-main">
        {/* Survey Banner */}
        <div className="rswf-survey-bar">
          <span className="rswf-survey-x">×</span>
          <span className="rswf-survey-copy">
            💡 <em>Not sure how we can help your business? Please answer 3 quick questions.</em>
          </span>
          <span className="rswf-survey-next">›</span>
        </div>

        {/* Profile Header */}
        <div className="rswf-profile-head">
          <div>
            <div className="rswf-profile-name">Jeffrey P. Parker</div>
            <div className="rswf-profile-role">Director at Villanova University</div>
            <div className="rswf-follow-btn">Follow</div>
            <div className="rswf-follow-sub">Receive News &amp; Alerts on this individual</div>
          </div>
          <div className="rswf-share-tag">SHARE ≺</div>
        </div>

        {/* Overview Card */}
        <div className="rswf-card">
          <div className="rswf-card-label is-underlined">OVERVIEW</div>
          <div className="rswf-kv-row">
            <span>Board Seats</span>
            <strong>1</strong>
          </div>
          <div className="rswf-kv-row">
            <span>Number of Relationships</span>
            <strong>This person is connected to 479 people.</strong>
          </div>
        </div>

        {/* Newsfeed Promo Carousel */}
        <div className="rswf-promo-carousel">
          <span className="rswf-carousel-arrow">‹</span>
          <div className="rswf-promo-card">
            <div className="rswf-news-icon">📰</div>
            <p>
              Creating a Newsfeed is the best research tool you can have. RelSci
              sends you actionable updates on the people or organizations.
            </p>
            <div className="rswf-promo-link">CLICK HERE TO CREATE A NEWSFEED</div>
            <div className="rswf-dots">
              <span />
              <span />
              <span className="is-on" />
              <span />
            </div>
          </div>
          <span className="rswf-carousel-arrow">›</span>
        </div>

        {/* In The News */}
        <div className="rswf-card">
          <div className="rswf-card-label">IN THE NEWS</div>
          <p className="rswf-small-copy">
            Jeffrey P. Parker is currently not in the news. Please check out
            similar articles.
          </p>
          <div className="rswf-three-boxes">
            <div>
              <small>SIMILAR INDUSTRY</small>
              <div className="rswf-gray-box" />
            </div>
            <div>
              <small>SIMILAR PROFILES</small>
              <div className="rswf-gray-box" />
            </div>
            <div>
              <small>PROFILES WITH SIMILAR TITLES</small>
              <div className="rswf-gray-box" />
            </div>
          </div>
          <div className="rswf-cta-strip">
            <span>See full news coverage and complete stories with RelSci Professional.</span>
            <span className="rswf-btn-light">See Full News Coverage</span>
          </div>
        </div>

        {/* Relationships (3 Teaser Rows) */}
        <div className="rswf-card">
          <div className="rswf-card-head-row">
            <span className="rswf-card-label">RELATIONSHIPS</span>
            <span className="rswf-head-action">VIEW THE RELATIONSHIP VISUALIZER</span>
          </div>
          {[0, 1, 2].map((r) => (
            <div key={r} className="rswf-skel-pair">
              <span className="rswf-skel-bar w-55" />
              <span className="rswf-skel-bar w-35" />
            </div>
          ))}
          <div className="rswf-cta-strip">
            <span>See more listings with RelSci Professional</span>
            <span className="rswf-btn-light">Show me more relationships</span>
          </div>
        </div>

        {/* Trending Profiles */}
        <div className="rswf-card">
          <div className="rswf-card-label">TRENDING PROFILES</div>
          <div className="rswf-five-tiles">
            {[0, 1, 2, 3, 4].map((t) => (
              <div key={t} className="rswf-tile" />
            ))}
          </div>
          <div className="rswf-cta-strip">
            <span>See all 1000+ Trending Profiles with RelSci Professional</span>
            <span className="rswf-btn-light">See All Trending Profiles</span>
          </div>
        </div>

        {/* Paths Diagram */}
        <div className="rswf-card">
          <div className="rswf-card-label">PATHS TO JEFFREY P. PARKER</div>
          <div className="rswf-paths-sub">Potential Connections via Relationship Science</div>
          <div className="rswf-paths-diagram">
            <div className="rswf-path-person">
              <WfUserIcon />
              <span>You</span>
            </div>
            <span className="rswf-path-line" />
            <span className="rswf-btn-light is-wide">See Connections</span>
            <span className="rswf-path-line" />
            <div className="rswf-path-person">
              <WfUserIcon />
              <span>Jeffrey P. Parker</span>
            </div>
          </div>
        </div>

        {/* Most Connected */}
        <div className="rswf-card">
          <div className="rswf-card-label">MOST CONNECTED</div>
          <div className="rswf-five-tiles">
            {[0, 1, 2, 3, 4].map((t) => (
              <div key={t} className="rswf-tile" />
            ))}
          </div>
          <div className="rswf-cta-strip">
            <span>See all 1000+ Most Connected Profiles with RelSci Professional</span>
            <span className="rswf-btn-light">Access All of Most Connected</span>
          </div>
        </div>

        {/* Career History & Boards */}
        <div className="rswf-card">
          <div className="rswf-card-label">CAREER HISTORY</div>
          <div className="rswf-skel-history">
            <span className="rswf-skel-bar w-25" />
            <div className="rswf-skel-stack">
              <span className="rswf-skel-bar w-100" />
              <span className="rswf-skel-bar w-100" />
              <span className="rswf-skel-bar w-85" />
            </div>
          </div>
        </div>

        <div className="rswf-card">
          <div className="rswf-card-label">BOARDS &amp; COMMITTEES</div>
          <div className="rswf-skel-history">
            <span className="rswf-skel-bar w-25" />
            <div className="rswf-skel-stack">
              <span className="rswf-skel-bar w-100" />
              <span className="rswf-skel-bar w-100" />
              <span className="rswf-skel-bar w-85" />
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
);

export const RelSciWireframeWhatIs = () => (
  <div className="rswf-page">
    <RelSciWfHeader />

    {/* Crossed Hero Banner */}
    <section className="rswf-hero-band is-crossed">
      <h4>What is RelSci?</h4>
      <p>
        RelSci is the ultimate relationship mapping and business development
        platform. Verified intelligence on over 6 million influential decision
        makers and 2 million organizations empowers teams to turn warm
        connections into opportunities.
      </p>
      <div className="rswf-hero-btns">
        <span className="rswf-btn-white">Start My Free Trial</span>
      </div>
    </section>

    <div className="rswf-shell">
      <aside className="rswf-sidebar">
        <div className="rswf-side-item is-active">
          <span>FOUNDER&apos;S STORY</span>
          <i />
        </div>
        <div className="rswf-side-item">SHOWCASE</div>
        <div className="rswf-side-item">DATA SOURCES</div>
        <div className="rswf-side-item">RELSCI TEAM</div>
        <div className="rswf-side-item">BLOG</div>
        <div className="rswf-side-item">EDITIONS</div>
      </aside>

      <div className="rswf-whatis-main">
        {/* Founder's Story */}
        <section className="rswf-wi-section rswf-founder-row">
          <WfCirclePlaceholder size={68} cross={false} />
          <div>
            <h5>Founder&apos;s Story</h5>
            <p>
              I&apos;m Neal, founder of RelSci. In 2004, I sold my first company
              to Standard and Poor&apos;s. Building and selling this company
              forced me to morph from a product guy into a salesman. I learned
              then that a critical part of doing business is knowing and getting
              in front of the right people.
            </p>
            <p>
              In 2010, I created RelSci, the product I wish I had when I really
              needed to get in front of the people who can get things done for a
              business. We raised $88 million by targeting powerful investors
              like Kenneth Langone, who immediately recognized that leveraging
              relationships to reach high-value target individuals was exactly
              how they&apos;d been successful in their careers.
            </p>
            <p>
              We&apos;ve now brought you that same competitive edge. Our
              relationship mapping tool empowers you to propel your career by
              discovering new relationships, advancing existing ones, and
              maximizing every opportunity.
            </p>
          </div>
        </section>

        {/* Relationship Capital */}
        <section className="rswf-wi-section is-centered">
          <h5>What is Relationship Capital</h5>
          <WfCirclePlaceholder size={46} cross={false} />
          <p>
            Relationship capital measures the real business value unlocked when
            an organization maps shared boards, alumni networks, prior
            colleagues, and warm introductions across decision makers.
          </p>
        </section>

        {/* Showcase */}
        <section className="rswf-wi-section is-gray-band">
          <h5 className="is-center-title">Showcase</h5>
          {[
            "Non-Profit Board & Donor Intelligence Case Study",
            "Institutional Fundraising & Warm Path Discovery Story",
            "Advisory & Consulting Executive Mapping Case Study",
          ].map((item, idx) => (
            <div key={idx} className="rswf-showcase-row">
              <WfCirclePlaceholder size={52} cross={false} white />
              <div>
                <p>
                  {item} — demonstrating how organizations translate verified
                  executive relationship paths into measurable outcomes.
                </p>
                <strong>Learn More</strong>
              </div>
            </div>
          ))}
        </section>

        {/* Data Sources */}
        <section className="rswf-wi-section is-centered">
          <h5>Data Sources</h5>
          <WfCirclePlaceholder size={46} cross={false} />
          <p>
            Proprietary web crawlers, curated news parsing, FactSet &amp;
            Morningstar feeds, and a 150+ in-house research team verify every
            profile.
          </p>
        </section>

        {/* RelSci Team 3x3 */}
        <section className="rswf-wi-section is-centered">
          <h5>RelSci Team</h5>
          <div className="rswf-team-grid">
            {Array.from({ length: 9 }).map((_, idx) => (
              <div key={idx} className="rswf-team-member">
                <WfCirclePlaceholder size={40} cross={false} />
                <strong>Emma Griffin</strong>
                <span>Chief Product Officer</span>
              </div>
            ))}
          </div>
        </section>

        {/* Blog Band */}
        <section className="rswf-wi-section is-gray-band rswf-blog-row">
          <WfCirclePlaceholder size={48} cross={false} white />
          <div>
            <h5>Blog</h5>
            <p>
              Insights on relationship capital, executive networks, and
              data-driven business development from the RelSci editorial team.
            </p>
            <span className="rswf-btn-white is-sm">Read Blog</span>
          </div>
        </section>

        {/* Editions */}
        <section className="rswf-wi-section is-centered">
          <div className="rswf-editions-grid">
            <div className="rswf-edition-col">
              <WfCirclePlaceholder size={42} cross={false} />
              <strong>Pro Edition</strong>
              <small>For Individual Use</small>
              <p>Reveal warm paths and custom news alerts on target leaders.</p>
              <span className="rswf-btn-gray is-full">Learn More</span>
            </div>
            <div className="rswf-edition-col">
              <WfCirclePlaceholder size={42} cross={false} />
              <strong>Enterprise Edition</strong>
              <small>For Organizational Use</small>
              <p>Pool company-wide relationship capital across teams and boards.</p>
              <span className="rswf-btn-gray is-full">Learn More</span>
            </div>
          </div>
          <div className="rswf-corp-link">Visit Corporate Site</div>
        </section>
      </div>
    </div>
  </div>
);

export const RelSciWireframeRenderer = ({ wfId }) => {
  if (wfId === "home") return <RelSciWireframeHome />;
  if (wfId === "profile") return <RelSciWireframeProfile />;
  if (wfId === "what-is") return <RelSciWireframeWhatIs />;
  return null;
};
