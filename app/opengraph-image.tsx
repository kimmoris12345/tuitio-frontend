import { ImageResponse } from "next/og";
import { BRAND, SHARE_IMAGE_SIZE } from "@/lib/brand";

export const alt = "Tuitio — milestone-gated tuition escrow on Stellar";
export const size = SHARE_IMAGE_SIZE;
export const contentType = "image/png";

// One dark card for every client: share previews cannot follow the viewer's
// colour scheme, and the solid background reads well on light and dark feeds.
export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          background: BRAND.ink,
          color: BRAND.text,
        }}
      >
        <div style={{ display: "flex", alignItems: "center" }}>
          <div
            style={{
              width: 112,
              height: 160,
              display: "flex",
              alignItems: "flex-end",
              justifyContent: "center",
              borderRadius: 18,
              background: BRAND.green,
              marginRight: 56,
            }}
          >
            <div style={{ width: 52, height: 92, borderRadius: 8, background: BRAND.ink }} />
          </div>
          <div style={{ fontSize: 150 }}>Tuitio</div>
        </div>
        <div style={{ marginTop: 56, fontSize: 40, color: BRAND.muted }}>
          milestone-gated tuition escrow on Stellar
        </div>
      </div>
    ),
    size,
  );
}
