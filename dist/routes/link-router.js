"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const authorization_1 = require("../authorization");
const link_service_1 = require("../services/link-service");
const ogImage_1 = require("../utils/ogImage");
const router = (0, express_1.Router)();
// 링크 추가
router.use('/add', authorization_1.verifyToken);
router.post('/add', async (request, response) => {
    // #swagger.tags = ['link']
    const linkService = new link_service_1.LinkService();
    try {
        let userId = response.locals['id'];
        const title = request.body.title;
        const description = request.body.description;
        const link_address = request.body.link_address;
        const tag = request.body.tag;
        const use_protection = request.body.use_protection;
        const password = request.body.password;
        const folder_id = request.body.folder_id;
        const link_image_url = await (0, ogImage_1.ogImage)(link_address);
        const link = {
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
    }
    catch (err) {
        response.status(400).json({
            type: 'error',
            token: '',
        });
    }
});
// 링크 수정
router.use('/edit', authorization_1.verifyToken);
router.put('/edit', async (request, response) => {
    // #swagger.tags = ['link']
    const linkService = new link_service_1.LinkService();
    try {
        let userId = response.locals['id'];
        const id = request.body.id;
        const title = request.body.title;
        const description = request.body.description;
        const link_address = request.body.link_address;
        const tag = request.body.tag;
        const use_protection = request.body.use_protection;
        const password = request.body.password;
        const folder_id = request.body.folder_id;
        const data = await linkService.findById(id);
        if (!data) {
            response.status(400).send('not exists data');
            return;
        }
        const link_image_url = await (0, ogImage_1.ogImage)(link_address);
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
    const linkService = new link_service_1.LinkService();
    try {
        const userId = response.locals['id'];
        const id = request.body.id;
        await linkService.delete(id, userId);
    }
    catch (err) {
        response.status(400).json({
            type: 'error',
            token: '',
        });
    }
});
// 링크 목록 요청
router.use('/list', authorization_1.verifyToken);
router.get('/list', async (request, response) => {
    // #swagger.tags = ['link']
    const linkService = new link_service_1.LinkService();
    try {
        let userId = response.locals['id'];
        const folderId = parseInt(request.query.folderId);
        const page = parseInt(request.query.page);
        const count = parseInt(request.query.count);
        const sortType = request.query.sortType;
        // 글 목록
        const link = await linkService.findMyList(userId, folderId, page, count, sortType);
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
//# sourceMappingURL=link-router.js.map