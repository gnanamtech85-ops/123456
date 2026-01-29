import sharp from 'sharp';
import vision from '@google-cloud/vision';

export class QualityScoringService {
  private client: vision.ImageAnnotatorClient;

  constructor() {
    this.client = new vision.ImageAnnotatorClient();
  }

  async analyzeQuality(imageBuffer: Buffer): Promise<{
    qualityScore: number;
    sharpnessScore: number;
    exposureScore: number;
    compositionScore: number;
  }> {
    const [sharpnessScore, exposureScore, compositionScore] = await Promise.all([
      this.calculateSharpness(imageBuffer),
      this.calculateExposure(imageBuffer),
      this.calculateComposition(imageBuffer),
    ]);

    const qualityScore = Math.round(
      sharpnessScore * 0.4 + 
      exposureScore * 0.3 + 
      compositionScore * 0.3
    );

    return {
      qualityScore,
      sharpnessScore: Math.round(sharpnessScore),
      exposureScore: Math.round(exposureScore),
      compositionScore: Math.round(compositionScore),
    };
  }

  private async calculateSharpness(imageBuffer: Buffer): Promise<number> {
    try {
      const { data, info } = await sharp(imageBuffer)
        .greyscale()
        .raw()
        .toBuffer({ resolveWithObject: true });

      let variance = 0;
      const pixels = data.length;
      let sum = 0;

      for (let i = 0; i < pixels; i++) {
        sum += data[i];
      }
      
      const mean = sum / pixels;

      for (let i = 0; i < pixels; i++) {
        variance += Math.pow(data[i] - mean, 2);
      }

      variance = variance / pixels;
      const sharpness = Math.sqrt(variance);
      
      const normalizedScore = Math.min(100, (sharpness / 50) * 100);
      
      return normalizedScore;
    } catch (error) {
      console.error('Sharpness calculation error:', error);
      return 50;
    }
  }

  private async calculateExposure(imageBuffer: Buffer): Promise<number> {
    try {
      const stats = await sharp(imageBuffer).stats();
      
      const avgBrightness = stats.channels.reduce((sum, channel) => 
        sum + channel.mean, 0
      ) / stats.channels.length;

      const idealBrightness = 128;
      const difference = Math.abs(avgBrightness - idealBrightness);
      const exposureScore = Math.max(0, 100 - (difference / idealBrightness) * 100);

      return exposureScore;
    } catch (error) {
      console.error('Exposure calculation error:', error);
      return 50;
    }
  }

  private async calculateComposition(imageBuffer: Buffer): Promise<number> {
    try {
      const [result] = await this.client.imageProperties({
        image: { content: imageBuffer },
      });

      const colors = result.imagePropertiesAnnotation?.dominantColors?.colors || [];
      
      const colorDiversity = colors.length;
      const diversityScore = Math.min(100, (colorDiversity / 10) * 100);

      return diversityScore;
    } catch (error) {
      console.error('Composition calculation error:', error);
      return 50;
    }
  }
}
