const TOLGEE_API_KEY = 'tgpak_gizdomrzl43gmojxmjwhcnltgy4xenlhojywo4lsnvtdcnzznjqq';

class TranslationService {
  async translateText(text: string, targetLanguage: string): Promise<string> {
    if (targetLanguage === 'en') return text;

    try {
      // Use Google Translate API for better results
      const url = `https://translate.googleapis.com/translate_a/single?client=gtx&sl=en&tl=${targetLanguage}&dt=t&q=${encodeURIComponent(text)}`;
      const response = await fetch(url);
      const data = await response.json();
      
      if (data && data[0] && data[0][0] && data[0][0][0]) {
        return data[0][0][0];
      }
      
      return text;
    } catch (error) {
      console.error('Translation error:', error);
      // Fallback to MyMemory API
      try {
        const fallbackUrl = `https://api.mymemory.translated.net/get?q=${encodeURIComponent(text)}&langpair=en|${targetLanguage}`;
        const fallbackResponse = await fetch(fallbackUrl);
        const fallbackData = await fallbackResponse.json();
        
        if (fallbackData.responseStatus === 200) {
          return fallbackData.responseData.translatedText;
        }
      } catch (fallbackError) {
        console.error('Fallback translation error:', fallbackError);
      }
      
      return text;
    }
  }
}

export const translationService = new TranslationService();