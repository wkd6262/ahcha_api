import { Router, Request, Response } from 'express';
import { verifyToken, verifyTokenJustCheck } from '../authorization';
import { LinkService } from '../services/link-service';
import { Link } from '../model/link';
import { ogImage } from '../utils/ogImage';
import { UserService } from '../services/user-service';

const router = Router();

// 링크 추가
router.use('/add', verifyToken);
router.post('/add', async (request: Request, response: Response) => {
  // #swagger.tags = ['link']
  const linkService = new LinkService();

  try {
    let userId: number = response.locals['id'];
    const title: string = request.body.title;
    const description: string = request.body.description;
    const link_address: string = request.body.link_address;
    const tag: string[] = request.body.tag;
    const use_protection: boolean = request.body.use_protection;
    const password: string = request.body.password;
    const folder_id: number = request.body.folder_id;

    const link_image_url = await ogImage(link_address);

    const link: Link = {
      user_id: userId,
      folder_id: folder_id,
      title: title,
      link_image_url: link_image_url || '',
      description: description,
      link_address: link_address,
      tag: tag,
      use_protection: use_protection,
      password: password,
      created_date: new Date(),
    };
    const newData = await linkService.register(link);
    response.status(200).send(newData);
  } catch (err) {
    response.status(400).json({
      type: 'error',
      token: '',
    });
  }
});

// 링크 수정
router.use('/edit', verifyToken);
router.put('/edit', async (request: Request, response: Response) => {
  // #swagger.tags = ['link']
  const linkService = new LinkService();

  try {
    let userId: number = response.locals['id'];
    const id: number = request.body.id;
    const title: string = request.body.title;
    const description: string = request.body.description;
    const link_address: string = request.body.link_address;
    const tag: string[] = request.body.tag;
    const use_protection: boolean = request.body.use_protection;
    const password: string = request.body.password;
    const folder_id: number = request.body.folder_id;

    const data: Link | null = await linkService.findById(id);
    if (!data) {
      response.status(400).send('not exists data');
      return;
    }
    const link_image_url = await ogImage(link_address);

    data.id = id;
    data.title = title;
    data.link_image_url = link_image_url || '';
    data.description = description;
    data.link_address = link_address;
    data.tag = tag;
    data.use_protection = use_protection;
    data.password = password;
    data.folder_id = folder_id;
    const newData = await linkService.update(id, userId, data);
    response.status(200).send(newData);
  } catch (err) {
    console.log(err);
    response.status(400).json({
      type: 'error',
      token: '',
    });
  }
});

// 링크 삭제
router.use('/delete', verifyToken);
router.delete('/delete', async (request: Request, response: Response) => {
  // #swagger.tags = ['community']
  const linkService = new LinkService();

  try {
    const userId: number = response.locals['id'];
    const id: number = request.body.id;

    await linkService.delete(id, userId);
    response.status(200).send('success');
  } catch (err) {
    response.status(400).json({
      type: 'error',
      token: '',
    });
  }
});

// 링크 목록 요청
router.use('/list', verifyToken);
router.get('/list', async (request: Request, response: Response) => {
  // #swagger.tags = ['link']
  const linkService = new LinkService();

  try {
    let userId: number = response.locals['id'];
    const folderId: number = parseInt(request.query.folderId as string);
    const page: number = parseInt(request.query.page as string);
    const count: number = parseInt(request.query.count as string);
    const sortType: string = request.query.sortType as string;
    // 글 목록
    const link = await linkService.findMyList(
      userId,
      folderId,
      page,
      count,
      sortType
    );
    response.status(200).send(link);
  } catch (err) {
    console.log(err);
    response.status(400).json({
      type: 'error',
      token: '',
    });
  }
});

// 링크 목록 요청 (검색)
// router.use('/search', verifyToken);
// router.get('/search', async (request: Request, response: Response) => {
//   // #swagger.tags = ['link']
//   const userService = new UserService();
//   const linkService = new LinkService();

//   try {
//     let userId: number = response.locals['id'];
//     const text: string = request.query.text as string;

//     const serachList = await linkService.

//   } catch (err) {
//     response.status(400).json({
//       type: 'error',
//       token: '',
//     });
//   }
// });

export default router;
