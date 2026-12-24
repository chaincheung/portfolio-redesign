import React from "react";
import { ScrollJourney } from "./ScrollJourney";
import { PortfolioProcess } from "./PortfolioProcess";
import { PortfolioContact } from "./PortfolioContact";
import { PortfolioNav } from "./PortfolioNav";
import "./portfolio.css";
import "./midnight-coral.css";

// Portfolio page component
export const PortfolioPage = () => {
  return (
    <div className="portfolio-page sj-page">
      <PortfolioNav />
      <ScrollJourney />
      <PortfolioProcess />
      <PortfolioContact />
    </div>
  );
};

