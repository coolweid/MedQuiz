import { GoogleGenAI } from "@google/genai";
import { Question, Option } from "../types";

// Initialize Gemini Client
// Not: process.env.API_KEY environment değişkeninden otomatik olarak alınır.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export async function explainQuestionWithAI(
  question: Question, 
  userOptionId: string,
  options: Option[]
): Promise<string> {
  try {
    const userOption = options.find(o => o.id === userOptionId);
    const correctOption = options.find(o => o.id === question.correctOptionId);

    if (!userOption || !correctOption) {
      return "Seçenekler bulunamadı.";
    }

    const isCorrect = userOptionId === question.correctOptionId;

    const prompt = `
      Sen uzman bir tıp fakültesi profesörüsün. Aşağıdaki tıbbi soruyu bir tıp öğrencisine açıklar gibi analiz et.
      
      Soru: "${question.text}"
      
      Şıklar:
      ${options.map(o => `- ${o.text} ${o.id === question.correctOptionId ? '(DOĞRU CEVAP)' : ''}`).join('\n')}
      
      Öğrencinin İşaretlediği Şık: "${userOption.text}" (${isCorrect ? 'Doğru' : 'Yanlış'})

      Görev:
      1. Doğru cevabın neden doğru olduğunu kısaca açıkla.
      2. Eğer öğrenci yanlış yaptıysa, işaretlediği şıkkın neden yanlış olduğunu veya çeldirici olduğunu açıkla.
      3. Diğer şıkların neden yanlış olduğuna dair 1-2 cümlelik özet geç.
      4. Cevabın kısa, net ve eğitici olsun. Markdown formatı kullanma, düz metin olarak ver.
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
      config: {
        systemInstruction: "Sen yardımsever, bilgili ve cesaretlendirici bir tıp eğitmenisin.",
      }
    });

    return response.text || "Açıklama oluşturulamadı.";

  } catch (error) {
    console.error("AI Explanation Error:", error);
    return "Şu anda yapay zeka bağlantısında bir sorun var. Lütfen daha sonra tekrar deneyin.";
  }
}