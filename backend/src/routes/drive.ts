import { Router } from 'express';
import { fetchDriveImages, parseDriveFolderId } from '../services/googleDrive';

const router = Router();

router.post('/validate', async (req, res) => {
  const { driveFolderUrl } = req.body as { driveFolderUrl: string };
  if (!driveFolderUrl) {
    return res.status(400).json({ message: 'driveFolderUrl required' });
  }
  try {
    const folderId = parseDriveFolderId(driveFolderUrl);
    if (!folderId) {
      return res.status(400).json({ message: 'Invalid Google Drive folder URL' });
    }
    const files = await fetchDriveImages(driveFolderUrl);
    return res.json({ folderId, files });
  } catch (error) {
    return res.status(400).json({ message: (error as Error).message });
  }
});

export default router;
