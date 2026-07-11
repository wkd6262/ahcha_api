"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
const express_1 = require("express");
const logger_1 = __importDefault(require("../loaders/logger"));
const authorization_1 = require("../authorization");
const contact_service_1 = require("../services/contact-service");
const router = (0, express_1.Router)();
//고객센터 문의 요청.
router.use('/contact', authorization_1.verifyToken);
router.post('/contact', async (request, response) => {
    // #swagger.tags = ['etc']
    // #swagger.description = '고객센터 문의 요청'
    const contactService = new contact_service_1.ContactService();
    try {
        let userId = response.locals['id'];
        const subject = request.body.subject;
        const content = request.body.content;
        const receive_email = request.body.receive_email;
        const contact = {
            user_id: userId,
            subject: subject,
            content: content,
            created_date: new Date()
        };
        const newData = await contactService.register(contact);
        response.status(200).send(newData);
    }
    catch (err) {
        response.status(400).json({
            type: 'error',
            token: '',
        });
    }
});
//로그 기록.
router.post('/log', async (request, response) => {
    // #swagger.tags = ['etc']
    try {
        const log = request.body.log;
        logger_1.default.info('[CLIENT]' + log);
        response.status(200).json('success');
    }
    catch (err) {
        response.status(400).send('log error');
    }
});
module.exports = router;
//# sourceMappingURL=etc-router.js.map