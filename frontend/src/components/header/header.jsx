import React, { useLayoutEffect } from "react";
import "./header.css";
import { Row, Container } from "react-bootstrap";

function textWidth(el) {
  const range = document.createRange();
  range.selectNodeContents(el);
  return range.getBoundingClientRect().width;
}

function outerHeight(el) {
  const style = getComputedStyle(el);
  return (
    el.getBoundingClientRect().height +
    parseFloat(style.marginTop) +
    parseFloat(style.marginBottom)
  );
}

const Header = () => {
  useLayoutEffect(() => {
    const header = document.getElementById("header");
    if (!header) return undefined;

    let naturalBannerH = 0;

    const fit = () => {
      if (window.scrollY > 2) return;

      const titles = [...header.querySelectorAll("h1")];
      const rows = [...header.querySelectorAll(".name-head, .front")];
      const banner = document.querySelector(".banner");
      if (!titles.length) return;

      const screenH = window.innerHeight;
      if (banner && window.scrollY <= 2) {
        naturalBannerH = Math.round(banner.offsetHeight);
        document.documentElement.style.setProperty(
          "--banner-dock-height",
          `${naturalBannerH}px`
        );
        document.documentElement.style.setProperty(
          "--hero-viewport",
          `${screenH}px`
        );
      }

      const bannerH = naturalBannerH || 240;
      const sampleStyle = getComputedStyle(titles[0]);
      const available = Math.max(
        titles[0].clientWidth -
          parseFloat(sampleStyle.paddingLeft) -
          parseFloat(sampleStyle.paddingRight) -
          2,
        160
      );

      titles.forEach((el) => {
        el.style.fontSize = "100px";
      });
      const widest = Math.max(...titles.map((el) => textWidth(el)), 1);
      const fitted = (available / widest) * 100;
      // Stay well under a full-bleed line. Scale with the screen, then stop growing.
      let size = Math.min(fitted, Math.min(window.innerWidth * 0.07, 152));

      const applySize = (px) => {
        titles.forEach((el) => {
          el.style.fontSize = `${px}px`;
        });
      };

      applySize(size);

      const headerStyle = getComputedStyle(header);
      const padY =
        parseFloat(headerStyle.paddingTop) +
        parseFloat(headerStyle.paddingBottom);
      const used = () =>
        rows.reduce((sum, row) => sum + outerHeight(row), 0) + padY;
      const limit = screenH - bannerH;

      if (used() > limit) {
        const titlesH = titles.reduce((sum, el) => sum + outerHeight(el), 0);
        const other = Math.max(used() - titlesH, 0);
        const titleBudget = Math.max(limit - other - 4, titles.length * 40);
        size *= titleBudget / Math.max(titlesH, 1);
        applySize(size);
      }
    };

    fit();
    window.addEventListener("resize", fit);

    let cancelled = false;
    document.fonts?.ready?.then(() => {
      if (!cancelled) fit();
    });

    const banner = document.querySelector(".banner");
    const observer = banner ? new ResizeObserver(() => fit()) : null;
    if (banner && observer) observer.observe(banner);

    return () => {
      cancelled = true;
      window.removeEventListener("resize", fit);
      observer?.disconnect();
    };
  }, []);

  return (
    <Container fluid className="header" id="header">
      <Row className="name-head">
        <h1>nidhi parab.</h1>
        <p>a work in progress.</p>
      </Row>

      <Row className="front">
        <h1>ai engineer.</h1>
        <p>turning research into product.</p>
      </Row>
    </Container>
  );
};

export default Header;
