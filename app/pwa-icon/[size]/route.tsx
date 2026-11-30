import { ImageResponse } from "next/og";

export async function GET(
  _req: Request,
  { params }: { params: Promise<{ size: string }> }
) {
  const { size } = await params;
  const isMaskable = size === "maskable";
  const px = size === "192" ? 192 : 512;
  const svgSize = isMaskable ? Math.round(px * 0.68) : Math.round(px * 0.84);

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "linear-gradient(135deg, #f97316 0%, #c2410c 100%)",
          borderRadius: isMaskable ? 0 : Math.round(px * 0.22),
        }}
      >
        <svg viewBox="0 0 512 512" width={svgSize} height={svgSize}>
          <path d="M196 184 V148 C196 132, 208 120, 224 120 H288 C304 120, 316 132, 316 148 V184" fill="none" stroke="#ffffff" strokeWidth="26" strokeLinecap="round" />
          <path d="M108 212 C108 192, 124 176, 144 176 H368 C388 176, 404 192, 404 212 V252 H108 Z" fill="#ffffff" />
          <path d="M116 266 H396 V372 C396 392, 380 408, 360 408 H152 C132 408, 116 392, 116 372 Z" fill="#ffedd5" />
          <rect x="232" y="232" width="48" height="58" rx="10" fill="#1f2937" />
          <circle cx="256" cy="264" r="8" fill="#fb923c" />
        </svg>
      </div>
    ),
    { width: px, height: px }
  );
}