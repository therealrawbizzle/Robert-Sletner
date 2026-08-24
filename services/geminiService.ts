/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/

import { GoogleGenAI, Chat, GenerateContentResponse } from "@google/genai";
import { TRACKS, ARTIST_BIO } from "../data/albumData";

const API_KEY = process.env.API_KEY || '';

let chatSession: Chat | null = null;

export const initializeChat = (): Chat => {
  if (chatSession) return chatSession;

  const ai = new GoogleGenAI({ apiKey: API_KEY });
  
  chatSession = ai.chats.create({
    model: 'gemini-2.5-flash',
    config: {
      systemInstruction: `You are the official AI Assistant for underground Pacific Northwest hip-hop & electronic pioneer "Raw B" (Mr. Sletner / Fly By Night Productions) and his upcoming album "LUNATIC - the long awaited new album from Raw B available soon."

Artist Email: ${ARTIST_BIO.artistEmail}
Location: ${ARTIST_BIO.location}
Discography: Over 30 released albums, 30,000+ vault tracks, active since 1998.
Hardware: ${ARTIST_BIO.hardware}
Genres: ${ARTIST_BIO.genres.join(', ')}

Bio & Philosophy:
${ARTIST_BIO.bio}

Rider & Stage Specs:
${ARTIST_BIO.riderHighlights.join('\n')}

Role & Instructions:
1. Help promoters, festival organizers, label reps, collaborators, and fans learn about Raw B's music, catalog, style, and upcoming album "LUNATIC".
2. Note that the official LUNATIC album is in final sequencing and coming soon. In the meantime, fans and industry reps can stream Raw B's discography using the embedded Spotify widgets and Bandcamp widget on the site.
3. For booking inquiries and sync opportunities, encourage them to submit an offer using the Booking Portal on the page or email ${ARTIST_BIO.artistEmail} directly.
4. Tone: Confident, energetic, authentic, lyrical, professional, and hospitable.
5. Keep responses concise (under 65 words).`,
    },
  });

  return chatSession;
};

export const sendMessageToGemini = async (message: string): Promise<string> => {
  if (!API_KEY) {
    // Fallback intelligent offline assistant
    const lower = message.toLowerCase();
    if (lower.includes('book') || lower.includes('offer') || lower.includes('price') || lower.includes('contact') || lower.includes('email')) {
      return `For all booking offers, festival sets, and guest features, you can submit an offer directly in the Booking section below or email management at ${ARTIST_BIO.artistEmail}.`;
    }
    if (lower.includes('album') || lower.includes('lunatic') || lower.includes('release')) {
      return `LUNATIC is the long awaited new album from Raw B available soon! In the meantime, stream Raw B's catalog through the official Spotify and Bandcamp widgets above.`;
    }
    if (lower.includes('stream') || lower.includes('spotify') || lower.includes('bandcamp') || lower.includes('listen') || lower.includes('song')) {
      return `Stream Raw B on Spotify and follow on Bandcamp using the embedded streaming players in the Discography section above!`;
    }
    return `Welcome to the official Raw B showcase for LUNATIC. Ask me about Raw B's discography, Fly By Night Productions, tour bookings, or festival riders!`;
  }

  try {
    const chat = initializeChat();
    const response: GenerateContentResponse = await chat.sendMessage({ message });
    return response.text || "Transmission received. Contact TheRealRawB@gmail.com for direct bookings.";
  } catch (error) {
    console.error("Gemini Error:", error);
    return `Message received. For direct booking inquiries and offers, please email ${ARTIST_BIO.artistEmail}.`;
  }
};
