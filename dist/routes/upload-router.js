"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const authorization_1 = require("../authorization");
const s3_service_1 = require("../services/s3-service");
const multer_s3_1 = __importDefault(require("multer-s3"));
const multer_1 = __importDefault(require("multer"));
const dayjs_1 = __importDefault(require("dayjs"));
const router = (0, express_1.Router)();
const storageService = new s3_service_1.S3StorageService();
const s3upload_images = (0, multer_1.default)({
    storage: (0, multer_s3_1.default)({
        s3: storageService.GetS3Client(),
        bucket: 'linkrary-storage', //버킷 이름.
        key: function (req, file, cb) {
            //let folder: string = req.path.substring(1).split('/')[1]; //맨 앞의 '/' 제거.(ex: /images/user => images/user)
            const token = req.path.substring(1).split('/');
            let folder = `${token[0]}/${token[1]}`; //맨 앞의 '/' 제거.(ex: /images/user => images/user)
            var destFile = folder + '/[' + (0, dayjs_1.default)().format('YYYY-MM-DD') + ']' + '/' + (0, dayjs_1.default)().format('HH_mm_ss') + '_' + file.originalname;
            cb(null, destFile);
        },
        acl: 'public-read', //객체 읽기 권한.
    }),
    limits: {
        files: 15,
        fileSize: 1024 * 1024 * 20, //20MB.
    }
});
//일반 파일 업로드.
router.use('/data/:folder', authorization_1.verifyToken);
router.post('/data/:folder', s3upload_images.single('file'), async (request, response) => {
    // #swagger.tags = ['upload']
    response.send(request.file.key);
});
//이미지 파일 업로드.
router.use('/image/:folder', authorization_1.verifyToken);
router.post('/image/:folder', s3upload_images.single('file'), async (request, response) => {
    // #swagger.tags = ['upload']
    response.send(request.file.key);
});
//이미지 파일 삭제.
router.use('/image', authorization_1.verifyToken);
router.delete('/image', async (request, response) => {
    // #swagger.tags = ['upload']
    let file = request.query.filename; //맨 앞의 '/' 제거.(ex: /images/user => images/user)
    if (file == '') {
        response.status(200).send('success');
        return;
    }
    const result = await storageService.deleteObject(file);
    if (result) {
        response.status(200).send('success');
    }
    else {
        response.status(400).send('image delete failed');
    }
});
//폴더 삭제.
router.use('/folder', authorization_1.verifyToken);
router.delete('/folder', async (request, response) => {
    // #swagger.tags = ['upload']
    let folder = request.query.folder; //맨 앞의 '/' 제거.(ex: /images/user => images/user)
    const result = await storageService.deleteContainer(folder, null);
    if (result) {
        response.status(200).send('success');
    }
    else {
        response.status(400).send('image folder delete failed');
    }
});
//presigned url 요청.
router.use('/pre/image', authorization_1.verifyToken);
router.post('/pre/image', async (request, response) => {
    // #swagger.tags = ['upload']
    const url = await storageService.getSingedPutUrl(request.body.folder, request.body.fileName, 60 * 5); //5 minutes
    response.send(url);
});
//presigned url 요청.(non-auth)
//router.use('/pre/image_user', verifyToken);
router.post('/pre/image_user', async (request, response) => {
    // #swagger.tags = ['upload']
    const url = await storageService.getSingedPutUrl("user", request.body.fileName, 60 * 1); //1 minutes
    response.send(url);
});
exports.default = router;
//# sourceMappingURL=upload-router.js.map