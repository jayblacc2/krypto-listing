import React from "react";

const AboutPage = () => {
  const featureCardStyle = {
    padding: "35px 25px",
    background: "linear-gradient(145deg, #ffffff 0%, #f8f9ff 100%)",
    borderRadius: "20px",
    border: "1px solid rgba(102, 126, 234, 0.1)",
    transition: "all 0.4s cubic-bezier(0.4, 0, 0.2, 1)",
    cursor: "pointer",
    position: "relative",
    overflow: "hidden",
    boxShadow: "0 8px 32px rgba(102, 126, 234, 0.1)",
  };

  const featureCardHoverStyle = {
    transform: "translateY(-8px)",
    boxShadow: "0 20px 60px rgba(102, 126, 234, 0.25)",
    borderColor: "rgba(102, 126, 234, 0.3)",
  };

  const techBadgeStyle = {
    padding: "12px 24px",
    background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
    color: "white",
    borderRadius: "30px",
    fontSize: "0.95rem",
    fontWeight: "600",
    boxShadow: "0 6px 20px rgba(102, 126, 234, 0.3)",
    transition: "all 0.3s ease",
    cursor: "pointer",
    border: "none",
    position: "relative",
    overflow: "hidden",
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
        padding: "20px",
        fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
        position: "relative",
      }}
    >
      {/* Animated background elements */}
      <div
        style={{
          position: "absolute",
          top: "10%",
          left: "10%",
          width: "100px",
          height: "100px",
          background: "rgba(255, 255, 255, 0.1)",
          borderRadius: "50%",
          animation: "float 6s ease-in-out infinite",
        }}
      />
      <div
        style={{
          position: "absolute",
          top: "60%",
          right: "15%",
          width: "150px",
          height: "150px",
          background: "rgba(255, 255, 255, 0.05)",
          borderRadius: "50%",
          animation: "float 8s ease-in-out infinite reverse",
        }}
      />

      <div
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
          backgroundColor: "rgba(255, 255, 255, 0.98)",
          borderRadius: "24px",
          padding: "60px 40px",
          boxShadow: "0 25px 80px rgba(0, 0, 0, 0.15)",
          backdropFilter: "blur(20px)",
          border: "1px solid rgba(255, 255, 255, 0.2)",
          position: "relative",
        }}
      >
        {/* Header Section */}
        <div
          style={{
            textAlign: "center",
            marginBottom: "60px",
            position: "relative",
          }}
        >
          <div
            style={{
              position: "absolute",
              top: "-20px",
              left: "50%",
              transform: "translateX(-50%)",
              width: "80px",
              height: "4px",
              background: "linear-gradient(90deg, #667eea, #764ba2)",
              borderRadius: "2px",
            }}
          />
          <h1
            style={{
              fontSize: "clamp(2.5rem, 5vw, 4rem)",
              background: "linear-gradient(45deg, #667eea, #764ba2)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
              marginBottom: "24px",
              fontWeight: "800",
              letterSpacing: "-0.02em",
              lineHeight: "1.1",
            }}
          >
            Crypto Dashboard
          </h1>
          <p
            style={{
              fontSize: "clamp(1.1rem, 2vw, 1.4rem)",
              color: "#555",
              maxWidth: "700px",
              margin: "0 auto",
              lineHeight: "1.7",
              fontWeight: "400",
            }}
          >
            Your comprehensive platform for tracking cryptocurrency markets and
            making informed investment decisions with real-time data and advanced analytics.
          </p>
        </div>

        {/* Features Grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
            gap: "30px",
            marginBottom: "60px",
          }}
        >
          {[
            {
              icon: "📊",
              title: "Real-time Data",
              description: "Get up-to-date cryptocurrency prices, market caps, and trading volumes from reliable sources with live updates.",
            },
            {
              icon: "🔍",
              title: "Advanced Filtering",
              description: "Filter and sort cryptocurrencies by various metrics to find the perfect investment opportunities that match your strategy.",
            },
            {
              icon: "📱",
              title: "Responsive Design",
              description: "Access your crypto dashboard seamlessly across all devices - desktop, tablet, and mobile with optimized performance.",
            },
          ].map((feature, index) => (
            <div
              key={index}
              style={featureCardStyle}
              onMouseEnter={(e) => {
                Object.assign(e.target.style, featureCardHoverStyle);
              }}
              onMouseLeave={(e) => {
                Object.assign(e.target.style, featureCardStyle);
              }}
            >
              <div
                style={{
                  fontSize: "3rem",
                  marginBottom: "20px",
                  textAlign: "center",
                }}
              >
                {feature.icon}
              </div>
              <h3
                style={{
                  color: "#2d3748",
                  marginBottom: "16px",
                  fontSize: "1.5rem",
                  fontWeight: "700",
                  textAlign: "center",
                }}
              >
                {feature.title}
              </h3>
              <p
                style={{
                  color: "#4a5568",
                  lineHeight: "1.7",
                  fontSize: "1rem",
                  textAlign: "center",
                }}
              >
                {feature.description}
              </p>
            </div>
          ))}
        </div>

        {/* Mission Statement */}
        <div
          style={{
            textAlign: "center",
            padding: "50px 40px",
            background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
            borderRadius: "20px",
            color: "white",
            marginBottom: "50px",
            position: "relative",
            overflow: "hidden",
          }}
        >
          <div
            style={{
              position: "absolute",
              top: "-50%",
              right: "-50%",
              width: "200%",
              height: "200%",
              background: "radial-gradient(circle, rgba(255,255,255,0.1) 0%, transparent 70%)",
              pointerEvents: "none",
            }}
          />
          <h2
            style={{
              fontSize: "clamp(1.8rem, 4vw, 2.5rem)",
              marginBottom: "24px",
              fontWeight: "700",
              position: "relative",
              zIndex: 1,
            }}
          >
            Our Mission
          </h2>
          <p
            style={{
              fontSize: "clamp(1rem, 2vw, 1.3rem)",
              lineHeight: "1.8",
              maxWidth: "900px",
              margin: "0 auto",
              opacity: "0.95",
              position: "relative",
              zIndex: 1,
              fontWeight: "400",
            }}
          >
            To democratize cryptocurrency investing by providing intuitive tools
            and real-time data that empower both beginners and experienced
            traders to make confident decisions in the digital asset space.
          </p>
        </div>

        {/* Technology Stack */}
        <div
          style={{
            textAlign: "center",
            marginBottom: "40px",
          }}
        >
          <h2
            style={{
              fontSize: "clamp(1.8rem, 4vw, 2.5rem)",
              color: "#2d3748",
              marginBottom: "40px",
              fontWeight: "700",
            }}
          >
            Built With Modern Technology
          </h2>
          <div
            style={{
              display: "flex",
              justifyContent: "center",
              flexWrap: "wrap",
              gap: "16px",
            }}
          >
            {["React", "Vite", "JavaScript", "CSS3", "API Integration"].map(
              (tech, index) => (
                <span
                  key={index}
                  style={techBadgeStyle}
                  onMouseEnter={(e) => {
                    e.target.style.transform = "translateY(-3px) scale(1.05)";
                    e.target.style.boxShadow = "0 10px 30px rgba(102, 126, 234, 0.4)";
                  }}
                  onMouseLeave={(e) => {
                    e.target.style.transform = "translateY(0) scale(1)";
                    e.target.style.boxShadow = "0 6px 20px rgba(102, 126, 234, 0.3)";
                  }}
                >
                  {tech}
                </span>
              )
            )}
          </div>
        </div>

        {/* Footer */}
        <div
          style={{
            textAlign: "center",
            marginTop: "60px",
            paddingTop: "40px",
            borderTop: "2px solid #e2e8f0",
          }}
        >
          <p
            style={{
              color: "#718096",
              fontSize: "1rem",
              fontWeight: "500",
            }}
          >
            © {new Date().getFullYear()} Crypto Dashboard. Built with ❤️ for the crypto community.
          </p>
        </div>
      </div>

      <style>
        {`
          @keyframes float {
            0%, 100% { transform: translateY(0px); }
            50% { transform: translateY(-20px); }
          }
          
          @media (max-width: 768px) {
            .container {
              padding: 30px 20px !important;
            }
          }
        `}
      </style>
    </div>
  );
};

export default AboutPage;
