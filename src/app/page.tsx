"use client";

import { Section, Block, Link } from "@/devlink/_Builtin";

export default function Home() {
  return (
    <Section
      tag="section"
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
      }}
    >
      <Block tag="div" className="container">
        <Block
          tag="div"
          className="hero-split"
          style={{
            textAlign: "center",
            maxWidth: "600px",
            margin: "0 auto",
            padding: "2rem",
            background: "rgba(255, 255, 255, 0.95)",
            borderRadius: "12px",
            boxShadow: "0 8px 32px rgba(0, 0, 0, 0.1)",
          }}
        >
          <h1
            className="margin-bottom-24px"
            style={{
              fontSize: "3rem",
              fontWeight: 700,
              color: "#2d3748",
              marginBottom: "1rem",
            }}
          >
            🪑 Seating App
          </h1>
          <Block 
            tag="p" 
            className="margin-bottom-24px"
            style={{
              fontSize: "1.2rem",
              color: "#4a5568",
              marginBottom: "2rem",
            }}
          >
            Welcome to your Webflow Cloud seating application! 
            This is a basic Next.js app ready for deployment.
          </Block>
          <div style={{ marginTop: "12px" }}>
            <Link
              button={true}
              options={{
                href: "#",
              }}
              className="button-primary"
              style={{
                borderRadius: "8px",
                background: "#4299e1",
                color: "#ffffff",
                padding: "12px 24px",
                fontSize: "1.1rem",
                fontWeight: "600",
                textDecoration: "none",
                display: "inline-block",
                transition: "all 0.3s ease",
                boxShadow: "0 4px 12px rgba(66, 153, 225, 0.3)",
              }}
            >
              Get Started
            </Link>
          </div>
        </Block>
      </Block>
    </Section>
  );
}
