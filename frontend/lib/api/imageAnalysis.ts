const API_BASE = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3001";

export interface ImageAnalysisResponse {
  success: boolean;
  analysis: string;
  metadata: {
    filename: string;
    size: number;
    analyzedAt: string;
  };
}

export const analyzeImage = async (imageFile: File, language: string = 'en'): Promise<ImageAnalysisResponse> => {
  try {
    const formData = new FormData();
    formData.append("image", imageFile);
    formData.append("language", language);

    const response = await fetch(`${API_BASE}/api/image/analyze`, {
      method: "POST",
      body: formData,
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.message || "Failed to analyze image");
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error("Error analyzing image:", error);
    throw error;
  }
};