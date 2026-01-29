import { FaceDetectionService } from './faceDetection';
import { QualityScoringService } from './qualityScoring';
import { SceneDetectionService } from './sceneDetection';
import { AutoTaggerService } from './autoTagger';
import { AIAnalysisResult } from '../types';

export class AIAnalysisService {
  private faceDetection: FaceDetectionService;
  private qualityScoring: QualityScoringService;
  private sceneDetection: SceneDetectionService;
  private autoTagger: AutoTaggerService;

  constructor() {
    this.faceDetection = new FaceDetectionService();
    this.qualityScoring = new QualityScoringService();
    this.sceneDetection = new SceneDetectionService();
    this.autoTagger = new AutoTaggerService();
  }

  async analyzePhoto(imageBuffer: Buffer): Promise<AIAnalysisResult> {
    try {
      const [faces, quality, tags] = await Promise.all([
        this.faceDetection.detectFaces(imageBuffer),
        this.qualityScoring.analyzeQuality(imageBuffer),
        this.autoTagger.generateTags(imageBuffer),
      ]);

      const scene = await this.sceneDetection.detectScene(imageBuffer, faces.length);
      const redEyeDetected = this.faceDetection.detectRedEye(faces);

      return {
        qualityScore: quality.qualityScore,
        sharpnessScore: quality.sharpnessScore,
        exposureScore: quality.exposureScore,
        compositionScore: quality.compositionScore,
        sceneType: scene.type,
        sceneConfidence: scene.confidence,
        faceCount: faces.length,
        tags: tags.map(t => t.tag),
        redEyeDetected,
      };
    } catch (error) {
      console.error('AI analysis error:', error);
      return {
        qualityScore: 50,
        faceCount: 0,
        tags: [],
        redEyeDetected: false,
      };
    }
  }
}
