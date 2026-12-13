import { ImageResponse } from "next/og";
import { NextRequest } from "next/server";

export const runtime = "edge";

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const name = (searchParams.get("name") || "DHAKA SURVIVOR").slice(0, 18);
  const day = searchParams.get("day") || "30";
  const cash = Number(searchParams.get("cash") || "4500").toLocaleString("en-IN");
  const grade = (searchParams.get("grade") || "A").slice(0, 2);
  const area = (searchParams.get("area") || "DHAKA").slice(0, 18);
  const won = Number(day) >= 30;

  return new ImageResponse(
    (
      <div
        style={{
          width: "1200px",
          height: "630px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "42px 54px",
          background: "linear-gradient(135deg, #7F1D1D 0%, #4C0519 52%, #18051C 100%)",
          border: "14px solid #EC4899",
          boxSizing: "border-box",
          color: "#FAFAFA",
          fontFamily: "sans-serif",
        }}
      >
        {/* Top Banner */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              padding: "8px 18px",
              borderRadius: "999px",
              background: "#FACC15",
              color: "#09090B",
              fontSize: "22px",
              fontWeight: 900,
              letterSpacing: "1px",
            }}
          >
            DHAKA 30 : SURVIVAL SIMULATOR
          </div>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              padding: "8px 20px",
              borderRadius: "12px",
              background: "#22D3EE",
              color: "#09090B",
              fontSize: "26px",
              fontWeight: 900,
            }}
          >
            GRADE {grade}
          </div>
        </div>

        {/* Center Hero Title */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            textAlign: "center",
            gap: "14px",
          }}
        >
          <div
            style={{
              fontSize: "24px",
              fontWeight: 800,
              color: "#22D3EE",
              letterSpacing: "2px",
            }}
          >
            ★ DHAKA-30 FILMS PRESENTS · PRIDE OF {area.toUpperCase()} ★
          </div>
          <div
            style={{
              fontSize: "76px",
              fontWeight: 900,
              color: "#FACC15",
              lineHeight: 1.05,
              textShadow: "4px 4px 0px #EC4899",
            }}
          >
            {won ? "KING OF DHAKA!" : `KO'D ON DAY ${day}!`}
          </div>
          <div
            style={{
              display: "flex",
              gap: "24px",
              marginTop: "8px",
              fontSize: "30px",
              fontWeight: 800,
            }}
          >
            <span style={{ color: "#FAFAFA" }}>STARRING: {name.toUpperCase()}</span>
            <span style={{ color: "#34D399" }}>৳{cash} LEFT</span>
            <span style={{ color: "#FACC15" }}>DAY {day}/30</span>
          </div>
        </div>

        {/* Bottom Callout */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            padding: "16px 26px",
            borderRadius: "16px",
            background: "rgba(9, 9, 11, 0.78)",
            border: "3px solid #FACC15",
          }}
        >
          <div style={{ fontSize: "24px", fontWeight: 800, color: "#FAFAFA" }}>
            CAN YOU BEAT {name.toUpperCase()}&apos;S SCORE IN DHAKA?
          </div>
          <div style={{ fontSize: "24px", fontWeight: 900, color: "#FACC15" }}>
            PLAY FREE NOW →
          </div>
        </div>
      </div>
    ),
    {
      width: 1200,
      height: 630,
    }
  );
}
