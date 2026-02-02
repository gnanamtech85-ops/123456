import { Router } from 'express';
import {
  createSelection,
  deleteSelection,
  getSelections,
  createComment,
  getComments,
  deleteComment,
} from '../controllers/selectionController';

const router = Router();

router.post('/:sessionId/selections', createSelection);
router.delete('/:sessionId/selections/:photoId', deleteSelection);
router.get('/:sessionId/selections', getSelections);

router.post('/:sessionId/comments', createComment);
router.get('/:sessionId/comments/:photoId', getComments);
router.delete('/:sessionId/comments/:commentId', deleteComment);

export default router;
