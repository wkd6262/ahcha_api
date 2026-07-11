import { Router, Request, Response } from 'express';
import { verifyToken } from '../authorization';
import { S3StorageService } from '../services/s3-service';
import multerS3 from 'multer-s3';
import multer from 'multer';
import dayjs from 'dayjs';

const router = Router();

const storageService = new S3StorageService();

const s3upload_images = multer({ 
    storage: multerS3({
        s3: storageService.GetS3Client(),
        bucket: 'linkrary-storage', //버킷 이름.
        key: function(req: Request, file, cb){
            //let folder: string = req.path.substring(1).split('/')[1]; //맨 앞의 '/' 제거.(ex: /images/user => images/user)
            const token: string[] = req.path.substring(1).split('/');
            let folder: string = `${token[0]}/${token[1]}`; //맨 앞의 '/' 제거.(ex: /images/user => images/user)
            var destFile = folder + '/[' + dayjs().format('YYYY-MM-DD') + ']' + '/' + dayjs().format('HH_mm_ss') + '_' + file.originalname;
            cb(null, destFile );
        },
        acl: 'public-read', //객체 읽기 권한.
    }), 
    limits: {
        files: 15,
        fileSize: 1024 * 1024 * 20, //20MB.
    }
});

//일반 파일 업로드.
router.use('/data/:folder', verifyToken);
router.post('/data/:folder', s3upload_images.single('file'), async (request: Request, response: Response) => {
    // #swagger.tags = ['upload']
    response.send((request.file as any).key);
});


//이미지 파일 업로드.
router.use('/image/:folder', verifyToken);
router.post('/image/:folder', s3upload_images.single('file'), async (request: Request, response: Response) => {
    // #swagger.tags = ['upload']
    response.send((request.file as any).key);
});

//이미지 파일 삭제.
router.use('/image', verifyToken);
router.delete('/image', async (request: Request, response: Response) => {
    // #swagger.tags = ['upload']
    let file: string = request.query.filename as string; //맨 앞의 '/' 제거.(ex: /images/user => images/user)

    if(file == '') {
        response.status(200).send('success');
        return;
    }
    
    const result = await storageService.deleteObject(file);
    if(result) {
        response.status(200).send('success');
    }else{
        response.status(400).send('image delete failed');
    }
});

//폴더 삭제.
router.use('/folder', verifyToken);
router.delete('/folder', async (request: Request, response: Response) => {
    // #swagger.tags = ['upload']
    let folder: string = request.query.folder as string; //맨 앞의 '/' 제거.(ex: /images/user => images/user)
    
    const result = await storageService.deleteContainer(folder, null);
    if(result) {
        response.status(200).send('success');
    }else{
        response.status(400).send('image folder delete failed');
    }
});

//presigned url 요청.
router.use('/pre/image', verifyToken);
router.post('/pre/image', async (request: Request, response: Response) => {
    // #swagger.tags = ['upload']
    const url: string = await storageService.getSingedPutUrl(request.body.folder, request.body.fileName, 60 * 5); //5 minutes
    response.send(url);
});

//presigned url 요청.(non-auth)
//router.use('/pre/image_user', verifyToken);
router.post('/pre/image_user', async (request: Request, response: Response) => {
    // #swagger.tags = ['upload']
    const url: string = await storageService.getSingedPutUrl("user", request.body.fileName, 60 * 1); //1 minutes
    response.send(url);
});

export default router;