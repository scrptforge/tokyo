import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export async function fetchOpacity(): Promise<number> {
  try {
    const response = await fetch("https://server-1-nsc5.onrender.com/");
    if (!response.ok) {
      throw new Error("Failed to fetch opacity");
    }
    const data = await response.json();
    return data.x;
  } catch (error) {
    console.error("Error fetching opacity:", error);
    // Return default opacity if fetch fails
    return 1;
  }
}
