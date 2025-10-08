import { Dela_Gothic_One, Inter } from "next/font/google";

export const displayFont = Dela_Gothic_One({
  subsets: ["latin"],
  weight: "400",
});

export const bodyFont = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});
