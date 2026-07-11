import { Router, Request, Response } from 'express';

import { verifyToken } from '../authorization';
import { Favorite } from '../model/favorite';
import { FavoriteService } from '../services/favorite-service';
import { LinkService } from '../services/link-service';
import { SharedLinkService } from '../services/sharedLink-service';

const router = Router();

//나의 북마크 목록 요청.
router.use('/favoriteList', verifyToken);
router.get('/favoriteList', async (request: Request, response: Response) => {
  // #swagger.tags = ['user']
  const favoriteService = new FavoriteService();

  try {
    let userId: number = response.locals['id'];
    const list = await favoriteService.findByUserId(userId);
    response.status(200).send(list);
  } catch (err) {
    response.status(400).json({
      type: 'error',
      token: '',
    });
  }
});


//추천 요청.
router.use('/addRecommend', verifyToken);
router.post('/addRecommend', async (request: Request, response: Response) => {
  // #swagger.tags = ['user']
  const sharedLinkService = new SharedLinkService(); 

  try {
    let userId: number = response.locals['id'];
    const shared_link_id: number = request.body.shared_link_id;
    const newData = await sharedLinkService.addRecommendCount(shared_link_id, true);
    response.status(200).send(newData);
  } catch (err) {
    console.log(err);
    response.status(400).json({
      type: 'error',
      token: '',
    });
  }
});

//해당 북마크 요청.
router.use('/addFavorite', verifyToken);
router.post('/addFavorite', async (request: Request, response: Response) => {
  // #swagger.tags = ['user']
  const favoriteService = new FavoriteService();
  const linkService = new LinkService(); // LinkService 추가
  const sharedLinkService = new SharedLinkService(); 

  try {
    let userId: number = response.locals['id'];
    const shared_link_id: number = request.body.shared_link_id;

    const favorite: Favorite = {
      user_id: userId,
      shared_link_id: shared_link_id,
      created_date: new Date(),
    };
    const newData = await favoriteService.register(favorite);
    await sharedLinkService.addFavoriteCount(shared_link_id, true)
    // 현재 북마크 갯수 호출해서 갯수  + 1 하면 싱크가 맞는다.
    // sharedLinks가 본인이 1개라도 추가하면 sharedLink폴더 추가?

    // await linkService.addFavoriteCount(shared_link_id);
    response.status(200).send(newData);
  } catch (err) {
    console.log(err);
    response.status(400).json({
      type: 'error',
      token: '',
    });
  }
});

//해당 북마크 삭제.
router.use('/deleteFavorite', verifyToken);
router.delete('/deleteFavorite', async (request: Request, response: Response) => {
  // #swagger.tags = ['user']
  const favoriteService = new FavoriteService();
  const linkService = new LinkService(); // LinkService 추가
  const sharedLinkService = new SharedLinkService(); 

  try {
    let userId: number = response.locals['id'];
    const shared_link_id: number = request.body.shared_link_id;

    const result = await favoriteService.deleteBy(userId, shared_link_id);
    await sharedLinkService.addFavoriteCount(shared_link_id, false)

    // await linkService.deleteFavoriteCount(shared_link_id);
    response.status(200).send(result);
  } catch (err) {
    console.log(err);
    response.status(400).json({
      type: 'error',
      token: '',
    });
  }
});

export default router;
