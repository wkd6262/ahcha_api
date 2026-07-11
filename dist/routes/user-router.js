"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const authorization_1 = require("../authorization");
const favorite_service_1 = require("../services/favorite-service");
const link_service_1 = require("../services/link-service");
const router = (0, express_1.Router)();
//나의 북마크 목록 요청.
router.use('/favoriteList', authorization_1.verifyToken);
router.get('/favoriteList', async (request, response) => {
    // #swagger.tags = ['user']
    const favoriteService = new favorite_service_1.FavoriteService();
    try {
        let userId = response.locals['id'];
        const list = await favoriteService.findByUserId(userId);
        response.status(200).send(list);
    }
    catch (err) {
        response.status(400).json({
            type: 'error',
            token: '',
        });
    }
});
//해당 북마크 요청.
router.use('/addFavorite', authorization_1.verifyToken);
router.post('/addFavorite', async (request, response) => {
    // #swagger.tags = ['user']
    const favoriteService = new favorite_service_1.FavoriteService();
    const linkService = new link_service_1.LinkService(); // LinkService 추가
    try {
        let userId = response.locals['id'];
        const shared_link_id = request.body.shared_link_id;
        const favorite = {
            user_id: userId,
            shared_link_id: shared_link_id,
            created_date: new Date(),
        };
        const newData = await favoriteService.register(favorite);
        // 현재 북마크 갯수 호출해서 갯수  + 1 하면 싱크가 맞는다.
        // sharedLinks가 본인이 1개라도 추가하면 sharedLink폴더 추가?
        // await linkService.addFavoriteCount(shared_link_id);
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
//해당 북마크 삭제.
router.use('/deleteFavorite', authorization_1.verifyToken);
router.delete('/deleteFavorite', async (request, response) => {
    // #swagger.tags = ['user']
    const favoriteService = new favorite_service_1.FavoriteService();
    const linkService = new link_service_1.LinkService(); // LinkService 추가
    try {
        let userId = response.locals['id'];
        const shared_link_id = request.body.shared_link_id;
        const result = await favoriteService.deleteBy(userId, shared_link_id);
        // await linkService.deleteFavoriteCount(shared_link_id);
        response.status(200).send(result);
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
//# sourceMappingURL=user-router.js.map