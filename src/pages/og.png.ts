import type { APIRoute } from "astro";
import satori from "satori";
import sharp from "sharp";
import { fontData, experimental_getFontFileURL } from "astro:assets";
import { getFontPathByWeight } from "@/utils/getFontPathByWeight";
import config from "@/config";

export const GET: APIRoute = async context => {
  const fonts = fontData["--font-be-vietnam-pro"];
  const regularFontPath = getFontPathByWeight(fonts, 400);
  const boldFontPath = getFontPathByWeight(fonts, 700);

  if (regularFontPath === undefined || boldFontPath === undefined) {
    throw new Error("Cannot find the font path.");
  }

  const [regularData, boldData] = await Promise.all([
    fetch(experimental_getFontFileURL(regularFontPath, context.url)).then(res =>
      res.arrayBuffer()
    ),
    fetch(experimental_getFontFileURL(boldFontPath, context.url)).then(res =>
      res.arrayBuffer()
    ),
  ]);

  const iBeamPath = "M28 40H100V72H80V184H100V216H28V184H48V72H28Z";
  const dBowlPath =
    "M124 40H140A88 88 0 0 1 140 216H124Z M124 72H140A56 56 0 0 1 140 184H124Z";

  const svg = await satori(
    {
      key: null,
      type: "div",
      props: {
        style: {
          width: "1200px",
          height: "630px",
          display: "flex",
          flexDirection: "column",
          backgroundColor: "#0E1116",
          backgroundImage:
            "radial-gradient(circle at 88% 12%, rgba(255, 90, 31, 0.22) 0%, rgba(255, 90, 31, 0.08) 35%, transparent 65%), radial-gradient(circle at 10% 90%, rgba(255, 90, 31, 0.14) 0%, transparent 50%)",
          padding: "36px",
          fontFamily: "Be Vietnam Pro",
          color: "#ffffff",
          boxSizing: "border-box",
        },
        children: [
          {
            type: "div",
            props: {
              style: {
                width: "100%",
                height: "100%",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                backgroundColor: "rgba(20, 24, 31, 0.85)",
                border: "1px solid rgba(255, 255, 255, 0.1)",
                borderRadius: "24px",
                padding: "46px 54px",
                boxSizing: "border-box",
                position: "relative",
              },
              children: [
                // Top border highlight
                {
                  type: "div",
                  props: {
                    style: {
                      position: "absolute",
                      top: "0px",
                      left: "20%",
                      right: "20%",
                      height: "2px",
                      backgroundImage:
                        "linear-gradient(90deg, transparent 0%, #FF5A1F 50%, transparent 100%)",
                    },
                  },
                },
                // Header
                {
                  type: "div",
                  props: {
                    style: {
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      width: "100%",
                    },
                    children: [
                      {
                        type: "div",
                        props: {
                          style: {
                            display: "flex",
                            alignItems: "center",
                            gap: "18px",
                          },
                          children: [
                            {
                              type: "div",
                              props: {
                                style: {
                                  width: "52px",
                                  height: "52px",
                                  display: "flex",
                                  alignItems: "center",
                                  justifyContent: "center",
                                  borderRadius: "14px",
                                  backgroundColor: "#0E1116",
                                  border: "1px solid rgba(255, 90, 31, 0.35)",
                                },
                                children: [
                                  {
                                    type: "svg",
                                    props: {
                                      viewBox: "0 0 256 256",
                                      width: "40",
                                      height: "40",
                                      children: [
                                        {
                                          type: "path",
                                          props: {
                                            d: iBeamPath,
                                            fill: "#FF5A1F",
                                          },
                                        },
                                        {
                                          type: "path",
                                          props: {
                                            d: dBowlPath,
                                            fill: "#FFFFFF",
                                            fillRule: "evenodd",
                                          },
                                        },
                                      ],
                                    },
                                  },
                                ],
                              },
                            },
                            {
                              type: "span",
                              props: {
                                style: {
                                  fontSize: "28px",
                                  fontWeight: 700,
                                  color: "#ffffff",
                                },
                                children: config.site.title,
                              },
                            },
                            {
                              type: "div",
                              props: {
                                style: {
                                  display: "flex",
                                  alignItems: "center",
                                  backgroundColor: "rgba(255, 90, 31, 0.10)",
                                  border: "1px solid rgba(255, 90, 31, 0.30)",
                                  borderRadius: "20px",
                                  padding: "4px 14px",
                                  fontSize: "15px",
                                  color: "#FF5A1F",
                                },
                                children: new URL(config.site.url).hostname,
                              },
                            },
                          ],
                        },
                      },
                      {
                        type: "div",
                        props: {
                          style: {
                            display: "flex",
                            alignItems: "center",
                            gap: "8px",
                            backgroundColor: "rgba(255, 255, 255, 0.04)",
                            border: "1px solid rgba(255, 255, 255, 0.08)",
                            borderRadius: "20px",
                            padding: "6px 16px",
                          },
                          children: [
                            {
                              type: "div",
                              props: {
                                style: {
                                  width: "8px",
                                  height: "8px",
                                  borderRadius: "50%",
                                  backgroundColor: "#FF5A1F",
                                },
                              },
                            },
                            {
                              type: "span",
                              props: {
                                style: {
                                  fontSize: "14px",
                                  fontWeight: 500,
                                  color: "#a1a1aa",
                                },
                                children: "Personal Tech Blog",
                              },
                            },
                          ],
                        },
                      },
                    ],
                  },
                },
                // Content
                {
                  type: "div",
                  props: {
                    style: {
                      display: "flex",
                      flexDirection: "column",
                      marginTop: "16px",
                      marginBottom: "16px",
                    },
                    children: [
                      {
                        type: "div",
                        props: {
                          style: {
                            display: "flex",
                            alignItems: "center",
                            gap: "8px",
                            marginBottom: "14px",
                          },
                          children: [
                            {
                              type: "span",
                              props: {
                                style: {
                                  fontSize: "18px",
                                  fontWeight: 600,
                                  letterSpacing: "0.08em",
                                  textTransform: "uppercase",
                                  color: "#FF5A1F",
                                },
                                children: config.site.author,
                              },
                            },
                            {
                              type: "span",
                              props: {
                                style: { color: "#52525b", fontSize: "16px" },
                                children: "•",
                              },
                            },
                            {
                              type: "span",
                              props: {
                                style: {
                                  fontSize: "16px",
                                  fontWeight: 500,
                                  color: "#71717a",
                                },
                                children: "Software Engineer",
                              },
                            },
                          ],
                        },
                      },
                      {
                        type: "div",
                        props: {
                          style: {
                            fontSize: "56px",
                            fontWeight: 800,
                            lineHeight: "1.16",
                            letterSpacing: "-0.03em",
                            color: "#ffffff",
                            marginBottom: "18px",
                            display: "flex",
                            flexDirection: "column",
                          },
                          children: [
                            "Chia sẻ về Kỹ thuật, Lập trình",
                            "& Trải nghiệm Công nghệ",
                          ],
                        },
                      },
                      {
                        type: "div",
                        props: {
                          style: {
                            fontSize: "22px",
                            lineHeight: "1.5",
                            color: "#a1a1aa",
                            maxWidth: "920px",
                            fontWeight: 400,
                          },
                          children: config.site.description,
                        },
                      },
                    ],
                  },
                },
                // Footer
                {
                  type: "div",
                  props: {
                    style: {
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      width: "100%",
                      borderTop: "1px solid rgba(255, 255, 255, 0.08)",
                      paddingTop: "22px",
                    },
                    children: [
                      {
                        type: "div",
                        props: {
                          style: {
                            display: "flex",
                            alignItems: "center",
                            gap: "10px",
                          },
                          children: [
                            "Architecture",
                            "TypeScript",
                            "Full-Stack",
                            "Astro",
                            "Engineering",
                          ].map(tag => ({
                            type: "div",
                            props: {
                              style: {
                                display: "flex",
                                alignItems: "center",
                                backgroundColor: "rgba(255, 255, 255, 0.04)",
                                border: "1px solid rgba(255, 255, 255, 0.08)",
                                borderRadius: "6px",
                                padding: "6px 14px",
                                fontSize: "14px",
                                color: "#d4d4d8",
                              },
                              children: tag,
                            },
                          })),
                        },
                      },
                      {
                        type: "div",
                        props: {
                          style: {
                            display: "flex",
                            alignItems: "center",
                            gap: "6px",
                            fontSize: "16px",
                            fontWeight: 600,
                            color: "#FF5A1F",
                          },
                          children: [
                            {
                              type: "span",
                              props: {
                                children: new URL(config.site.url).hostname,
                              },
                            },
                            {
                              type: "span",
                              props: {
                                style: { fontSize: "18px" },
                                children: "↗",
                              },
                            },
                          ],
                        },
                      },
                    ],
                  },
                },
              ],
            },
          },
        ],
      },
    },
    {
      width: 1200,
      height: 630,
      embedFont: true,
      fonts: [
        {
          name: "Be Vietnam Pro",
          data: regularData,
          weight: 400,
          style: "normal",
        },
        {
          name: "Be Vietnam Pro",
          data: boldData,
          weight: 700,
          style: "normal",
        },
      ],
    }
  );

  const pngBuffer = await sharp(Buffer.from(svg)).png().toBuffer();

  return new Response(new Uint8Array(pngBuffer), {
    headers: { "Content-Type": "image/png" },
  });
};
