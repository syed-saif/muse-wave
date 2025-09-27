// Google Gemini API integration for prompt to genre conversion
const GEMINI_API_KEY = process.env.REACT_APP_GEMINI_API_KEY;

export const convertPromptToGenre = async (prompt) => {
  try {
    const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${GEMINI_API_KEY}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        contents: [{
          parts: [{
            text: `You are a music genre expert. Convert the following user description/mood/activity into ONE specific music genre.

Rules:
- Return only ONE genre name that best matches the mood/description
- Use common music genres like: pop, rock, jazz, blues, hip-hop, electronic, classical, country, reggae, metal, folk, r&b, funk, soul, disco, indie, alternative, punk, dance, house, techno, ambient, etc.
- For activities, match appropriate energy levels
- For emotions, match appropriate mood genres
- Be specific but use widely recognized genre names
- Return ONLY the genre name, nothing else

User prompt: "${prompt}"`
          }]
        }],
        generationConfig: {
          temperature: 0.3,
          topK: 1,
          topP: 1,
          maxOutputTokens: 10,
        },
        safetySettings: [
          {
            category: "HARM_CATEGORY_HARASSMENT",
            threshold: "BLOCK_MEDIUM_AND_ABOVE"
          },
          {
            category: "HARM_CATEGORY_HATE_SPEECH",
            threshold: "BLOCK_MEDIUM_AND_ABOVE"
          },
          {
            category: "HARM_CATEGORY_SEXUALLY_EXPLICIT",
            threshold: "BLOCK_MEDIUM_AND_ABOVE"
          },
          {
            category: "HARM_CATEGORY_DANGEROUS_CONTENT",
            threshold: "BLOCK_MEDIUM_AND_ABOVE"
          }
        ]
      })
    });

    if (!response.ok) {
      throw new Error(`Gemini API error: ${response.status}`);
    }

    const data = await response.json();
    const genre = data.candidates?.[0]?.content?.parts?.[0]?.text?.trim().toLowerCase();

    console.log('🤖 Gemini converted prompt:', prompt, '→ genre:', genre);

    return genre || 'pop';
  } catch (error) {
    console.error('Error converting prompt to genre:', error);
    // Fallback to a default genre
    return 'pop';
  }
};