"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const authorization_1 = require("../authorization");
const sharedLink_service_1 = require("../services/sharedLink-service");
const folder_service_1 = require("../services/folder-service");
const link_service_1 = require("../services/link-service");
const router = (0, express_1.Router)();
// 공유 링크 추가
router.use('/add', authorization_1.verifyToken);
router.post('/add', async (request, response) => {
    // #swagger.tags = ['sharedLink']
    const sharedLinkService = new sharedLink_service_1.SharedLinkService();
    const folderService = new folder_service_1.FolderService();
    const linkService = new link_service_1.LinkService();
    try {
        let userId = response.locals['id'];
        const link_id = request.body.link_id;
        const title = request.body.title;
        const description = request.body.description;
        const tag = request.body.tag;
        const is_anonymous = request.body.is_anonymous;
        const folderData = {
            user_id: userId,
            name: 'Shared Links',
            password: '',
            use_protection: false,
            created_date: new Date(),
        };
        const duplicatedFolder = await folderService.duplicatedFolder(userId, 'Shared Links');
        // 폴더 중복검사
        if (duplicatedFolder) {
            await folderService.register(folderData);
        }
        const sharedLink = {
            user_id: userId,
            link_id: link_id,
            title: title,
            description: description,
            tag: tag,
            is_anonymous: is_anonymous,
            like_count: 0,
            favorite_count: 0,
            created_date: new Date(),
        };
        const newData = await sharedLinkService.register(sharedLink);
        response.status(200).send(newData);
    }
    catch (err) {
        response.status(400).json({
            type: 'error',
            token: '',
        });
    }
});
// 공유 링크 수정
router.use('/edit', authorization_1.verifyToken);
router.put('/edit', async (request, response) => {
    // #swagger.tags = ['sharedLink']
    const sharedLinkService = new sharedLink_service_1.SharedLinkService();
    try {
        let userId = response.locals['id'];
        const id = request.body.id;
        const link_id = request.body.link_id;
        const title = request.body.title;
        const description = request.body.description;
        const tag = request.body.tag;
        const is_anonymous = request.body.is_anonymous;
        const data = await sharedLinkService.findById(id);
        if (!data) {
            response.status(400).send('not exists data');
            return;
        }
        data.id = id;
        data.link_id = link_id;
        data.title = title;
        data.description = description;
        data.tag = tag;
        data.is_anonymous = is_anonymous;
        const newData = await sharedLinkService.update(id, userId, data);
        response.status(200).send(newData);
    }
    catch (err) {
        console.log(err);
        response.status(400).json({
            type: 'error',
            token: '',
        });
    }
});
// 링크 삭제
router.use('/delete', authorization_1.verifyToken);
router.delete('/delete', async (request, response) => {
    // #swagger.tags = ['community']
    const sharedLinkService = new sharedLink_service_1.SharedLinkService();
    try {
        const userId = response.locals['id'];
        const id = request.body.id;
        await sharedLinkService.delete(id, userId);
    }
    catch (err) {
        response.status(400).json({
            type: 'error',
            token: '',
        });
    }
});
// 공유 링크 목록 요청
router.use('/list', authorization_1.verifyToken);
router.get('/list', async (request, response) => {
    // #swagger.tags = ['sharedLink']
    const sharedLinkService = new sharedLink_service_1.SharedLinkService();
    try {
        let userId = response.locals['id'];
        const page = parseInt(request.query.page);
        const count = parseInt(request.query.count);
        const sortType = request.query.sortType;
        // 글 목록
        const link = await sharedLinkService.find(page, count, sortType);
        response.status(200).send(link);
    }
    catch (err) {
        console.log(err);
        response.status(400).json({
            type: 'error',
            token: '',
        });
    }
});
// 나의 공유 링크 목록 요청
router.use('/myList', authorization_1.verifyToken);
router.get('/myList', async (request, response) => {
    // #swagger.tags = ['sharedLink']
    const sharedLinkService = new sharedLink_service_1.SharedLinkService();
    try {
        let userId = response.locals['id'];
        const page = parseInt(request.query.page);
        const count = parseInt(request.query.count);
        const sortType = request.query.sortType;
        // 글 목록
        const link = await sharedLinkService.findMyList(userId, page, count, sortType);
        response.status(200).send(link);
    }
    catch (err) {
        console.log(err);
        response.status(400).json({
            type: 'error',
            token: '',
        });
    }
});
exports.default = router;
//# sourceMappingURL=sharedLink-router.js.map