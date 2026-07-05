import { NextRequest, NextResponse } from "next/server";
import { GoogleGenAI, Type } from "@google/genai";

let aiClient: GoogleGenAI | null = null;

function getAiClient(): GoogleGenAI {
  if (!aiClient) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      throw new Error("GEMINI_API_KEY environment variable is required but was not found.");
    }
    aiClient = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
  }
  return aiClient;
}

export async function POST(req: NextRequest) {
  try {
    const { cafeName, cafeType, preferredVibe, additionalSpecs } = await req.json();

    if (!cafeName) {
      return NextResponse.json(
        { error: "Cafe name is required" },
        { status: 400 }
      );
    }

    const ai = getAiClient();

    const prompt = `
You are the Chief Creative Officer at "Cafe Click", an elite, dogstudio-style creative marketing agency specializing in ultra-premium, sensory, and highly interactive branding for cafes and coffee brands.

We are designing a bespoke, boundary-pushing marketing and branding campaign for a client.
Client Details:
- Cafe Name: "${cafeName}"
- Cafe Type: "${cafeType || "Specialty Espresso Bar"}"
- Preferred Vibe: "${preferredVibe || "High-End Minimalist & Avant-Garde"}"
- Additional Client Vision: "${additionalSpecs || "Make it legendary and viral"}"

Generate an incredibly creative, detailed, and professional campaign proposal. Be poetic, artistic, and highly specific. Avoid generic corporate buzzwords. Think like an award-winning creative director at a world-class design agency.

Your response must strictly match the following JSON schema:
{
  "campaignTitle": "A striking, artsy, cinematic title for the branding campaign",
  "tagline": "A poetic, short, high-impact tagline (e.g. 'Sip the shadow, hold the light')",
  "conceptDescription": "A rich, evocative 2-3 paragraph explanation of the creative concept, visual storytelling, and consumer emotional resonance.",
  "visualDirection": {
    "colorPalette": ["3 to 5 hex codes with emotional labels, e.g., '#1a0d00 (Midnight Roast)'"],
    "aestheticStyle": "Description of the photography style, typography pairing, and spatial atmosphere",
    "packagingConcept": "Detailed description of custom cups, sleeves, take-out bags, and sensory tactile details"
  },
  "tacticalActivations": [
    {
      "name": "Activation name",
      "type": "Guerrilla / Spatial / Interactive Installation",
      "description": "A highly creative, slightly provocative, viral physical marketing action in the city that would get talked about on social media"
    },
    {
      "name": "Activation name",
      "type": "Digital / Web / AR Filter",
      "description": "A cutting-edge digital activation, such as an interactive audio-visual canvas or immersive Instagram filter"
    }
  ],
  "sensorySignature": {
    "scentProfile": "The custom ambient scent of the cafe to trigger olfactory memory",
    "soundscape": "A description of the custom background soundscape, artists, or spatial sound design",
    "signatureServe": "A highly unique, signature coffee beverage conceptualized specifically for this campaign, including its visual presentation"
  }
}

Respond ONLY with the JSON matching this schema. Do not include markdown code blocks or any other text before or after the JSON.
`;

    // Call Gemini 3.5 Flash for rapid and highly creative generation
    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        // Force the structured JSON output
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            campaignTitle: { type: Type.STRING },
            tagline: { type: Type.STRING },
            conceptDescription: { type: Type.STRING },
            visualDirection: {
              type: Type.OBJECT,
              properties: {
                colorPalette: {
                  type: Type.ARRAY,
                  items: { type: Type.STRING }
                },
                aestheticStyle: { type: Type.STRING },
                packagingConcept: { type: Type.STRING }
              },
              required: ["colorPalette", "aestheticStyle", "packagingConcept"]
            },
            tacticalActivations: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  name: { type: Type.STRING },
                  type: { type: Type.STRING },
                  description: { type: Type.STRING }
                },
                required: ["name", "type", "description"]
              }
            },
            sensorySignature: {
              type: Type.OBJECT,
              properties: {
                scentProfile: { type: Type.STRING },
                soundscape: { type: Type.STRING },
                signatureServe: { type: Type.STRING }
              },
              required: ["scentProfile", "soundscape", "signatureServe"]
            }
          },
          required: [
            "campaignTitle",
            "tagline",
            "conceptDescription",
            "visualDirection",
            "tacticalActivations",
            "sensorySignature"
          ]
        }
      }
    });

    const responseText = response.text;
    if (!responseText) {
      throw new Error("Empty response from Gemini API");
    }

    // Return the JSON directly
    const parsedData = JSON.parse(responseText);
    return NextResponse.json(parsedData);

  } catch (error: any) {
    console.error("Error in campaign route:", error);
    return NextResponse.json(
      {
        error: error.message || "Failed to generate campaign",
        details: "Ensure your GEMINI_API_KEY is properly set in the Secrets manager."
      },
      { status: 500 }
    );
  }
}
