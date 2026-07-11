"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const authorization_1 = require("../authorization");
const folder_service_1 = require("../services/folder-service");
const router = (0, express_1.Router)();
router.use('/add', authorization_1.verifyToken);
router.post('/add', async (request, response) => {
    // #swagger.tags = ['folder']
    const folderService = new folder_service_1.FolderService();
    // 폴더 생성
    try {
        let userId = response.locals['id'];
        const name = request.body.name;
        const use_protection = request.body.use_protection;
        const password = request.body.password;
        const folder = {
            user_id: userId,
            name: name,
            use_protection: use_protection,
            password: password,
            created_date: new Date(),
        };
        const duplicatedFolder = await folderService.duplicatedFolder(userId, name);
        if (duplicatedFolder) {
            const newData = await folderService.register(folder);
            response.status(200).send(newData);
        }
        else {
            response.status(400).json({
                type: 'error',
                message: 'isDuplicated',
                token: '',
            });
        }
    }
    catch (err) {
        response.status(400).json({
            type: 'error',
            token: '',
        });
    }
});
router.use('/list', authorization_1.verifyToken);
router.get('/list', async (request, response) => {
    // #swagger.tags = ['folder']
    const folderService = new folder_service_1.FolderService();
    try {
        let userId = response.locals['id'];
        const list = await folderService.findMyList(userId);
        // 글 목록
        response.status(200).send(list);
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
//# sourceMappingURL=folder-router.js.map