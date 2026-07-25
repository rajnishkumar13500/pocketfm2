import { Router, Request, Response, NextFunction } from 'express';
import { GraphService } from './graph.service';

const router = Router();
const graphService = new GraphService();

/**
 * GET /api/graph
 * Initial graph load — top 12 stories by rating
 */
router.get('/', async (req: Request, res: Response, next: NextFunction) => {
  try {
    const limit = parseInt(req.query.limit as string) || 70;
    const data = await graphService.getInitialGraph(Math.min(limit, 100));
    res.json({ success: true, data });
  } catch (err) {
    next(err);
  }
});

/**
 * GET /api/graph/expand/:storyId
 * Expand a node — returns neighbors + edges
 */
router.get('/expand/:storyId', async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { storyId } = req.params;
    const data = await graphService.expandNode(storyId);
    res.json({ success: true, data });
  } catch (err) {
    next(err);
  }
});

/**
 * GET /api/graph/story/:storyId
 * Full story detail for side panel
 */
router.get('/story/:storyId', async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { storyId } = req.params;
    const story = await graphService.getStoryDetails(storyId);
    if (!story) {
      res.status(404).json({ success: false, message: 'Story not found' });
      return;
    }
    res.json({ success: true, data: story });
  } catch (err) {
    next(err);
  }
});

/**
 * GET /api/graph/search?q=thriller
 * Search stories by title/genre/mood
 */
router.get('/search', async (req: Request, res: Response, next: NextFunction) => {
  try {
    const query = req.query.q as string;
    const results = await graphService.searchStories(query);
    res.json({ success: true, data: results });
  } catch (err) {
    next(err);
  }
});

/**
 * GET /api/graph/stats
 * Graph statistics
 */
router.get('/stats', async (req: Request, res: Response, next: NextFunction) => {
  try {
    const stats = await graphService.getGraphStats();
    res.json({ success: true, data: stats });
  } catch (err) {
    next(err);
  }
});

export default router;
