import LocalFont from "next/font/local";

// Open Sans
export const primaryFont = LocalFont({
  src: "./open-sans/open-sans-variable-font.ttf",
  variable: "--font-primary",
  fallback: ["Helvetica Neue", "Helvetica", "Arial", "sans-serif"],
  // subsets: To use only "latin" subset we need to preprocess the font file which adds too much overhead, taking into account little benefits.
  // weight: No need to specify weight since we are using variable font.
  display: "swap",
  preload: true
});

// Poppins
export const secondaryFont = LocalFont({
  src: [
    {
      path: "./poppins/Poppins-Light.ttf",
      weight: "300",
      style: "normal"
    },
    {
      path: "./poppins/Poppins-Regular.ttf",
      weight: "400",
      style: "normal"
    },
    {
      path: "./poppins/Poppins-Medium.ttf",
      weight: "500",
      style: "normal"
    },
    {
      path: "./poppins/Poppins-SemiBold.ttf",
      weight: "600",
      style: "normal"
    },
    {
      path: "./poppins/Poppins-Bold.ttf",
      weight: "700",
      style: "normal"
    },
    {
      path: "./poppins/Poppins-ExtraBold.ttf",
      weight: "800",
      style: "normal"
    },
    {
      path: "./poppins/Poppins-Black.ttf",
      weight: "900",
      style: "normal"
    }
  ],
  variable: "--font-secondary",
  // subsets: To use only "latin" subset we need to preprocess the font file which adds too much overhead, taking into account little benefits.
  display: "swap",
  preload: true
});
