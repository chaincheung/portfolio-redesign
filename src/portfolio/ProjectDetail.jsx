import React, { useState, useEffect } from "react";
import { useParams, useNavigate, useSearchParams } from "react-router-dom";
import { PortfolioNav } from "./PortfolioNav.jsx";
import { CryptoAlertHero } from "./CryptoAlertHero.jsx";
import { CryptoAlertHeroCanvas } from "./CryptoAlertHeroCanvas.jsx";
import { SproutSuiteHero } from "./SproutSuiteHero.jsx";
import { SproutUserFlowMap } from "./SproutUserFlowMap.jsx";
import { SproutSuiteStudy } from "./SproutSuiteStudy.jsx";
import { CaseStudyHighlights } from "./CaseStudyHighlights.jsx";
import {
  RelSciAbTesting,
  RelSciStyleGuide,
  RelSciSitemap,
  RelSciConversionFlow,
  RadarPrintFlow,
} from "./RelSciArtifacts.jsx";
import { RelSciWireframeRenderer } from "./RelSciWireframes.jsx";
import { AigUserFlows } from "./AigUserFlows.jsx";
import { AigCompetitiveAnalysis, AigAutoPayResearch } from "./AigBenchmarks.jsx";
import {
  AudiyoElijahSpotlight,
  AudiyoCompMatrices,
  AudiyoUserAcquisition,
  AudiyoPrioritization,
  AudiyoScreenArchitecture,
} from "./AudiyoResearch.jsx";
import {
  AudiyoElijahStoryboard,
  AudiyoWireframeShowcase,
} from "./AudiyoShowcase.jsx";
import { MansaiStory } from "./MansaiStory.jsx";
import { AudiyoStory } from "./AudiyoStory.jsx";
import { AigStory } from "./AigStory.jsx";
import { RelSciStory } from "./RelSciStory.jsx";
import { RadarStory } from "./RadarStory.jsx";
import { useReducedMotion } from "./scrollKit";
import { ChapterMarker } from "./ChapterMarker.jsx";
import { CaseStudyBottomNav } from "./CaseStudyBottomNav.jsx";
import { PORTFOLIO_PROJECTS } from "./projectsData.js";
import "./portfolio.css";
import "./midnight-coral.css";

/** Random 50/50 between heroes 1 and 2 each page load. */
function pickCryptoHeroAb() {
  return Math.random() < 0.5 ? "1" : "2";
}

// projects with a scroll story
const STORIES = ["crypto-alert-system", "relsci-radar", "relationshipscience-com", "audiyo", "aig-digital-payment"];

