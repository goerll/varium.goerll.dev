import type { VariantMap } from "./VariantPicker.types";

const testimonials = [
  {
    quote:
      "Varium cut our design review cycle from days to hours. The in-browser comparison made decisions obvious.",
    name: "Priya Mehta",
    role: "Frontend Lead, Cortex Studio",
  },
  {
    quote:
      "We were skeptical about agent-generated UI until we saw Varium's output. Now it's part of our default pipeline.",
    name: "Tobias Renner",
    role: "Design Engineer, Loft",
  },
  {
    quote:
      "Four variants, pick the one that fits, done. The workflow is exactly what our team was missing.",
    name: "Aline Petit",
    role: "Product Designer, Relay",
  },
];

const QuietBand = () => (
  <section
    style={{
      padding: "88px 0 96px",
      borderTop: "1px solid var(--line)",
    }}
  >
    <div
      style={{
        width: "min(100%, 900px)",
        margin: "0 auto",
        display: "grid",
        gap: "48px",
      }}
    >
      {testimonials.map((t) => (
        <blockquote
          key={t.name}
          style={{
            margin: 0,
            display: "grid",
            gap: "12px",
          }}
        >
          <p
            style={{
              margin: 0,
              color: "var(--ink)",
              fontSize: "clamp(17px, 1.6vw, 22px)",
              lineHeight: 1.55,
              fontWeight: 500,
            }}
          >
            {t.quote}
          </p>
          <footer style={{ display: "flex", gap: "12px", alignItems: "center" }}>
            <span
              style={{
                color: "var(--green)",
                fontFamily: "var(--mono)",
                fontSize: "12px",
              }}
            >
              —
            </span>
            <span
              style={{
                color: "var(--muted)",
                fontSize: "13px",
                fontFamily: "var(--mono)",
              }}
            >
              {t.name}, {t.role}
            </span>
          </footer>
        </blockquote>
      ))}
    </div>
  </section>
);

