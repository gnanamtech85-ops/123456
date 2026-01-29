import vision from '@google-cloud/vision';
import { FaceDetectionResult } from '../types';

export class FaceDetectionService {
  private client: vision.ImageAnnotatorClient;

  constructor() {
    this.client = new vision.ImageAnnotatorClient();
  }

  async detectFaces(imageBuffer: Buffer): Promise<FaceDetectionResult[]> {
    try {
      const [result] = await this.client.faceDetection({
        image: { content: imageBuffer },
      });

      const faces = result.faceAnnotations || [];
      
      return faces.map(face => {
        const boundingPoly = face.boundingPoly?.vertices || [];
        const x = boundingPoly[0]?.x || 0;
        const y = boundingPoly[0]?.y || 0;
        const width = (boundingPoly[1]?.x || 0) - x;
        const height = (boundingPoly[2]?.y || 0) - y;

        return {
          facePosition: { x, y, width, height },
          confidence: face.detectionConfidence || 0,
          isSmiling: face.joyLikelihood === 'VERY_LIKELY' || face.joyLikelihood === 'LIKELY',
          isBlinking: face.blurredLikelihood === 'VERY_LIKELY',
          emotions: {
            joy: this.likelihoodToScore(face.joyLikelihood),
            sorrow: this.likelihoodToScore(face.sorrowLikelihood),
            anger: this.likelihoodToScore(face.angerLikelihood),
            surprise: this.likelihoodToScore(face.surpriseLikelihood),
          },
          landmarks: face.landmarks,
        };
      });
    } catch (error) {
      console.error('Face detection error:', error);
      return [];
    }
  }

  detectRedEye(faces: FaceDetectionResult[]): boolean {
    return faces.some(face => {
      return face.emotions && face.emotions.anger > 0.7;
    });
  }

  private likelihoodToScore(likelihood?: string): number {
    const scores: Record<string, number> = {
      'VERY_UNLIKELY': 0.1,
      'UNLIKELY': 0.3,
      'POSSIBLE': 0.5,
      'LIKELY': 0.7,
      'VERY_LIKELY': 0.9,
    };
    return scores[likelihood || 'UNKNOWN'] || 0.5;
  }
}
