import { config } from "../../config";

export async function generateCaption(data) {
  try {
    const response = await fetch(`${config.baseUrl}/generate-caption`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    if (!response.ok) throw new Error(`HTTP Error ${response.status}`);
    return await response.json();
  } catch (error) {
    console.error("generateCaption error:", error.message);
    throw error;
  }
}

export async function estimateRoi(caption) {
  try {
    const response = await fetch(`${config.baseUrl}/estimate-roi`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ caption }),
    });
    if (!response.ok) throw new Error(`HTTP Error ${response.status}`);
    return await response.json();
  } catch (error) {
    console.error("estimateRoi error:", error.message);
    throw error;
  }
}

export async function nextPost(dateString) {
  try {
    const response = await fetch(`${config.baseUrl}/next-post?date=${dateString}`);
    if (!response.ok) throw new Error(`HTTP Error ${response.status}`);
    return await response.json();
  } catch (error) {
    console.error("nextPost error:", error.message);
    throw error;
  }
}