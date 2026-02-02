import vision from '@google-cloud/vision';
import { SceneType } from '../types';

export class SceneDetectionService {
  private client: vision.ImageAnnotatorClient;

  constructor() {
    this.client = new vision.ImageAnnotatorClient();
  }

  async detectScene(imageBuffer: Buffer, faceCount: number): Promise<SceneType> {
    try {
      const [result] = await this.client.labelDetection({
        image: { content: imageBuffer },
      });

      const labels = result.labelAnnotations || [];
      const labelMap = new Map(
        labels.map(l => [l.description?.toLowerCase() || '', l.score || 0])
      );

      const sceneType = this.determineSceneType(labelMap, faceCount);
      
      return sceneType;
    } catch (error) {
      console.error('Scene detection error:', error);
      return { type: 'other', confidence: 0 };
    }
  }

  private determineSceneType(labels: Map<string, number>, faceCount: number): SceneType {
    const ceremonyKeywords = ['wedding', 'ceremony', 'altar', 'church', 'bride', 'groom', 'veil'];
    const receptionKeywords = ['reception', 'party', 'dancing', 'celebration', 'toast', 'cake'];
    const portraitKeywords = ['portrait', 'person', 'face', 'smile'];
    const groupKeywords = ['group', 'people', 'crowd', 'gathering'];
    const landscapeKeywords = ['landscape', 'outdoor', 'nature', 'sky', 'scenery'];
    const detailKeywords = ['ring', 'flower', 'decoration', 'detail', 'closeup'];

    let maxScore = 0;
    let detectedType: SceneType['type'] = 'other';

    const checkKeywords = (keywords: string[], type: SceneType['type']) => {
      let score = 0;
      for (const keyword of keywords) {
        for (const [label, confidence] of labels.entries()) {
          if (label.includes(keyword)) {
            score += confidence;
          }
        }
      }
      if (score > maxScore) {
        maxScore = score;
        detectedType = type;
      }
    };

    checkKeywords(ceremonyKeywords, 'ceremony');
    checkKeywords(receptionKeywords, 'reception');
    checkKeywords(landscapeKeywords, 'landscape');
    checkKeywords(detailKeywords, 'details');

    if (faceCount === 1 || faceCount === 2) {
      checkKeywords(portraitKeywords, 'portrait');
    } else if (faceCount >= 3) {
      checkKeywords(groupKeywords, 'group');
      maxScore += faceCount * 0.1;
      detectedType = 'group';
    }

    return {
      type: detectedType,
      confidence: Math.min(1, maxScore),
    };
  }
}