export const ProjectDetail = () => {
  const { projectSlug, heroMode } = useParams();
  const story = STORIES.includes(projectSlug) ? projectSlug : "";
  const reducedMotion = useReducedMotion();
  // the story covers the first two sections (findings and redesign); without motion the page keeps them
  const audiyoStory = story === "audiyo" && !reducedMotion; // in place of the swipeable storyboard
  const aigStory = story === "aig-digital-payment" && !reducedMotion; // just before the iterations
  const relsciStory = story === "relationshipscience-com" && !reducedMotion; // in place of the site audit
  const radarStory = story === "relsci-radar" && !reducedMotion;
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [sliderIndices, setSliderIndices] = useState({});
  const [lightbox, setLightbox] = useState(null);

  useEffect(() => {
    if (!lightbox) return undefined;
    const onKeyDown = (e) => {
      if (e.key === "Escape") setLightbox(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightbox]);
  const [abHero] = useState(pickCryptoHeroAb);
  // Explicit /hero/1|2|3 or ?hero= overrides A/B (for testing). Path preferred — chat links strip ?query.
  const forcedHero = heroMode || searchParams.get("hero");
  const cryptoHeroMode = forcedHero || abHero;
  const showCanvasHero = cryptoHeroMode === "2" || cryptoHeroMode === "canvas";
  const showIsoHero = cryptoHeroMode === "3" || cryptoHeroMode === "iso";

  const projects = {
    "yellowheart-app": {
      title: "Yellowheart App",
      subtitle: "The world's first blockchain ticketing wallet",
      category: "Mobile App",
      color: "#FFD700",
      heroImage: "/images/hero/yellowheart-hero.jpg",
      description: "Yellowheart is a music streaming and ticketing platform that aims to revolutionize the way music artists and fans interact. The app allows fans to support their favorite artists directly by purchasing unique digital collectibles and exclusive content, in addition to concert tickets. This UX case study outlines the process of redesigning the Yellowheart app to enhance user engagement, improve the overall user experience, and increase user retention.",
      opportunity: "Seamlessly infuse entertainment into a ticketing experience by harnessing the power of blockchain technology.",
      objective: "To create a brand-new blockchain ticketing wallet that seamlessly combines easy ticketing with digital collectibles (NFTs).",
      finalProduct: "Through our platforms (Marketplace and Wallet app) we've successfully onboarded 27k users to the web3 space and minted a total of 70k NFTs, with nearly 10k serving as event tickets.",
      sections: [
        {
          type: "text-image",
          title: "User Personas",
          content: "After conducting extensive user interviews via our users in the Yellowheart Discord server, we narrowed it down to the three main ones: The NFT Music and/or Sports Fan, The Music NFT creator, Crypto Enthusiast. While the use cases for each persona was slightly different on the Yellowheart platform, for the app they have similar objectives and pain points.",
          image: "/images/projects/yellowheart-app/user-personas.png",
          imagePosition: "left"
        },
        {
          type: "text",
          title: "User Journey",
          content: "Nick and his 2 friends, Mike and John want to check out Scope in Miami. They hear that the tickets are going to be sold on the Yellowheart marketplace. After Nick purchases the 3 tickets, he is directed to the app store to install the Yellowheart app on his phone. He installs and syncs his mobile wallet with his desktop browser wallet easily. He's thrilled that he can instantly see the tickets that he had purchased 10 mins ago on his phone. He shares the app with Mike and John so that they are able to receive and view the tickets on their devices. Fast forward to the day of Scope in Miami. Nick meets up with Mike outside of the venue. John is running late so Nick will need to send the ticket. Nick brings up the tickets and pastes John's wallet address and sends 1 ticket. Nick brings up the ticket QR code and the attendant at the door scans his ticket and Nick and Mike enter the venue, anticipating an amazing time.",
          backgroundColor: "dark"
        },
        {
          type: "features",
          title: "MVP",
          content: "These features were required for all three personas to create their Yellowheart wallet, purchase their ticket(s), transact the tickets if needed, and finally to redeem their ticket(s) at the venue.",
          features: [
            "Ability to view NFT tickets",
            "Receive and send NFT tickets",
            "Profile",
            "Enable QR Code scan",
            "Ability to create or import wallet",
            "Sync mobile wallet with desktop wallet"
          ]
        },
        {
          type: "text-image",
          title: "Your TicketWallet ",
          content: "Before, wallets only showed cryptocurrencies. Our app started by showing both crypto and a place for your tickets, sorted by event. When you tap on a ticket, a big video appears with basic event info. You can also show a QR code, send the ticket, or learn more about the event. Having tickets as videos began with Version 0. They said they did this because videos were popular on Instagram and TikTok. People really liked the video-ticket idea. When we got new clients, we added things to make users more interested. Like changing a ticket's color when you enter, sending media, and messaging ticket holders. As we added more features, we split the wallet and assets into different pages at the bottom. This made it easier if you just wanted to get into a show.\n\nAfter releasing albums on our platform, we needed to add a way to play the media and differentiate them from the tickets. We also included a new media section to add all videos and music organized by albums. Your NFTs (tickets and collectibles) and currencies would live separately.",
          image: "/images/projects/yellowheart-app/wallet.png",
          imagePosition: "right"
        },
        {
          type: "text-image",
          title: "In Sync",
          content: "Being a web3 company, we aimed for safe and decentralized methods to safeguard your things. At first, the marketplace only worked on desktops. To buy, you had to get our plugin, make or bring in a wallet, and pay with a card or crypto. Other apps from competitors had set the idea that you log in to your account everywhere and see tickets. When we launched our mobile app, we improved how new users started. We asked them to make or import a wallet and gave info about private keys. But if they used a different wallet than what they used to buy tickets, the tickets wouldn't show up on the app. This caused a lot of people to be confused and lose their tickets. The tech team found a way to match wallets by scanning QR codes and reminded these users about their other wallets.",
          image: "/images/projects/yellowheart-app/sync.png",
          imagePosition: "left"
        },
        {
          type: "text-image",
          title: "Through The Door",
          content: "When it's time to go to the event, our mobile app works like many other ticket apps. You tap the QR button, and a spinning QR code appears that can be scanned by our redemption app. The developers made a prototype for the first redemption app. It had a list of ticket holders and a screen where you could scan using your phone's camera. I watched how people enter events and get scanned in, observing the screen, the device, and how long it took for each person. This helped me make the redemption process better. I used colors to show if the scan worked or not – green for success and red for a problem. There was a button to confirm, so mistakes could be avoided. I worked closely with the business team to get feedback from clients. We added things like multiple profiles with different rules, basic reports, and later, printing badges for conferences. For the different profiles, the developers made it simple for ushers to scan and enabled all features for the box office role. I made plans and screens for both of these cases. People wanted reports, so we added a pie chart at the top that showed how many tickets were used and not used, and the types of tickets. We made it possible to print from our app using Bluetooth. The developers connected the printer and set up how the label would look with data like names and titles from event registration. I worked on the badge designs, using fonts the printer had, and made guides for how ushers and the box office should use them.",
          image: "/images/projects/yellowheart-app/redemption.png",
          imagePosition: "right"
        },
        {
          type: "video",
          title: "Yellowheart App Animation",
          videoUrl: "https://player.vimeo.com/video/859147669?h=67f8de8bd4"
        }
      ]
    },
    "relationshipscience-com": {
      title: "RelationshipScience",
      subtitle: "See how you connect to important decision makers",
      category: "Web Platform",
      color: "#4A90E2",
      heroImage: "/images/hero/relationshipscience-hero.png",
      description: "Relationship Science ( RelSci ) provides an unparalleled suite of tools that unlock the hidden potential of your relationships. Access verified information on over 10 million decision makers to understand who knows who, how they know each other, and how you can connect.",
      opportunity: [
        "Homepage does little to educate users on what RelSci, as a company does",
        "High churn rate on the Pro product. Cancellation surveys informed that users weren't clear on the nature of the platform",
        "Value propositions are not prominent and easy to find",
        "Did not showcase RelSci product offerings",
        "User engagement was very low. (Entry point) Users would enter the site through Google search for the target individual then exit",
        "Profile pages showed all available data, resulting more scrolling and fewer signups"
      ],
      objective: [
        "Educate visitors on what RelSci, as a company does",
        "Showcase the right amount of quality verified data while enticing the user to sign up to see more",
        "Showcase the full RelSci suite of products"
      ],
      strategy: [
        "Design focus from profile pages: upsell buttons would take the user through a RelSci Products education flow, then 30 day free trial sign up flow",
        "Implement carousels which would take them to the various product/features pages which would then take them into the education/sign up flow",
        "Provide suggestions on similar profiles to increase engagement"
      ],
      kpis: [
        "Decrease churn rate",
        "Increase number of sign-ups",
        "Increase session engagement time to above 3 minutes",
        "Increase Net Promoter Score from 6 to 7-9"
      ],
      sections: [
        {
          type: "text-image",
          title: "Current Site Audit",
          content: "Is user clear on where they are on the site? Is the Call To Action clear? Are elements actionable for the user? Are main tasks easily achieved? Is the user clear on what they are looking at?",
          image: "/images/projects/relationshipscience/audit-image.png",
          imagePosition: "right",
          annotations: [
            "Use of italics generally makes for legibility concerns, especially for navigation",
            "Large clear title for page is nice",
            "Elements feel too close to each other. Too much visual noise makes it hard for user to focus eyes on one particular element",
            "The rule of thumb is to have maximum of 3 different pt size fonts on a page. Too many font style variations will create visual clutter."
          ]
        },
        {
          type: "relsci-sitemap"
        },
        {
          type: "stakeholder-grid",
          title: "Stakeholder Interviews",
          items: [
            { title: "WHAT? (Problems and Challenges)", content: "Offer the right amount of actionable data so as to not cannibalize the Pro & Enterprise products.", bgColor: "white", textColor: "black" },
            { title: "WHY? (Purpose)", content: "Unlock the hidden potential of your relationships in your network.", bgColor: "white", textColor: "black" },
            { title: "WHO? (Target Market)", content: "Wide range of professionals who utilize connections to achieve business goals.", bgColor: "light", textColor: "black" },
            { title: "Short Term Goals", content: "Increase growth with the Professional product", bgColor: "white", textColor: "black" },
            { title: "Long Term Goals", content: "Increase growth of the business with additional products", bgColor: "light", textColor: "black" },
            { title: "How To Achieve Those Goals?", content: "Providing products that are essential in end user work flows", bgColor: "light", textColor: "black" }
          ]
        },
        {
          type: "competitive-analysis",
          title: "Competitive Analysis",
          logos: [
            { src: "/images/projects/relationshipscience/linkedin-logo.png", alt: "LinkedIn" },
            { src: "/images/projects/relationshipscience/boardex-logo.png", alt: "BoardEx" },
            { src: "/images/projects/relationshipscience/relpro-logo.png", alt: "RelPro" }
          ],
          slides: [
            { src: "/images/projects/relationshipscience/sharp/comparison-chart1.png", alt: "Comparison Chart 1" },
            { src: "/images/projects/relationshipscience/sharp/comparison-chart2.png", alt: "Comparison Chart 2" },
            { src: "/images/projects/relationshipscience/linkedin-comparison.png", alt: "LinkedIn Comparison" },
            { src: "/images/projects/relationshipscience/sharp/boardex-comparison.png", alt: "BoardEx Comparison" },
            { src: "/images/projects/relationshipscience/relpro-comparison.png", alt: "RelPro Comparison" }
          ]
        },
        {
          type: "verticals-grid",
          title: "User Interviews | Vertical Profiles",
          subtitle: "Verticals ( 7 )",
          verticals: [
            { name: "Non-Profit", color: "yellow" },
            { name: "Management Consulting", color: "green" },
            { name: "B2B", color: "red" },
            { name: "Private Equity", color: "blue" },
            { name: "Legal", color: "blue" },
            { name: "Wealth Management", color: "red" },
            { name: "Educational Institutions", color: "green" }
          ],
          discoverItems: ["Daily Workflows", "Motivations", "User Behavior", "Finds Valuable", "Pain Points"]
        },
        {
          type: "text-image",
          title: "User Personas",
          content: "Detailed personas created based on user interviews across different verticals to inform design decisions.",
          image: "/images/projects/relationshipscience/user-persona-bg.png",
          imagePosition: "full"
        },
        {
          type: "info-block",
          title: "Example of informed design: Moving the Relationships Module",
          content: "This really helped in determining which modules were the most helpful. The current site had the news section before the relationships module. Through interviews, the trend was that users would scroll past the News module to the Relationships module."
        },
        {
          type: "mvp-dark",
          title: "MVP",
          features: [
            "Profile Pages",
            "Search People & Orgs",
            "News & Alerts",
            "RelSci Industry Reports (Already developed)",
            "RelSci Products",
            "About RelSci",
            "Homepage"
          ],
          objectives: ["Showcase", "Educate", "Lead to Conversion"]
        },
        {
          type: "relsci-conversion-flow"
        },
        {
          type: "wireframes-grid",
          title: "Wireframes → Final Designs",
          wireframeSets: [
            {
              name: "Homepage",
              description: ["Educates visitors on what RelSci offers", "Makes navigating to key product pages effortless"],
              images: [
                { wfId: "home", alt: "Homepage Wireframe", label: "Wireframe · Vector" },
                { src: "/images/projects/relationshipscience/sharp/homepage-final.png", alt: "Homepage Final Design", label: "Final Design" }
              ]
            },
            {
              name: "Profile Page",
              description: [
                "Main organic entry point to relationshipscience.com",
                "Side navigation for fast jumping to specific executive data points",
                "Shows 3 teaser listings per section to drive Pro trial conversion",
                "Bottom carousel guiding users to key product pages"
              ],
              images: [
                { wfId: "profile", alt: "Profile Wireframe", label: "Wireframe · Vector" },
                { src: "/images/projects/relationshipscience/sharp/profile-final.png", alt: "Profile Final Design", label: "Final Design" }
              ]
            },
            {
              name: "What Is RelSci?",
              description: [
                "Clearly explains the What and How of RelSci",
                "Highlights customer case studies",
                "Routes prospects straight into product offerings"
              ],
              images: [
                { wfId: "what-is", alt: "What is RelSci Wireframe", label: "Wireframe · Vector" },
                { src: "/images/projects/relationshipscience/sharp/what-is-relsci-final.png", alt: "What is RelSci Final Design", label: "Final Design" }
              ]
            }
          ]
        },
        {
          type: "user-testing-dark",
          title: "User Testing",
          subjects: "12",
          tasks: [
            "Search for an individual",
            "Find out news on an individual",
            "Find out more about RelSci",
            "Learn more about RelSci products"
          ],
          comprehension: [
            "What is RelSci?",
            "What does RelSci provide as a service?"
          ]
        },
        {
          type: "relsci-ab-testing"
        },
        {
          type: "relsci-style-guide"
        }
      ]
    },
    "relsci-radar": {
      title: "RelSci Radar",
      subtitle: "SAS Contact Intelligence Tool",
      category: "Enterprise Tool",
      color: "#7B68EE",
      heroImage: "/images/hero/radar-hero.jpg",
      description: "RelSci Radar is a powerful Contact Intelligence Tool that enables the enterprise user to secure more warm connections, be better prepared for meetings, and expand the reach of their network.",
      opportunity: "Enterprise users needed a better way to leverage their network connections and prepare for important meetings. The existing interface had usability issues that prevented users from efficiently accessing calendar information, understanding relationship connections, and preparing meeting briefings.",
      objective: [
        "Redesign the Radar interface to improve usability and reduce visual clutter",
        "Enable users to quickly view calendar events and identify warm connection opportunities",
        "Streamline the process of preparing for meetings with relevant relationship intelligence",
        "Create a seamless experience across desktop and mobile platforms"
      ],
      requirements: [
        "Product must be integrated seamlessly onto existing RelSci platform",
        "User has the ability to view calendar events and email interactions with colleagues and connections",
        "User has the ability to view and print calendar briefings",
        "Mobile app is as essential as desktop"
      ],
      sections: [
        {
          type: "text-image",
          title: "User Research Findings",
          content: "1. Stacking tabs on another group of tabs is not only bad practice but causes visual clutter for the user.\n2. Discovery through enterprise user interviews: Seeing the number of relationships isn't all that important, especially when the number rarely changes.\n3. The Tools bar was not only heavy visually, providing too much contrast, it also takes up too much real estate, reducing space for the core content.\n4. CTAs needed to feel more actionable.\n5. My Agenda title is redundant and the primary focus should be the month/year.\n6. Having the view change as a dropdown is an extra click for the user, when there are only 2 options to show: week and month.\n7. Elements are too small for the users 45+ years of age and don't have enough breathing space.",
          image: "/images/projects/relsci-radar/month-view.png",
          imagePosition: "full"
        },
        {
          type: "text-image",
          title: "UI Reimagined",
          content: "Redesigned dashboard with improved layout, better spacing, and more actionable CTAs.",
          image: "/images/projects/relsci-radar/dashboard-month.png",
          imagePosition: "full"
        },
        {
          type: "text",
          title: "Preparing for an Upcoming Meeting User Journey",
          content: "It's 9AM on a Tuesday morning as Andrew Jaffe sits down at his desk. On his email client, he sees that he has a meeting at 1PM with Microsoft. He needs to know who else in his company of 400 employees who have had the most recent interaction with Microsoft recently and what was discussed.\n\nHe logs onto relsci.com, and clicks into the Radar application, which displays the meeting he will be attending at 1PM. He also is able to see who all the attendees will be. He clicks on Microsoft, which opens up the RelSci company profile page. He looks at the Radar Interactions module to see who is the Last Colleague With Interaction. He identifies that it's his Chief Product Officer Leroy Smith. He clicks on the Send Email button which launches his email client with pre-filled subject line.",
          backgroundColor: "dark"
        },
        {
          type: "gif",
          title: "",
          gif: "/images/projects/relsci-radar/ezgif-maker.gif"
        },
        {
          type: "radar-print-flow"
        },
        {
          type: "gif",
          title: "",
          gif: "/images/projects/relsci-radar/report.gif"
        },
        {
          type: "user-testing-dark",
          title: "User Testing",
          subjects: "6",
          verticals: [
            { name: "Non-Profit", count: 2 },
            { name: "Legal", count: 1 },
            { name: "Business Development", count: 1 },
            { name: "Consulting", count: 1 },
            { name: "Private Equity", count: 1 }
          ],
          tasks: [
            "Print briefing report for specific dates",
            "Find out specific interaction breakdown with a specified contact for a specified month",
            "Find out which colleagues are in touch with a specified contact",
            "Change the interaction strength for a contact",
            "Discover the interaction dates of a specified colleague",
            "Send email to the last colleague with an interaction with specified company"
          ]
        },
      ]
    },
    "audiyo": {
      title: "Audiyo",
      subtitle: "The audio social media app",
      category: "Social Media",
      color: "#FF6B6B",
      heroImage: "/images/projects/audiyo/hero/audiyo-hero.webp",
      description: "Audiyo is an innovative audio-first social media platform that brings people together through voice and sound.",
      opportunity: "When I was approached with this project, I really saw the potential in it. The way it was described to me was: Twitter, but instead of words, users express themselves with sound bytes, or Instagram, but instead of images, sound. The goal was ultimately create an engaging iOS experience in prototype form to attract possible investors.",
      objective: "Design a prototype to demonstrate the full range of features and interactions present in successful existing social channels/apps. The success of the project will be demonstrated by user base acquisition which will lead to the creation of the AUDIYO! social community.",
      sections: [
        {
          type: "text-image",
          title: "Initial User Test",
          content: "The stakeholder had initial screen flows designed. I tested those screens with target users and ran a heuristic review against iOS Human Interface Guidelines.",
          image: "/images/projects/audiyo/initial-test.png",
          imagePosition: "full"
        },
        {
          type: "audiyo-elijah-spotlight"
        },
        {
          type: "competitive-analysis-audiyo",
          title: "Competitive Analysis",
          content: "I chose 4 social media apps whose engagement models would directly inform Audiyo's direction:",
          competitors: [
            {
              name: "Soundbyte",
              image: "/images/projects/audiyo/soundbyte.png",
              description: "A direct audio-social competitor with a similar premise — our opportunity was delivering a far more engaging experience and cleaner iOS UI."
            },
            {
              name: "Twitter",
              image: "/images/projects/audiyo/twitter.png",
              description: "If Audiyo! was going to be Twitter with sound, dissecting Twitter's fast feed and discovery loops was essential for reaching the same core demographic."
            },
            {
              name: "Instagram",
              image: "/images/projects/audiyo/instagram.png",
              description: "Examined Instagram's visual feed rhythm, creation flow, and profile hierarchy — patterns already second-nature to our target 18–24 users."
            },
            {
              name: "Snapchat",
              image: "/images/projects/audiyo/snapchat.png",
              description: "Studied Snapchat's spontaneous capture ergonomics and thumb-zone controls for quick, low-friction creation among young users."
            }
          ]
        },
        {
          type: "audiyo-comp-matrices"
        },
        {
          type: "audiyo-user-acquisition"
        },
        {
          type: "audiyo-elijah-storyboard"
        },
        {
          type: "features-needed",
          title: "Features Needed",
          features: [
            "Create Audiyo",
            "View Profile",
            "Notifications",
            "List of friends who have listened",
            "Favorites or Saved Audiyos",
            "Select or Take picture",
            "Comment - Text or audio",
            "Share via Tumblr, etc",
            "CoLab (ability to mix/edit up to 3 Audiyos)",
            "Search",
            "Recommendations",
            "Inbox/Direct Message",
            "Sound filters"
          ]
        },
        {
          type: "audiyo-prioritization"
        },
        {
          type: "audiyo-screen-architecture"
        },
        {
          type: "audiyo-wireframe-showcase"
        }
      ]
    },
    "aig-digital-payment": {
      title: "Digital Payment Engine",
      subtitle: "A streamlined payments platform",
      category: "FinTech",
      color: "#50C878",
      heroImage: "/images/hero/aig-hero.png",
      description: "Design a Digital Payments Interface that AIG can present to various levels of sale teams to utilize across the entire AIG digital ecosystem. The DPI should allow the user to add/manage credit card(s) and/or bank account as well as, set up recurring payments. The interface should be product neutral: a white label solution.",
      sections: [
        {
          type: "aig-competitive-analysis"
        },
        {
          type: "aig-user-flows"
        },
        {
          type: "aig-autopay-research"
        },
        {
          type: "iterations",
          title: "Iterations",
          iterationGroups: [
            {
              name: "Dashboard",
              iterations: [
                {
                  title: "1st Iteration",
                  points: [
                    "The user needs a view where they have an overview of their payments and payment options.",
                    "The main CTA is the alert that a payment is due. That will lead the user to the payment process.",
                    "The tools was initially a business requirement as a section where future implementations could reside."
                  ],
                  image: "/images/projects/aig-digital-payment/dashboard-1.png"
                },
                {
                  title: "2nd Iteration",
                  points: [
                    "Here we started to implement AIG design guidelines and played around with alternate layouts for the dashboard."
                  ],
                  image: "/images/projects/aig-digital-payment/dashboard-2.png"
                },
                {
                  title: "Final Iteration",
                  points: [
                    "We made a UX decision that since this was a payments engine, and therefore should be payment focused. The user should be provided an overview of all payments to each respective policy, with quick access to payment details.",
                    "The CTAs are clear and actionable."
                  ],
                  image: "/images/projects/aig-digital-payment/dashboard-final.jpg"
                }
              ]
            },
            {
              name: "Make a Payment",
              iterations: [
                {
                  title: "1st Iteration",
                  points: [
                    "The user needs a view where they have an overview of their payments and payment options",
                    "The main CTA is the alert that a payment is due. That will lead the user to the payment process.",
                    "The tools was initially a business requirement as a section where future implementations could reside."
                  ],
                  image: "/images/projects/aig-digital-payment/make-payment-1.png"
                },
                {
                  title: "Final Iteration",
                  points: [
                    "We wanted to simplify the page more by minimizing the other titles to give the Payment Amount more focus.",
                    "Changed the payment amount color to green=color of money.",
                    "The field titles scale to the middle.",
                    "Widened the fields to 680 px to accommodate for longer field entry data.",
                    "Added a close icon so the user can exit the flow at any point."
                  ],
                  image: "/images/projects/aig-digital-payment/make-payment-final.jpg"
                }
              ]
            },
            {
              name: "Select Bank Account",
              iterations: [
                {
                  title: "1st Iteration",
                  points: [
                    "The user is clear on task at hand. The use of color and iconography increases emphasis."
                  ],
                  image: "/images/projects/aig-digital-payment/select-bank-1.png"
                },
                {
                  title: "2nd Iteration",
                  points: [
                    "Payment amount in blue for clarity.",
                    "Removed other pieces of information to enable user to concentrate on immediate task.",
                    "Made icons larger for increase in clarity."
                  ],
                  image: "/images/projects/aig-digital-payment/select-bank-2.png"
                },
                {
                  title: "Final Iteration",
                  points: [
                    "Adopted the card visual style from the Dashboard page to make the visual design language more cohesive.",
                    "Offering Checking and Savings as options saves the user a click",
                    "Made the payment due date a more important element in the flow."
                  ],
                  image: "/images/projects/aig-digital-payment/select-bank-final.jpg"
                }
              ]
            },
            {
              name: "Add Checking Account",
              iterations: [
                {
                  title: "1st Iteration",
                  points: [
                    "Use of radial buttons for Checking or Savings account.",
                    "Use of red circular indicator so the user knows where to find the routing number/account number on their check.",
                    "Bank logo populates in the field when the correct routing number is entered.",
                    "Confirmation check marks outside of form field to let user know that the information they entered is correct."
                  ],
                  image: "/images/projects/aig-digital-payment/add-checking-1.png"
                },
                {
                  title: "2nd Iteration",
                  points: [
                    "Moved away from radial selector buttons for a more contemporary button design.",
                    "Titles scale to the middle of top of form field.",
                    "Bank logo is placed on left side of form field so user can know which bank is being used right away.",
                    "Instead of using \"X\", green checkmarks communicate selection as well as, confirmation."
                  ],
                  image: "/images/projects/aig-digital-payment/add-checking-2.png"
                },
                {
                  title: "Final Iteration",
                  points: [
                    "We wanted to simplify the page more by minimizing the other titles to give the Payment Amount more focus.",
                    "Changed the payment amount color to green=color of money.",
                    "The field titles scale to the middle.",
                    "Widened the fields to 680 px to accommodate for longer field entry data.",
                    "Added a close icon so the user can exit the flow at any point."
                  ],
                  image: "/images/projects/aig-digital-payment/add-checking-final.jpg"
                }
              ]
            },
            {
              name: "Add Credit Card",
              iterations: [
                {
                  title: "1st Iteration",
                  points: [
                    "Name is already pre-filled.",
                    "Street Address utilizes Google Address Autocomplete API.",
                    "Four different card security code examples are given, because they appear on different locations depending on which company the user has.",
                    "Button is in inactive state until all fields are filled with valid data."
                  ],
                  image: "/images/projects/aig-digital-payment/add-credit-1.png"
                },
                {
                  title: "2nd Iteration",
                  points: [
                    "Use of AIG Blue to show selected state/field",
                    "Changed the term \"Expiry\" to \"Expiration\", because users didn't understand the term right away during user testing."
                  ],
                  image: "/images/projects/aig-digital-payment/add-credit-2.png"
                },
                {
                  title: "Final Iteration",
                  points: [
                    "Simplified flow in the same manner as the Add Checking Account flow.",
                    "Simplified the security code example. Moved the example into the field for visual relationship and showing only the necessary information for the user to digest easily to complete the task."
                  ],
                  image: "/images/projects/aig-digital-payment/add-credit-final.jpg"
                }
              ]
            },
            {
              name: "Enroll in Autopay",
              iterations: [
                {
                  title: "1st Iteration",
                  points: [
                    "Radial selection tool",
                    "The user comes to this page selecting \"Other Amount\" in the Payment Amount dropdown menu."
                  ],
                  image: "/images/projects/aig-digital-payment/autopay-1.png"
                },
                {
                  title: "2nd Iteration",
                  points: [
                    "Movement towards implementing brand guidelines.",
                    "All CTA buttons are green."
                  ],
                  image: "/images/projects/aig-digital-payment/autopay-2.png"
                },
                {
                  title: "Final Iteration",
                  points: [
                    "Instead of taking the user to another page, the user can enter the amount directly into the field when they select \"Other Amount\". It makes it easier for the user to complete the task."
                  ],
                  image: "/images/projects/aig-digital-payment/autopay-final.jpg"
                }
              ]
            }
          ]
        },
        {
          type: "user-testing-aig",
          title: "User Testing",
          tool: "UserZoom",
          participants: "6 Females | 3 Males",
          findings: [
            "Participants remarked that they liked the Pay Now bar on the Dashboard",
            "Most participants missed changing the date due to the order of the fields",
            "All participants missed changing the date the payment date for both flows.",
            "A participant remarked that he would like to confirm the payment amount."
          ]
        },
        {
          type: "conclusion",
          title: "Conclusion",
          points: [
            "Designed an intuitive interface for AIG Digital Payments Engine that's easy to use.",
            "User is able to quickly perform essential tasks during payment flows.",
            "Established design standards that can be implemented across all products in the AIG Digital Ecosystem"
          ]
        }
      ]
    },
    "crypto-alert-system": {
      title: "MansAI",
      productLine: "End-to-End Crypto Trading UX Suite",
      subtitle: "Five connected products—Telegram Alert Bot, AI Trading Agent, Zero-Fee Trading Bot, MansAI, and Bottom Watch—designed as one clear workflow from market discovery to trade execution",
      category: "Product Suite",
      color: "#52B788",
      heroImage: "/images/hero/crypto-alert-hero.png",
      description: "MansAI evolved from a single Telegram alert bot into a five-product real-time trading suite spanning chat alerts, a floating browser trade panel, a mobile web app, native Mac desktop apps, and an AI trading assistant. Rather than cramming every job into one overwhelming dashboard, each product handles one clear step—Sense whether the market is active (MansAI), Detect sudden moves and rebounds (TG Bot + Bottom Watch), Validate chart trends and safety rules (Trading Agent), and Execute zero-fee trades right beside the chart (Sol Trading Bot + CC Trade).",
      opportunity: [
        "Active traders juggle disconnected tools—trading bots that charge 1% fees per trade, noisy alert chats, scattered market tabs, and black-box automation",
        "An AI trading assistant is only as trustworthy as the live data, chart checks, and strict safety rules protecting it",
        "Trading during quiet market hours, missing rebounds after price drops, and copy-pasting between charts and chat apps quietly cost traders money",
        "Each moment in a trade calls for a different interface—from 2-second desktop gauges to one-tap execution overlays"
      ],
      objective: [
        "Design five focused products that share one live signal stream, one plain visual language, and one consistent trust model",
        "Eliminate 1% platform fees and tab-switching friction with fast, zero-fee trading that keeps wallet keys safely on the user's computer",
        "Give traders a clear read on overall market activity (MansAI) and vetted price rebounds (Bottom Watch) before risking money",
        "Build transparent AI trading (Trading Agent) with 1-minute chart sanity checks, inspectable risk rules, and weekly self-reviews"
      ],
      finalProduct: "A live five-product suite: (1) TG Alert Bot tracking price stages across 4 blockchain networks (Solana, Base, BSC, Robinhood), (2) AI Trading Agent with 1-minute chart checks, built-in risk guardrails, a live practice-trading dashboard, and weekly AI post-mortems, (3) Sol Trading Bot + CC Trade Chrome panel for zero-fee trading with live buy/sell pressure, (4) MansAI mobile & Mac market-activity radar, and (5) Bottom Watch vetted rebound radar with desktop bounce alerts.",
      strategy: [
        "Put every trader job on its most natural device instead of forcing a single cluttered web dashboard",
        "Treat alert speed, price freshness, and local key security as core user experience—not invisible backend details",
        "Turn every real Phase-1 pain point (missed rebounds, quiet-market losses, 1% bot fees) into a dedicated product improvement",
        "Pair 2-second visual gauges (Pulse Score, Peak-to-Floor bar, Buy Pressure bar) with full history logs and honest performance metrics"
      ],
      kpis: [
        "Whether traders trust alerts enough to keep using them daily",
        "Alert sequence accuracy (catching rise → drop → rebound in order) toward an 80% goal",
        "Speed from live market move to alert delivery during peak traffic",
        "How often buy-style alerts move up 15 minutes and 1 hour later",
        "Keeping duplicates, outdated prices, and silent failures near zero so neither users nor AI training get misled"
      ],
      sections: [
        {
          type: "stakeholder-grid",
          title: "User Feedback That Drove Decisions",
          tone: "ink",
          items: [
            {
              title: "Catch new exchange listings or lose trust",
              content: "Reported: “What’s the point of the alerts if we’re not catching migrations.” Missing newly listed tokens ('migrations' onto public exchanges) became our #1 fix and drove multi-network expansion.",
              bgColor: "white",
              textColor: "black"
            },
            {
              title: "Use plain chart language",
              content: "Reported: “Reversal” sounded overly technical. We renamed it to Bounce, and displayed total market value (market cap) rather than tiny fractional coin prices on every card.",
              bgColor: "light",
              textColor: "black"
            },
            {
              title: "Tracked holdings must match real balances",
              content: "Reported: “That’s poor UX… any token bought should automatically be created as a position.” Blank cards or slow balance updates right after buying immediately broke user confidence.",
              bgColor: "white",
              textColor: "black"
            },
            {
              title: "Keep action buttons consistent everywhere",
              content: "Risk scan cards, new-listing alerts, and portfolio cards all needed the same Buy, Sell, and Scan buttons. Missing controls on one card made the product feel unfinished.",
              bgColor: "light",
              textColor: "black"
            },
            {
              title: "Send fewer, higher-quality alerts",
              content: "High-risk junk tokens still triggering alerts after filters were turned on hurt trust faster than silence. Buy alerts firing during crashes forced a full alert-rule redesign.",
              bgColor: "white",
              textColor: "black"
            },
            {
              title: "User settings are a promise",
              content: "An automatic change quietly raised a user's alert threshold and hid a live listing. We fixed it and created a strict 'Alert Contract': user settings are never silently overridden.",
              bgColor: "light",
              textColor: "black"
            }
          ]
        },
        {
          type: "text-image",
          title: "Solution Surface: New Discovery → Watchlist Handoff",
          content: "Early value came from spotting active new tokens without staring at launch feeds all day. Discovery cards automatically add surging tokens to a trader's watchlist and show total market value, 5-minute trading volume, and a one-tap live chart link.",
          image: "/images/projects/crypto-alert-system/discovery-autoadd.png",
          imagePosition: "full"
        },
        {
          type: "features",
          title: "How Phase 1 Evolved",
          content: "The alert bot matured through five clear stages so it could earn daily trader trust and serve as a reliable foundation for the rest of the suite.",
          features: [
            "Simple notifier → smart screener with quality filters and automatic discovery",
            "Single network → four networks with clear network names on every card",
            "Noisy pings → clear price stages (New Listing, Rally, Drop, Bounce, Recovery)",
            "Black-box alerts → transparent logs, replay tests, and accuracy tracking",
            "Gut-feel alerts → simulated 'paper' trading to test whether alerts actually perform"
          ]
        },
        {
          type: "mvp-dark",
          title: "Price-Stage Mental Model",
          tone: "ink",
          features: [
            "Discovery / New Listing — why this token is suddenly getting attention",
            "Pump (Rally) — early surge, continuation, or recovery to new highs",
            "Dump from High — sharp sell-off after hitting a session peak",
            "Bounce — confirmed rebound off a clear price floor",
            "Review — Catchup summaries, Win Rate, Accuracy, and Simulated Profit/Loss"
          ],
          objectives: ["Clarity", "Continuity", "Honest trust"]
        },
        {
          type: "text",
          title: "Designing Inside Telegram's Constraints",
          intro: "MansAI's alert bot lives inside a chat app—not a custom web dashboard. That meant guiding traders through fast-moving markets using only text formatting, icons, links, and inline chat buttons.",
          content: [
            "Every card had to be readable in dark mode, on a phone screen, in two seconds during a live move",
            "Without custom layouts, text hierarchy, semantic color, and consistent icons had to do all the heavy lifting",
            "Every visual choice served fast recognition under pressure: what happened, why it matters, and what to tap next"
          ],
          backgroundColor: "dark"
        },
        {
          type: "stakeholder-grid",
          title: "Telegram Card Design Rules",
          tone: "ink",
          items: [
            {
              title: "Icons support words—never replace them",
              content: "Each alert stage (Rally, Drop, Listing, Bounce) pairs a consistent icon with a clear text label. Icons speed up scanning; words preserve meaning if a device changes emoji rendering.",
              bgColor: "white",
              textColor: "black"
            },
            {
              title: "Color carries meaning, not decoration",
              content: "Green signals upward momentum. Red signals drops or risk pressure. Neutral text holds objective facts (market value, volume). Safety checks stay neutral so users never mistake them for a 'guaranteed safe' badge.",
              bgColor: "light",
              textColor: "black"
            },
            {
              title: "Always name the blockchain network",
              content: "Solana, Base, BSC, and Robinhood are written in plain text next to a badge. Relying on color dots alone became confusing once multi-network summaries mixed assets together.",
              bgColor: "white",
              textColor: "black"
            },
            {
              title: "Keep one fixed reading order",
              content: "Every card follows the same top-to-bottom stack: what happened → why it triggered → live numbers → network → action buttons. Predictability beats clever variations when scanning dozens of alerts an hour.",
              bgColor: "light",
              textColor: "black"
            },
            {
              title: "Tap buttons instead of memorizing commands",
              content: "Buy, sell, scan, chart, and watchlist controls sit right below the alert text. Because chat apps can't make raw token addresses tappable, key actions live as buttons—with destructive actions separated.",
              bgColor: "white",
              textColor: "black"
            },
            {
              title: "Compact mobile density",
              content: "Cards stay short enough to read without scrolling, using clear time windows (5m, 1h), plain dollar figures, and direct chart links instead of walls of stats.",
              bgColor: "light",
              textColor: "black"
            }
          ]
        },
        {
          type: "text",
          title: "Simplifying Commands & Settings",
          intro: "Early on, the bot grew like most developer tools: every new feature got its own slash command. That worked for early power users—until the menu reflected engineering history instead of user goals.",
          content: [
            "We trimmed the main menu and regrouped settings around real trader tasks",
            "Old shortcuts still work behind the scenes so longtime users never lose muscle memory",
            "Result: fewer doors in, clearer workflows out, and zero slowdown for power users"
          ],
          backgroundColor: "dark"
        },
        {
          type: "stakeholder-grid",
          title: "From Command Sprawl to Clear Task Groups",
          tone: "ink",
          items: [
            {
              title: "Where we started",
              content: "A long flat list of separate threshold commands (/setpct, /setdrop, /setbounce, /setmcap…) alongside scattered alert, discovery, and auto-trade menus.",
              bgColor: "white",
              textColor: "black"
            },
            {
              title: "How that hurt users",
              content: "Newer traders couldn't tell similar settings apart, rules interacted in unexpected ways, and finding the right option depended on memorizing command names.",
              bgColor: "light",
              textColor: "black"
            },
            {
              title: "How we reorganized",
              content: "Curated the visible menu, separated admin tools, merged scan/watchlist flows, and folded scattered threshold commands into clean grouped /settings categories.",
              bgColor: "white",
              textColor: "black"
            },
            {
              title: "Organized around user jobs",
              content: "Get oriented → Inspect & watch tokens → Catch up & review results → Configure alerts → Trade & track holdings. Every report follows the same mental map.",
              bgColor: "light",
              textColor: "black"
            },
            {
              title: "Respecting power-user habits",
              content: "Keeping older shortcuts active turned cleanup into progressive disclosure rather than a breaking change—while inline card buttons still handle the most frequent taps.",
              bgColor: "white",
              textColor: "black"
            },
            {
              title: "Next step: simple presets",
              content: "Move toward one-tap style presets (Fast / Swing / Conservative) backed by real test data, keeping fine-grained knobs neatly tucked inside grouped menus.",
              bgColor: "light",
              textColor: "black"
            }
          ]
        },
        {
          type: "ab-testing-grid",
          title: "Pain Point: Missing Bounce Between a Drop and Full Recovery",
          tests: [
            {
              image: "/images/projects/crypto-alert-system/sagawa-dump.png",
              caption: "1:20 PM — Sharp drop alert near $23K total market value."
            },
            {
              image: "/images/projects/crypto-alert-system/sagawa-reclaim.png",
              caption: "1:41 PM — Recovery alert near $93.5K. The expected Bounce alert in between never fired."
            }
          ]
        },
        {
          type: "text",
          title: "What That Missed Alert Taught Us",
          content: "Logs showed the price had already started rebounding at 1:22 PM, but backend timing rules blocked the Bounce alert: a 15-minute floor timer rejected a rapid V-shaped recovery, and rally checks ran before bounce checks. For traders, the story felt broken—and this exact gap later inspired building Bottom Watch as a dedicated rebound radar.",
          backgroundColor: "dark"
        },
        {
          type: "ab-testing-grid",
          title: "Pain Point: Incomplete Alert Sequences",
          tests: [
            {
              image: "/images/projects/crypto-alert-system/soldiers-seed.png",
              caption: "2:00 AM — Early rally alert with starting market value and volume."
            },
            {
              image: "/images/projects/crypto-alert-system/soldiers-dump.png",
              caption: "4:20 PM — Later sharp drop alert. Accuracy checks confirmed the rebound in between was missed."
            }
          ]
        },
        {
          type: "text-image",
          title: "Comparing Alerts Against the Real Price Chart",
          content: "Chat cards alone can't prove whether an alert sequence matched reality. Reviewing Telegram alerts side-by-side with the actual price chart made missing moments immediately obvious and became our standard QA habit.",
          image: "/images/projects/crypto-alert-system/soldiers-chart.png",
          imagePosition: "full"
        },
        {
          type: "ab-testing-grid",
          title: "Pain Point: Outdated “Current” Price Quotes",
          tests: [
            {
              image: "/images/projects/crypto-alert-system/tjr-stale-seed.png",
              caption: "2:49 PM — Alert card shows $62,092 as the current market value."
            },
            {
              image: "/images/projects/crypto-alert-system/tjr-chart-collapse.png",
              caption: "Live 1-second chart: surged to ~$92.45K then crashed to ~$7.46K. Price freshness is part of the UX."
            }
          ]
        },
        {
          type: "info-block",
          title: "Reliability Is Part of the User Experience",
          content: [
            "An alert that never reaches the user's phone effectively never happened",
            "Even a brief delivery delay turns an actionable opportunity into old news",
            "Cleanly written card copy still misleads users if the price quote behind it is stale",
            "A silent system failure looks identical to 'nothing is happening in the market'",
            "Queue speed, data freshness, and clear offline states belong in every design review"
          ]
        },
        {
          type: "text-image",
          title: "Pain Point: Incomplete Safety Data Across Networks",
          content: "Expanding beyond Solana revealed uneven risk data: on newer networks, a scan might show basic contract permissions passed while holder counts and scam checks ('honeypot' tests checking whether buyers can actually sell) still showed 'Unknown.' For newer traders, missing fields can look like a green light—so we made unknown fields explicit and never implied a safety guarantee.",
          image: "/images/projects/crypto-alert-system/robinhood-scan-gaps.png",
          imagePosition: "full"
        },
        {
          type: "ab-testing-grid",
          title: "Solution Pattern: Pairing Alerts With Timed Outcome Checks",
          tests: [
            {
              image: "/images/projects/crypto-alert-system/toly-seed.png",
              caption: "11:50 PM — Early rally alert with starting value, live market value, and chart link."
            },
            {
              image: "/images/projects/crypto-alert-system/toly-chart.png",
              caption: "Later chart near ~$236K. One winning example doesn't prove reliability—so we added automatic 15-minute and 1-hour outcome checks."
            }
          ]
        },
        {
          type: "mvp-dark",
          title: "Key Design Changes Driven by Feedback",
          tone: "ink",
          features: [
            "Renamed 'Reversal' → 'Bounce' to match everyday trader language",
            "Grouped multiple entry sub-labels under one clear Rally ('Pump') family",
            "Catchup — quick digest showing what happened while the trader was away",
            "Win Rate — honest readout of how often alerts moved up after 15m and 1h",
            "Accuracy — transparent score showing where alert sequences succeeded or missed",
            "Simulated Profit/Loss — practice-trading ledger testing if alerts actually make money",
            "Turned every real miss into an automated test case before shipping new features"
          ],
          objectives: ["Plain language", "Continuity", "Honest evidence"]
        },
        {
          type: "text",
          title: "Review Surfaces: Catchup & Win Rate",
          intro: "Live alert cards answer 'what just happened?' Review screens answer 'what did I miss?' and 'are these alerts actually working?'—the essential jobs after the live feed.",
          content: [
            "Catchup reconstructs recent market moves when a trader steps away, switches networks, or opens the app after a busy session",
            "Win-rate reporting tracks whether buy-style alerts tended to rise within fixed follow-up windows",
            "Both surfaces use plain time windows and dollar values instead of opaque internal scores",
            "Keeping review simple builds honest confidence before diving into simulated profit/loss reports"
          ],
          backgroundColor: "dark"
        },
        {
          type: "stakeholder-grid",
          title: "Designing Honest Review Screens",
          tone: "ink",
          items: [
            {
              title: "Catchup — rebuild the story fast",
              content: "Nobody can stare at chat all day. Catchup summarizes recent listings, rallies, drops, and bounces so users can scan a session in seconds instead of scrolling hundreds of messages—with every network clearly labeled.",
              bgColor: "white",
              textColor: "black"
            },
            {
              title: "Win rate — always show the timeframe",
              content: "A raw percentage without a time window feels like marketing hype. Our report clearly states which alerts counted, the exact check-in windows (+15m and +1h), and that it reflects early test data rather than guaranteed profits.",
              bgColor: "light",
              textColor: "black"
            },
            {
              title: "Words are the interface",
              content: "Inside Telegram, good UX is mostly clear copy and visual order. Plain labels ('Catchup', 'Win Rate'), clear units, and consistent green/red cues reduced mental load dramatically.",
              bgColor: "white",
              textColor: "black"
            },
            {
              title: "Keep Win Rate separate from Profit/Loss",
              content: "Win Rate asks 'did the price go up after the alert?' Simulated trading asks 'would following it have actually made money?' Separating the two stopped optimistic stats from being misread as profit promises.",
              bgColor: "light",
              textColor: "black"
            }
          ]
        },
        {
          type: "sprout-paper-validation",
          title: "Validation: Simulated Trading Exposed Early Weaknesses",
          content: "An attention-grabbing alert isn't automatically a profitable trade. An early simulated-trading test ran 148 practice trades and logged a 14.2% win rate with −$2,237 in simulated loss. Early speculative entries caused most of the losses—pushing us to pause weak early signals and build stricter chart confirmation and safety rails into Trading Agent."
        },
        {
          type: "text",
          title: "Honest Early Accuracy Snapshot",
          content: "July 17, 2026 · 72-hour test window · 1,315 alerts analyzed. Full price-sequence accuracy: 74 cases scored → 4 hits, 3 late, 67 misses (7.4% vs. an 80% target). Buy-style alerts: 45.2% higher after 15 minutes (avg −2.1%) and 39.6% higher after 1 hour (avg −8.8%). Sharing these early, unvarnished numbers guided every reliability upgrade that followed.",
          backgroundColor: "dark"
        },
        {
          type: "stakeholder-grid",
          title: "What Worked / What Needed Work",
          tone: "ink",
          items: [
            { title: "Fast power-user workflow", content: "Chat cards connected live numbers, chart links, and next actions in one glance.", bgColor: "white", textColor: "black" },
            { title: "Clearer everyday labels", content: "Renaming jargon to Bounce, Rally, and timed Win Rate made cards easier to understand.", bgColor: "light", textColor: "black" },
            { title: "Inspectable failures", content: "Decision logs, replay tests, and accuracy reports turned silent bugs into fixable issues.", bgColor: "white", textColor: "black" },
            { title: "Missed alert sequences", content: "The Drop → Bounce → Recovery story made sense on paper, but delivery gaps broke it in practice.", bgColor: "light", textColor: "black" },
            { title: "Early signal quality", content: "Alerts could feel exciting without producing consistent short-term gains.", bgColor: "white", textColor: "black" },
            { title: "Menu complexity", content: "Too many settings and switching across bots created heavy memory overhead.", bgColor: "light", textColor: "black" }
          ]
        },
        {
          type: "user-testing-aig",
          title: "Research & Evidence Transparency",
          tool: "4 trader interviews + design logs + live incident screenshots + accuracy reports",
          participants: "4 discovery interviewees · 1 primary power-user operator · early Telegram beta users",
          findings: [
            "Discovery interviews focused on monitoring frustrations and how automation could surface better buying moments",
            "Formal moderated usability sessions across a larger user group remain planned for the next phase",
            "Screenshots reflect real live sessions, preserving public token names where needed to explain real bugs",
            "Accuracy figures are dated test snapshots—never presented as guaranteed financial returns",
            "Simulated ('paper') trading was used strictly to pressure-test whether alerts delivered real value"
          ]
        }
      ]
    }
  };

  const project = projects[projectSlug];

  if (!project) {
    return (
      <div className="portfolio-page">
        <PortfolioNav />
        <div className="project-not-found">
          <h1>Project Not Found</h1>
          <button onClick={() => navigate("/")} className="btn-primary">
            Back to Home
          </button>
        </div>
      </div>
    );
  }

  const renderSection = (section, index) => {
    switch (section.type) {
      case "text-image":
        const isFullWidth = section.imagePosition === "full" || !section.imagePosition;
        return (
          <div key={index} className={`project-section ${section.imagePosition === "left" ? "image-left" : section.imagePosition === "right" ? "image-right" : "image-full"}`}>
            {!isFullWidth ? (
              <>
                <div className="section-content">
                  <h2 className="section-title">{section.title}</h2>
                  {section.content && (
                    section.content.match(/^\d+\./) ? (
                      <ol className="section-text" style={{ paddingLeft: "1.5rem" }}>
                        {section.content.split('\n').filter(line => line.trim()).map((line, idx) => {
                          const match = line.match(/^\d+\.\s*(.+)$/);
                          return match ? <li key={idx}>{match[1]}</li> : null;
                        })}
                      </ol>
                    ) : (
                      section.content.split("\n\n").map((text) => (
                        <p key={text} className="section-text">{text}</p>
                      ))
                    )
                  )}
                  {section.annotations && (
                    <ol className="section-annotations">
                      {section.annotations.map((annotation, idx) => (
                        <li key={idx}>{annotation}</li>
                      ))}
                    </ol>
                  )}
                </div>
                {section.image && (
                  <div className="section-image-wrapper">
                    <img src={section.image} alt={section.title} className="section-image" />
                  </div>
                )}
              </>
            ) : (
              <div 
                className={`section-content ${section.backgroundColor === "white" ? "white-background" : ""}`}
                style={section.backgroundColor === "white" ? { backgroundColor: "#ffffff", padding: "3rem", borderRadius: "8px" } : {}}
              >
                <h2 className="section-title" style={section.backgroundColor === "white" ? { color: "#000000" } : {}}>{section.title}</h2>
                {section.content && (
                  section.content.match(/^\d+\./) ? (
                    <ol className="section-text" style={{ paddingLeft: "1.5rem", ...(section.backgroundColor === "white" ? { color: "#333333" } : {}) }}>
                      {section.content.split('\n').filter(line => line.trim()).map((line, idx) => {
                        const match = line.match(/^\d+\.\s*(.+)$/);
                        return match ? <li key={idx} style={section.backgroundColor === "white" ? { color: "#333333" } : {}}>{match[1]}</li> : null;
                      })}
                    </ol>
                  ) : (
                    <p className="section-text" style={section.backgroundColor === "white" ? { color: "#333333" } : {}}>{section.content}</p>
                  )
                )}
                {section.image && (
                  <div className="section-image-wrapper">
                    <img src={section.image} alt={section.title} className="section-image" />
                  </div>
                )}
                {section.annotations && (
                  <ol className="section-annotations">
                    {section.annotations.map((annotation, idx) => (
                      <li key={idx}>{annotation}</li>
                    ))}
                  </ol>
                )}
              </div>
            )}
          </div>
        );
      case "text":
        return (
          <div
            key={index}
            className={`project-section text-only${section.backgroundColor === "dark" ? " dark-bg text-only--ink" : ""}`}
          >
            <div className="section-content">
              <h2 className="section-title">{section.title}</h2>
              {section.intro && <p className="section-text section-intro">{section.intro}</p>}
              {Array.isArray(section.content) ? (
                <ul className="section-text section-text-list">
                  {section.content.map((item, idx) => (
                    <li key={idx}>{item}</li>
                  ))}
                </ul>
              ) : (
                section.content && <p className="section-text">{section.content}</p>
              )}
            </div>
          </div>
        );
      case "info-block":
        return (
          <div key={index} className="project-section">
            <div className="project-info-block">
              <h3>{section.title}</h3>
              {Array.isArray(section.content) ? (
                <ul>
                  {section.content.map((item, idx) => (
                    <li key={idx}>{item}</li>
                  ))}
                </ul>
              ) : (
                <p>{section.content}</p>
              )}
            </div>
          </div>
        );
      case "features":
        return (
          <div key={index} className="project-section features">
            <div className="section-content">
              <h2 className="section-title">{section.title}</h2>
              {section.content && <p className="section-text">{section.content}</p>}
              <div className="features-grid">
                {section.features.map((feature, idx) => (
                  <div key={idx} className="feature-item">
                    <div className="feature-icon">✓</div>
                    <span>{feature}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        );
      case "video":
        return (
          <div key={index} className="project-section video-section">
            <div className="section-content">
              {section.title && <h2 className="section-title">{section.title}</h2>}
              {section.videoUrl && (
                <div className="video-wrapper">
                  <iframe
                    src={section.videoUrl}
                    width="100%"
                    height="600"
                    frameBorder="0"
                    allow="autoplay; fullscreen; picture-in-picture"
                    allowFullScreen
                    title={section.title || "Video"}
                  ></iframe>
                </div>
              )}
            </div>
          </div>
        );
      case "gif":
        return (
          <div key={index} className="project-section gif-section">
            <div className="section-content">
              {section.gif && (
                <div className="gif-wrapper">
                  <img src={section.gif} alt={section.title || "Animation"} className="gif-image" />
                </div>
              )}
            </div>
          </div>
        );
      case "button-links":
        return (
          <div key={index} className="project-section button-links-section">
            <div className="section-content">
              <div className="button-links-wrapper">
                {section.buttons && section.buttons.map((button, idx) => (
                  <a
                    key={idx}
                    href={button.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="project-button-link"
                  >
                    {button.text}
                  </a>
                ))}
              </div>
            </div>
          </div>
        );
      case "competitive-analysis-audiyo":
        return (
          <div key={index} className="project-section competitive-analysis-audiyo-section">
            <div className="section-content">
              <h2 className="section-title">{section.title}</h2>
              {section.content && <p className="section-text">{section.content}</p>}
              <div className="competitive-grid-audiyo">
                {section.competitors && section.competitors.map((competitor, idx) => (
                  <div key={idx} className="competitive-item-audiyo">
                    <img src={competitor.image} alt={competitor.name} className="competitive-image-audiyo" />
                    <h3 className="competitive-name-audiyo">{competitor.name}</h3>
                    <p className="competitive-description-audiyo">{competitor.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        );
      case "user-acquisition":
        return (
          <div key={index} className="project-section user-acquisition-section">
            <div className="section-content">
              <h2 className="section-title">{section.title}</h2>
              {section.content && <p className="section-text">{section.content}</p>}
              {section.surveyImages && (
                <div className="survey-images-grid">
                  {section.surveyImages.map((img, idx) => (
                    <img key={idx} src={img} alt={`Survey ${idx + 1}`} className="survey-image" />
                  ))}
                </div>
              )}
              {section.chartImage && (
                <div className="chart-image-wrapper">
                  <img src={section.chartImage} alt="User Acquisition Chart" className="chart-image" />
                </div>
              )}
            </div>
          </div>
        );
      case "user-flow-audiyo":
        return (
          <div key={index} className="project-section user-flow-audiyo-section">
            <div className="section-content">
              <h2 className="section-title">{section.title}</h2>
              <div className="user-flow-grid-audiyo">
                {section.flows && section.flows.map((flow, idx) => (
                  <div key={idx} className="user-flow-item-audiyo">
                    <img src={flow.image} alt={`Flow step ${idx + 1}`} className="user-flow-image-audiyo" />
                    <p className="user-flow-description-audiyo">{flow.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        );
      case "features-needed":
        return (
          <div key={index} className="project-section features-needed-section">
            <div className="section-content">
              <h2 className="section-title">{section.title}</h2>
              <div className="features-grid-audiyo">
                {section.features && section.features.map((feature, idx) => (
                  <div key={idx} className="feature-button-audiyo">
                    {feature}
                  </div>
                ))}
              </div>
            </div>
          </div>
        );
      case "wireframes-audiyo":
        return (
          <div key={index} className="project-section wireframes-audiyo-section">
            <div className="section-content">
              <h2 className="section-title">{section.title}</h2>
              {section.wireframeSets && section.wireframeSets.map((set, setIdx) => (
                <div key={setIdx} className="wireframe-set-audiyo">
                  <h3 className="wireframe-set-title-audiyo">{set.name}</h3>
                  {set.type === "sharing" ? (
                    <>
                      <h4 className="wireframe-subtitle-audiyo">Initial Sharing Flow</h4>
                      <p className="wireframe-description-audiyo">{set.initialDescription}</p>
                      <div className="wireframe-images-audiyo">
                        {set.initialFlow && set.initialFlow.map((item, idx) => (
                          <img key={idx} src={item.image} alt={`Initial flow ${idx + 1}`} className="wireframe-image-audiyo" />
                        ))}
                      </div>
                      <h4 className="wireframe-subtitle-audiyo">Final Sharing Flow</h4>
                      <p className="wireframe-description-audiyo">{set.finalDescription}</p>
                      <div className="wireframe-images-audiyo">
                        {set.finalFlow && set.finalFlow.map((item, idx) => (
                          <img key={idx} src={item.image} alt={`Final flow ${idx + 1}`} className="wireframe-image-audiyo" />
                        ))}
                      </div>
                    </>
                  ) : (
                    <div className="wireframe-iterations-audiyo">
                      {set.iterations && set.iterations.map((iteration, iterIdx) => (
                        <div key={iterIdx} className="wireframe-iteration-audiyo">
                          <img src={iteration.image} alt={`${set.name} iteration ${iterIdx + 1}`} className="wireframe-iteration-image-audiyo" />
                          {iteration.description && (
                            <p className="wireframe-iteration-description-audiyo">{iteration.description}</p>
                          )}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        );
      case "stakeholder-grid":
        return (
          <div
            key={index}
            className={`project-section stakeholder-grid-section${section.tone === "ink" ? " stakeholder-grid-section--ink" : ""}`}
          >
            <div className="section-content">
              <h2 className="section-title">{section.title}</h2>
              <div className="stakeholder-grid">
                {section.items && section.items.map((item, idx) => (
                  <div key={idx} className={`stakeholder-box ${item.bgColor === "dark" ? "stakeholder-dark" : item.bgColor === "light" ? "stakeholder-light" : "stakeholder-white"}`}>
                    <div className={`stakeholder-box-content ${item.textColor === "white" ? "text-white" : "text-black"}`}>
                      <strong className="stakeholder-box-title">{item.title}</strong>
                      <div className="stakeholder-box-text">{item.content}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        );
      case "competitive-analysis":
        const sliderKey = `competitive-${index}`;
        const currentSlide = sliderIndices[sliderKey] || 0;
        const slides = section.slides || [];
        
        const goToSlide = (newIndex) => {
          setSliderIndices(prev => ({
            ...prev,
            [sliderKey]: newIndex
          }));
        };
        
        const nextSlide = () => {
          goToSlide((currentSlide + 1) % slides.length);
        };
        
        const prevSlide = () => {
          goToSlide((currentSlide - 1 + slides.length) % slides.length);
        };
        
        return (
          <div key={index} className="project-section competitive-analysis-section">
            <div className="section-content">
              <h2 className="section-title">{section.title}</h2>
              <div className="competitive-logos">
                {section.logos && section.logos.map((logo, idx) => (
                  <img key={idx} src={logo.src} alt={logo.alt} className="competitive-logo" />
                ))}
              </div>
              {slides.length > 0 && (
                <div className="competitive-slider">
                  <div className="slider-container">
                    <button className="slider-arrow slider-arrow-left" onClick={prevSlide}>
                      <img src="/images/scraped/arrow-left.png" alt="Previous" className="arrow-icon" />
                    </button>
                    <div className="slider-mask">
                      {slides.map((slide, idx) => (
                        <div
                          key={idx}
                          className={`slider-slide ${idx === currentSlide ? 'active' : ''}`}
                          style={{
                            backgroundImage: `url(${slide.src})`,
                            backgroundPosition: 'center',
                            backgroundRepeat: 'no-repeat',
                            backgroundSize: 'contain'
                          }}
                        >
                        </div>
                      ))}
                    </div>
                    <button className="slider-arrow slider-arrow-right" onClick={nextSlide}>
                      <img src="/images/scraped/arrow-right.png" alt="Next" className="arrow-icon" />
                    </button>
                  </div>
                  <div className="slider-nav">
                    {slides.map((_, idx) => (
                      <button
                        key={idx}
                        className={`slider-dot ${idx === currentSlide ? 'active' : ''}`}
                        onClick={() => goToSlide(idx)}
                      />
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        );
      case "verticals-grid":
        return (
          <div key={index} className="project-section verticals-grid-section">
            <div className="section-content">
              <h2 className="section-title">{section.title}</h2>
              {section.subtitle && <div className="verticals-subtitle">{section.subtitle}</div>}
              <div className="verticals-grid">
                {section.verticals && section.verticals.map((vertical, idx) => (
                  <div key={idx} className={`vertical-box vertical-${vertical.color}`}>
                    <div className="vertical-box-text">{vertical.name}</div>
                  </div>
                ))}
              </div>
              {section.discoverItems && (
                <div className="verticals-discover-wrapper">
                  <div className="verticals-discover-title">Discover for each vertical:</div>
                  <div className="verticals-discover-grid">
                    {section.discoverItems.map((item, idx) => (
                      <div key={idx} className="discover-button">{item}</div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        );
      case "user-flows":
        return (
          <div key={index} className="project-section user-flows-section">
            <div className="section-content">
              <h2 className="section-title">{section.title}</h2>
              {section.intro && <p className="user-flows-intro">{section.intro}</p>}
              <div className="user-flows-legend" aria-hidden="true">
                <span className="user-flows-legend-item user-flows-legend-screen">Screen / state</span>
                <span className="user-flows-legend-item user-flows-legend-action">User action</span>
              </div>
              <div className="user-flows-list">
                {section.flows && section.flows.map((flow, flowIdx) => (
                  <article key={flowIdx} className="user-flow-block">
                    <header className="user-flow-header">
                      <span className="user-flow-index" aria-hidden="true">
                        {String(flowIdx + 1).padStart(2, "0")}
                      </span>
                      <div className="user-flow-heading">
                        <h3 className="user-flow-name">{flow.name}</h3>
                        {flow.persona && <p className="user-flow-persona">{flow.persona}</p>}
                        {flow.goal && <p className="user-flow-goal">{flow.goal}</p>}
                      </div>
                    </header>
                    <SproutUserFlowMap flow={flow} mapId={`flow-${flowIdx}`} />
                  </article>
                ))}
              </div>
            </div>
          </div>
        );
      case "mvp-dark":
        return (
          <div
            key={index}
            className={`project-section mvp-dark-section${section.tone === "ink" ? " mvp-dark-section--ink" : ""}`}
          >
            <div className="section-content">
              <h2 className="section-title mvp-title">{section.title}</h2>
              {section.features && (
                <ul className="mvp-list">
                  {section.features.map((feature, idx) => (
                    <li key={idx} className="mvp-item">
                      <span className="mvp-item-index" aria-hidden="true">
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                      <span className="mvp-item-copy">{feature}</span>
                    </li>
                  ))}
                </ul>
              )}
              <h2 className="section-title mvp-title">Objectives</h2>
              {section.objectives && (
                <ul className="mvp-objectives">
                  {section.objectives.map((objective, idx) => (
                    <li key={idx} className="mvp-objective-chip">{objective}</li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        );
      case "wireframes-grid":
        return (
          <div key={index} className="project-section wireframes-grid-section">
            <div className="section-content">
              <h2 className="section-title">{section.title}</h2>
              {section.wireframeSets && section.wireframeSets.map((set, setIdx) => (
                <div key={setIdx} className="wireframe-set">
                  <h3 className="wireframe-set-title">{set.name}</h3>
                  {set.description && (
                    <ul className="wireframe-description">
                      {set.description.map((desc, descIdx) => (
                        <li key={descIdx}>{desc}</li>
                      ))}
                    </ul>
                  )}
                  <div className="wireframe-images mc-wf-compare-grid">
                    {set.images && set.images.map((img, imgIdx) => (
                      <div key={imgIdx} className="mc-wf-browser-frame">
                        <div className="mc-wf-browser-bar">
                          <span className="mc-wf-badge">{img.label || img.alt}</span>
                          <button
                            type="button"
                            className="mc-wf-zoom-btn"
                            onClick={() =>
                              setLightbox(
                                img.wfId
                                  ? { wfId: img.wfId, caption: `${set.name} — ${img.alt}` }
                                  : { src: img.src, caption: `${set.name} — ${img.alt}` }
                              )
                            }
                          >
                            Zoom ⤢
                          </button>
                        </div>
                        <div
                          className={`mc-wf-scroll-body ${img.wfId ? "is-vector-wf" : ""}`}
                          onClick={() =>
                            setLightbox(
                              img.wfId
                                ? { wfId: img.wfId, caption: `${set.name} — ${img.alt}` }
                                : { src: img.src, caption: `${set.name} — ${img.alt}` }
                            )
                          }
                          title="Click to zoom"
                        >
                          {img.wfId ? (
                            <RelSciWireframeRenderer wfId={img.wfId} />
                          ) : (
                            <img src={img.src} alt={img.alt} className="mc-wf-crisp-img" loading="lazy" />
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        );
      case "user-testing-dark":
        return (
          <div key={index} className="project-section user-testing-dark-section mc-ut-compact">
            <div className="section-content">
              <div className="mc-ut-head">
                <h2 className="section-title" style={{ margin: 0 }}>{section.title}</h2>
                {section.subjects && (
                  <span className="mc-ut-subjects-pill">{section.subjects} Subjects</span>
                )}
              </div>
              <div className="mc-ut-grid">
                {section.verticals && (
                  <div className="mc-ut-card">
                    <h3 className="mc-ut-card-title">Verticals</h3>
                    <div className="mc-ut-vertical-chips">
                      {section.verticals.map((vertical, idx) => (
                        <span key={idx} className="mc-ut-chip">
                          {vertical.name} <strong>{vertical.count}</strong>
                        </span>
                      ))}
                    </div>
                  </div>
                )}
                {section.tasks && (
                  <div className="mc-ut-card">
                    <h3 className="mc-ut-card-title">Tasks</h3>
                    <ul className="mc-ut-list">
                      {section.tasks.map((task, idx) => (
                        <li key={idx}>{task}</li>
                      ))}
                    </ul>
                  </div>
                )}
                {section.comprehension && (
                  <div className="mc-ut-card">
                    <h3 className="mc-ut-card-title">Comprehension</h3>
                    <ul className="mc-ut-list is-muted">
                      {section.comprehension.map((item, idx) => (
                        <li key={idx}>{item}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </div>
          </div>
        );
      case "audiyo-elijah-spotlight":
        return <AudiyoElijahSpotlight key={index} onZoom={setLightbox} />;
      case "audiyo-comp-matrices":
        return <AudiyoCompMatrices key={index} onZoom={setLightbox} />;
      case "audiyo-user-acquisition":
        return <AudiyoUserAcquisition key={index} />;
      case "audiyo-elijah-storyboard":
        return <AudiyoElijahStoryboard key={index} onZoom={setLightbox} />;
      case "audiyo-prioritization":
        return <AudiyoPrioritization key={index} />;
      case "audiyo-screen-architecture":
        return <AudiyoScreenArchitecture key={index} />;
      case "audiyo-wireframe-showcase":
        return <AudiyoWireframeShowcase key={index} onZoom={setLightbox} />;
      case "aig-competitive-analysis":
        return <AigCompetitiveAnalysis key={index} onZoom={setLightbox} />;
      case "aig-autopay-research":
        return <AigAutoPayResearch key={index} onZoom={setLightbox} />;
      case "aig-user-flows":
        return <AigUserFlows key={index} onZoom={setLightbox} />;
      case "sprout-paper-validation": {
        const closedTrades = [
          { token: "SOLdiers Kintara", pnl: "+$337.11", mcap: "$236K", reason: "Take Profit", win: true },
          { token: "Base_coin (50%)", pnl: "+$25.41", mcap: "$1.5M", reason: "Partial TP", win: true },
          { token: "Bullgle", pnl: "−$92.91", mcap: "$2.2K", reason: "Stop Loss", win: false },
          { token: "BULLCYCLE", pnl: "−$96.94", mcap: "$1.6K", reason: "Stop Loss", win: false },
          { token: "Yank", pnl: "−$55.69", mcap: "$8.0K", reason: "Stop Loss", win: false },
          { token: "kryptonite", pnl: "−$54.04", mcap: "$5.7K", reason: "Stop Loss", win: false },
          { token: "Mayuree", pnl: "−$47.94", mcap: "$24K", reason: "Stop Loss", win: false },
          { token: "Cucurella Cat", pnl: "−$44.98", mcap: "$13K", reason: "Stop Loss", win: false },
          { token: "poohcoin", pnl: "−$43.12", mcap: "$11K", reason: "Stop Loss", win: false },
          { token: "Him", pnl: "−$42.24", mcap: "$12K", reason: "Stop Loss", win: false },
        ];
        return (
          <div key={index} className="project-section mc-paper-val-section">
            <div className="section-content">
              <div className="mc-paper-val-grid">
                <div className="mc-paper-val-copy">
                  <span className="mc-section-eyebrow">
                    Phase 01 · Simulated Trading Audit
                  </span>
                  <h2 className="section-title" style={{ marginBottom: "0.75rem" }}>
                    {section.title}
                  </h2>
                  <p className="mc-suite-lead" style={{ marginBottom: "1.35rem" }}>
                    {section.content}
                  </p>
                  <div className="mc-paper-stats">
                    <div className="mc-paper-stat">
                      <strong>148</strong>
                      <span>Practice Trades</span>
                    </div>
                    <div className="mc-paper-stat is-warn">
                      <strong>14.2%</strong>
                      <span>Win Rate</span>
                    </div>
                    <div className="mc-paper-stat is-loss">
                      <strong>−$2,237</strong>
                      <span>Simulated P/L</span>
                    </div>
                  </div>
                </div>

                <div className="mc-paper-ledger">
                  <div className="mc-paper-ledger-bar">
                    <span>Closed Trades Sample · Paper Ledger</span>
                    <span className="mc-paper-pill">SIMULATED</span>
                  </div>
                  <div className="mc-paper-table-wrap">
                    <table className="mc-paper-table">
                      <thead>
                        <tr>
                          <th>Token</th>
                          <th>P/L</th>
                          <th>Exit Value</th>
                          <th>Exit Reason</th>
                        </tr>
                      </thead>
                      <tbody>
                        {closedTrades.map((row) => (
                          <tr key={row.token}>
                            <td className="mc-paper-token">
                              <i className={`mc-paper-dot ${row.win ? "is-win" : "is-loss"}`} />
                              {row.token}
                            </td>
                            <td className={`mc-paper-pnl ${row.win ? "is-win" : "is-loss"}`}>
                              {row.pnl}
                            </td>
                            <td>{row.mcap}</td>
                            <td>
                              <span className={`mc-paper-reason ${row.win ? "is-win" : "is-loss"}`}>
                                {row.reason}
                              </span>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );
      }
      case "radar-print-flow":
        return <RadarPrintFlow key={index} onZoom={setLightbox} />;
      case "relsci-sitemap":
        return <RelSciSitemap key={index} onZoom={setLightbox} />;
      case "relsci-conversion-flow":
        return <RelSciConversionFlow key={index} onZoom={setLightbox} />;
      case "relsci-ab-testing":
        return <RelSciAbTesting key={index} onZoom={setLightbox} />;
      case "relsci-style-guide":
        return <RelSciStyleGuide key={index} />;
      case "ab-testing-grid":
        return (
          <div key={index} className="project-section ab-testing-grid-section">
            <div className="section-content">
              <h2 className="section-title">{section.title}</h2>
              <div className="ab-testing-grid">
                {section.tests && section.tests.map((test, idx) => (
                  <div key={idx} className="ab-test-item">
                    <img src={test.image} alt={test.caption} className="ab-test-image" />
                    <div className="ab-test-caption">{test.caption}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        );
      case "background-image":
        return (
          <div key={index} className="project-section background-image-section">
            {section.title && <h2 className="section-title">{section.title}</h2>}
            <div 
              className="background-image-container"
              style={{
                backgroundImage: `url(${section.backgroundImage})`,
                backgroundPosition: "center center",
                backgroundRepeat: "no-repeat",
                backgroundSize: "cover",
                backgroundAttachment: "fixed",
                height: "100%",
                minHeight: "600px"
              }}
            ></div>
          </div>
        );
      case "iterations":
        return (
          <div key={index} className="project-section iterations-section">
            <div className="section-content">
              <h2 className="section-title">{section.title}</h2>
              {section.iterationGroups && section.iterationGroups.map((group, groupIdx) => (
                <div key={groupIdx} className="iteration-group">
                  <h3 className="iteration-group-title">{group.name}</h3>
                  {group.iterations && group.iterations.map((iteration, iterIdx) => (
                    <div key={iterIdx} className="iteration-item">
                      <div className="iteration-content">
                        <h4 className="iteration-title">{iteration.title}</h4>
                        {iteration.points && (
                          <ul className="iteration-points">
                            {iteration.points.map((point, pointIdx) => (
                              <li key={pointIdx}>{point}</li>
                            ))}
                          </ul>
                        )}
                      </div>
                      {iteration.image && (
                        <div className="iteration-image-wrapper">
                          <img src={iteration.image} alt={`${group.name} ${iteration.title}`} className="iteration-image" />
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>
        );
      case "user-testing-aig":
        return (
          <div key={index} className="project-section user-testing-aig-section">
            <div className="section-content">
              <h2 className="section-title">{section.title}</h2>
              <div className="user-testing-aig-grid">
                {section.tool && (
                  <div className="user-testing-aig-item">
                    <h3 className="user-testing-aig-label">Tool</h3>
                    <div className="user-testing-aig-value">{section.tool}</div>
                  </div>
                )}
                {section.participants && (
                  <div className="user-testing-aig-item">
                    <h3 className="user-testing-aig-label">Participants</h3>
                    <div className="user-testing-aig-value">{section.participants}</div>
                  </div>
                )}
                {section.findings && (
                  <div className="user-testing-aig-item user-testing-aig-findings">
                    <h3 className="user-testing-aig-label"><strong>Findings</strong></h3>
                    <ul className="user-testing-aig-list">
                      {section.findings.map((finding, idx) => (
                        <li key={idx}><strong>{finding}</strong></li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </div>
          </div>
        );
      case "conclusion":
        return (
          <div key={index} className="project-section conclusion-section">
            <div className="section-content">
              <h2 className="section-title">{section.title}</h2>
              {section.points && (
                <ul className="conclusion-list">
                  {section.points.map((point, idx) => (
                    <li key={idx}>{point}</li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className={`portfolio-page ${story ? "sj-page" : ""}`} style={{ "--project-color": project.color }} data-project={projectSlug}>
      <PortfolioNav />
      <section className="project-detail">
        <div className="project-detail-container">
          <div className="mc-case-meta-row">
            <button
              type="button"
              className="mc-case-back-btn"
              onClick={() => {
                navigate("/");
                window.scrollTo({ top: 0, left: 0, behavior: "instant" });
              }}
            >
              ← Back to All Work
            </button>
            <span className="project-category" style={{ color: project.color }}>
              {project.category}
            </span>
          </div>
          <div className="project-header">
            {project.logo && (
              <div className="project-logo-wrapper">
                <img src={project.logo} alt={project.title} className="project-logo" />
              </div>
            )}
            <h1 className="project-title">{project.title}</h1>
            {project.productLine && (
              <p className="project-product-line" style={{ color: project.color }}>
                {project.productLine}
              </p>
            )}
            <p className="project-subtitle">{project.subtitle}</p>
          </div>

          {projectSlug === "crypto-alert-system" ? (
            <div className={`project-hero-image-wrapper ${forcedHero ? "crypto-alert-hero-wrap" : "mc-suite-hero-wrap"}`}>
              {!forcedHero ? (
                <SproutSuiteHero />
              ) : showIsoHero ? (
                <img
                  src="/images/hero/crypto-alert-hero-iso.png"
                  alt="Floating isometric composite of crypto alert cards over a trading chart"
                  className="project-hero-image-img crypto-alert-hero-iso"
                  loading="eager"
                />
              ) : showCanvasHero ? (
                <CryptoAlertHeroCanvas />
              ) : (
                <CryptoAlertHero />
              )}
            </div>
          ) : (
            project.heroImage && (
              <div className="project-hero-image-wrapper">
                <img
                  src={project.heroImage}
                  alt={project.title}
                  className={`project-hero-image-img ${projectSlug === "relsci-radar" ? "radar-hero" : ""}`}
                  loading="eager"
                  onError={(e) => {
                    console.error("Hero image failed to load:", project.heroImage);
                    e.target.style.display = "none";
                  }}
                  onLoad={() => {
                    console.log("Hero image loaded successfully:", project.heroImage);
                  }}
                />
              </div>
            )
          )}

          {story === "crypto-alert-system" && <MansaiStory />}
          {story === "crypto-alert-system" && <ChapterMarker />}

          <div className="project-intro">
            <p className="project-description">{project.description}</p>
            
            {project.opportunity && (
              <div className="project-info-block">
                <h3>Opportunity</h3>
                {Array.isArray(project.opportunity) ? (
                  <ul>
                    {project.opportunity.map((item, idx) => (
                      <li key={idx}>{item}</li>
                    ))}
                  </ul>
                ) : (
                  <p>{project.opportunity}</p>
                )}
              </div>
            )}

            {project.objective && (
              <div className="project-info-block">
                <h3>Objective</h3>
                {Array.isArray(project.objective) ? (
                  <ul>
                    {project.objective.map((item, idx) => (
                      <li key={idx}>{item}</li>
                    ))}
                  </ul>
                ) : (
                  <p>{project.objective}</p>
                )}
              </div>
            )}

            {project.finalProduct && (
              <div className="project-info-block">
                <h3>The Final Product</h3>
                <p>{project.finalProduct}</p>
              </div>
            )}

            {project.strategy && (
              <div className="project-info-block">
                <h3>Strategy</h3>
                <ul>
                  {project.strategy.map((item, idx) => (
                    <li key={idx}>{item}</li>
                  ))}
                </ul>
              </div>
            )}

            {project.kpis && (
              <div className="project-info-block">
                <h3>Establish Key Performance Indicators</h3>
                <ul>
                  {project.kpis.map((item, idx) => (
                    <li key={idx}>{item}</li>
                  ))}
                </ul>
              </div>
            )}

            {project.requirements && (
              <div className="project-info-block">
                <h3>Brief Requirements</h3>
                <ul>
                  {project.requirements.map((item, idx) => (
                    <li key={idx}><strong>{item}</strong></li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          {projectSlug === "crypto-alert-system" ? (
            <SproutSuiteStudy
              phase1Evidence={
                project.sections && project.sections.length > 0 ? (
                  <div className="project-sections" style={{ marginTop: "1.5rem" }}>
                    {project.sections.map((section, index) =>
                      renderSection(section, index)
                    )}
                  </div>
                ) : null
              }
            />
          ) : (
            <>
              <CaseStudyHighlights projectSlug={projectSlug} />
              {project.sections && project.sections.length > 0 && (
                <div className="project-sections">
                  <h2 className="process-heading">Design Process &amp; Artifacts</h2>
                  {radarStory && <RadarStory />}
                  {relsciStory && <RelSciStory />}
                  {project.sections.map((section, index) =>
                    (radarStory && index < 2) || (relsciStory && index < 1) ? null : audiyoStory && section.type === "audiyo-elijah-storyboard" ? (
                      <AudiyoStory key={index} />
                    ) : aigStory && section.type === "iterations" ? (
                      <React.Fragment key={index}>
                        <AigStory />
                        {renderSection(section, index)}
                      </React.Fragment>
                    ) : (
                      renderSection(section, index)
                    )
                  )}
                </div>
              )}
            </>
          )}

          <CaseStudyBottomNav currentSlug={projectSlug} />
          {lightbox && (
            <div
              className="mc-lightbox-backdrop"
              onClick={() => setLightbox(null)}
              role="dialog"
              aria-modal="true"
              aria-label={lightbox.caption || "Zoomed artifact"}
            >
              <div className="mc-lightbox-inner" onClick={(e) => e.stopPropagation()}>
                <div className="mc-lightbox-bar">
                  <span>{lightbox.caption}</span>
                  <button
                    type="button"
                    className="mc-lightbox-close"
                    onClick={() => setLightbox(null)}
                    aria-label="Close zoom view"
                  >
                    ✕
                  </button>
                </div>
                <div className="mc-lightbox-scroll">
                  {lightbox.wfId ? (
                    <div className="mc-lightbox-wf-wrap">
                      <RelSciWireframeRenderer wfId={lightbox.wfId} />
                    </div>
                  ) : (
                    <img src={lightbox.src} alt={lightbox.caption || ""} className="mc-lightbox-img" />
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};
