
import { GoogleGenAI, Type } from "@google/genai";
import { InfographicItem } from '../types';

if (!process.env.API_KEY) {
  throw new Error("API_KEY environment variable is not set");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
const model = 'gemini-2.5-flash';

const generateContent = async (prompt: string): Promise<string> => {
  try {
    const response = await ai.models.generateContent({
      model: model,
      contents: prompt,
    });
    return response.text;
  } catch (error) {
    console.error("Error generating content:", error);
    throw new Error("Không thể tạo nội dung. Vui lòng thử lại.");
  }
};

export const generateSummary = (text: string): Promise<string> => {
  const prompt = `Tóm tắt nội dung sau từ một trang web sản phẩm một cách chi tiết và dễ hiểu, giữ lại các thông số kỹ thuật quan trọng. Giữ nguyên ngôn ngữ gốc của văn bản:\n\n---\n${text}\n---`;
  return generateContent(prompt);
};

export const generateOutline = (text: string): Promise<string> => {
  const prompt = `Tạo một dàn ý có cấu trúc (outline) cho nội dung sau đây. Sử dụng các tiêu đề và gạch đầu dòng để làm rõ các phần chính. Giữ nguyên ngôn ngữ gốc của văn bản:\n\n---\n${text}\n---`;
  return generateContent(prompt);
};

export const generateKeyPoints = (text: string): Promise<string> => {
  const prompt = `Trích xuất những điểm chính (key points) quan trọng nhất từ nội dung sau. Trình bày dưới dạng danh sách gạch đầu dòng ngắn gọn. Giữ nguyên ngôn ngữ gốc của văn bản:\n\n---\n${text}\n---`;
  return generateContent(prompt);
};

export const generateInfographicData = async (text: string): Promise<InfographicItem[]> => {
  const prompt = `Phân tích mô tả sản phẩm sau đây. Trích xuất các tính năng chính và trình bày chúng dưới dạng một mảng JSON. Mỗi đối tượng trong mảng phải có một 'icon' (một từ khóa mô tả duy nhất bằng tiếng Anh như 'camera', 'battery', 'screen', 'processor', 'design', 'storage', 'ram', 'connectivity', 'audio', 'special_feature'), một 'title' (tên tính năng) và một 'description' (giải thích ngắn gọn). Giữ nguyên ngôn ngữ gốc cho title và description.\n\n---\n${text}\n---`;
  
  const infographicSchema = {
    type: Type.ARRAY,
    items: {
      type: Type.OBJECT,
      properties: {
        icon: {
          type: Type.STRING,
          description: "A single English keyword for an icon, e.g., 'camera', 'battery', 'screen'."
        },
        title: {
          type: Type.STRING,
          description: "The title of the feature."
        },
        description: {
          type: Type.STRING,
          description: "A brief description of the feature."
        },
      },
      required: ['icon', 'title', 'description'],
    },
  };

  try {
    const response = await ai.models.generateContent({
      model: model,
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: infographicSchema,
      },
    });
    
    const jsonString = response.text.trim();
    return JSON.parse(jsonString) as InfographicItem[];
  } catch (error) {
    console.error("Error generating infographic data:", error);
    throw new Error("Không thể tạo dữ liệu đồ họa thông tin. Văn bản có thể không đủ chi tiết.");
  }
};
