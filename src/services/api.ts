const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

export class ApiService {
  static async sendMessage(userId: string, message: string): Promise<any> {
    const response = await fetch(`${API_BASE_URL}/chat`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ userId, message }),
    });

    if (!response.ok) {
      throw new Error('Failed to send message');
    }

    return response.json();
  }

  static async uploadDocument(userId: string, file: File): Promise<void> {
    const formData = new FormData();
    formData.append('userId', userId);
    formData.append('file', file);

    const response = await fetch(`${API_BASE_URL}/documents/upload`, {
      method: 'POST',
      body: formData,
    });

    if (!response.ok) {
      throw new Error('Failed to upload document');
    }
  }

  static async getDocuments(userId: string): Promise<any[]> {
    const response = await fetch(`${API_BASE_URL}/documents?userId=${userId}`);

    if (!response.ok) {
      throw new Error('Failed to fetch documents');
    }

    return response.json();
  }
}