const EditorialGrid = () => (
  <section
    style={{
      padding: "88px 0 96px",
      borderTop: "1px solid var(--line)",
    }}
  >
    <div
      style={{
        width: "min(100%, 1100px)",
        margin: "0 auto",
        padding: "0 24px",
      }}
    >
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(3, 1fr)",
          gap: "1px",
          background: "var(--line)",
        }}
      >
        {testimonials.map((t) => (
          <div
            key={t.name}
            style={{
              background: "var(--background)",
              padding: "40px 36px",
              display: "flex",
              flexDirection: "column",
              gap: "24px",
            }}
          >
            <svg
              width="32"
              height="24"
              viewBox="0 0 32 24"
              fill="none"
              style={{ opacity: 0.25 }}
              aria-hidden="true"
            >
              <path
                d="M0 24V14.4C0 6.4 4.8 1.6 14.4 0L16 2.4C10.4 3.6 7.2 6.4 6.4 10.4H12V24H0ZM20 24V14.4C20 6.4 24.8 1.6 34.4 0L36 2.4C30.4 3.6 27.2 6.4 26.4 10.4H32V24H20Z"
                fill="currentColor"
              />
            </svg>
            <p
              style={{
                margin: 0,
                color: "var(--soft)",
                fontSize: "15px",
                lineHeight: 1.6,
                flex: 1,
              }}
            >
              {t.quote}
            </p>
            <div>
              <p
                style={{
                  margin: "0 0 2px",
                  color: "var(--ink)",
                  fontSize: "13px",
                  fontWeight: 600,
                }}
              >
                {t.name}
              </p>
              <p
                style={{
                  margin: 0,
                  color: "var(--muted)",
                  fontSize: "12px",
                  fontFamily: "var(--mono)",
                }}
              >
                {t.role}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

const SplitPortrait = () => (
  <section
    style={{
      padding: "88px 0 96px",
      borderTop: "1px solid var(--line)",
    }}
  >
    <div
      style={{
        width: "min(100%, 1100px)",
        margin: "0 auto",
        padding: "0 24px",
      }}
    >
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 2fr",
          gap: "64px",
          alignItems: "start",
        }}
      >
        <div style={{ paddingTop: "8px" }}>
          <p
            style={{
              margin: "0 0 10px",
              color: "var(--green)",
              fontFamily: "var(--mono)",
              fontSize: "12px",
            }}
          >
            Proof
          </p>
          <h2
            style={{
              margin: 0,
              color: "var(--ink)",
              fontSize: "clamp(26px, 3vw, 42px)",
              fontWeight: 700,
              lineHeight: 1.1,
            }}
          >
            Teams ship faster with real design choices
          </h2>
        </div>

        <div style={{ display: "grid", gap: "36px" }}>
          {testimonials.map((t, i) => (
            <div
              key={t.name}
              style={{
                display: "grid",
                gridTemplateColumns: "48px 1fr",
                gap: "16px",
                alignItems: "start",
              }}
            >
              <img
                src={`https://source.unsplash.com/featured/96x96/?portrait,professional,person&sig=${i}`}
                alt=""
                aria-hidden="true"
                style={{
                  width: "48px",
                  height: "48px",
                  borderRadius: "50%",
                  objectFit: "cover",
                  filter: "grayscale(30%)",
                  display: "block",
                }}
              />
              <div style={{ display: "grid", gap: "8px" }}>
                <p
                  style={{
                    margin: 0,
                    color: "var(--soft)",
                    fontSize: "15px",
                    lineHeight: 1.55,
                  }}
                >
                  {t.quote}
                </p>
                <p
                  style={{
                    margin: 0,
                    color: "var(--ink)",
                    fontSize: "12px",
                    fontWeight: 600,
                  }}
                >
                  {t.name}
                </p>
                <p
                  style={{
                    margin: 0,
                    color: "var(--muted)",
                    fontSize: "11px",
                    fontFamily: "var(--mono)",
                  }}
                >
                  {t.role}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  </section>
);

const FocalCard = () => (
  <section
    style={{
      padding: "88px 0 96px",
      borderTop: "1px solid var(--line)",
    }}
  >
    <div
      style={{
        width: "min(100%, 720px)",
        margin: "0 auto",
        padding: "0 24px",
        textAlign: "center",
      }}
    >
      <img
        src="https://source.unsplash.com/featured/120x120/?portrait,woman,professional&sig=0"
        alt="Aline Petit"
        aria-hidden="true"
        style={{
          width: "64px",
          height: "64px",
          borderRadius: "50%",
          objectFit: "cover",
          marginBottom: "28px",
          filter: "grayscale(20%)",
          display: "inline-block",
        }}
      />

      <svg
        width="36"
        height="28"
        viewBox="0 0 36 28"
        fill="none"
        style={{ marginBottom: "24px", opacity: 0.2, display: "block", margin: "0 auto 24px" }}
        aria-hidden="true"
      >
        <path
          d="M0 28V16.8C0 7.2 5.6 1.6 16.8 0L18.4 2.8C12 4.4 8.4 7.6 7.2 12.4H14V28H0ZM20 28V16.8C20 7.2 25.6 1.6 36.8 0L38.4 2.8C32 4.4 28.4 7.6 27.2 12.4H34V28H20Z"
          fill="currentColor"
        />
      </svg>

      <blockquote>
        <p
          style={{
            margin: "0 0 24px",
            color: "var(--ink)",
            fontSize: "clamp(20px, 2.2vw, 28px)",
            lineHeight: 1.4,
            fontWeight: 600,
          }}
        >
          Four variants, pick the one that fits, done. The workflow is exactly
          what our team was missing.
        </p>
        <footer>
          <p
            style={{
              margin: "0 0 2px",
              color: "var(--ink)",
              fontSize: "14px",
              fontWeight: 600,
            }}
          >
            Aline Petit
          </p>
          <p
            style={{
              margin: 0,
              color: "var(--muted)",
              fontSize: "12px",
              fontFamily: "var(--mono)",
            }}
          >
            Product Designer, Relay
          </p>
        </footer>
      </blockquote>

      <div
        style={{
          display: "flex",
          justifyContent: "center",
          gap: "8px",
          marginTop: "36px",
        }}
      >
        {testimonials.map((t, i) => (
          <span
            key={t.name}
            style={{
              width: "6px",
              height: "6px",
              borderRadius: "50%",
              background: i === 2 ? "var(--green)" : "var(--line)",
              display: "block",
            }}
            aria-label={t.name}
          />
        ))}
      </div>
    </div>
  </section>
);

export const variants: VariantMap = {
  "Quiet Band": QuietBand,
  "Editorial Grid": EditorialGrid,
  "Split Portrait": SplitPortrait,
  "Focal Card": FocalCard,
};
