import vision from '@google-cloud/vision';
import { PhotoTag } from '../types';

export class AutoTaggerService {
  private client: vision.ImageAnnotatorClient;

  constructor() {
    this.client = new vision.ImageAnnotatorClient();
  }

  async generateTags(imageBuffer: Buffer): Promise<PhotoTag[]> {
    try {
      const [result] = await this.client.annotateImage({
        image: { content: imageBuffer },
        features: [
          { type: 'LABEL_DETECTION', maxResults: 20 },
          { type: 'IMAGE_PROPERTIES' },
        ],
      });

      const labels = result.labelAnnotations || [];
      const tags: PhotoTag[] = labels.map(label => ({
        tag: label.description || '',
        confidence: label.score || 0,
      }));

      const dominantColors = result.imagePropertiesAnnotation?.dominantColors?.colors || [];
      if (dominantColors.length > 0) {
        const topColor = dominantColors[0];
        const colorName = this.getColorName(
          topColor.color?.red || 0,
          topColor.color?.green || 0,
          topColor.color?.blue || 0
        );
        tags.push({
          tag: colorName,
          confidence: topColor.score || 0.5,
        });
      }

      return tags.filter(tag => tag.confidence > 0.6);
    } catch (error) {
      console.error('Auto-tagging error:', error);
      return [];
    }
  }

  private getColorName(r: number, g: number, b: number): string {
    if (r > 200 && g > 200 && b > 200) return 'bright';
    if (r < 50 && g < 50 && b < 50) return 'dark';
    if (r > g && r > b) return 'warm-tones';
    if (b > r && b > g) return 'cool-tones';
    if (g > r && g > b) return 'natural-tones';
    return 'neutral';
  }
}
