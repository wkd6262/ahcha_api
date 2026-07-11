"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
//import asyncify from 'express-asyncify';
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const crypto_1 = __importDefault(require("crypto"));
const authorization_1 = require("../authorization");
const user_service_1 = require("../services/user-service");
const config_1 = __importDefault(require("../config"));
const folder_service_1 = require("../services/folder-service");
const link_service_1 = require("../services/link-service");
//라우터에서 비동기 함수를 사용할 수 있게 한다.
//const router = asyncify(Router());
const router = (0, express_1.Router)();
//이메일 중복 확인.
router.get('/checkDuplicateEmail', async (request, response) => {
    // #swagger.tags = ['account']
    const userService = new user_service_1.UserService();
    try {
        const email = request.query.email;
        let userData = await userService.findUserByEmail(email);
        response.status(200).send(userData != null);
    }
    catch (err) {
        response.status(400).send('checkDuplicateEmail Error');
    }
});
//이메일 인증번호 요청.
router.post('/requestEmailVerify', async (request, response) => {
    // #swagger.tags = ['account']
    const userService = new user_service_1.UserService();
    try {
        let email = request.body['email'];
        await userService.requestVerifyCode(email);
        response.status(200).send('success');
    }
    catch (err) {
        response.status(400).send('login error');
    }
});
//인증번호 확인.
router.get('/checkVerifyCode', async (request, response) => {
    // #swagger.tags = ['account']
    const userService = new user_service_1.UserService();
    try {
        let name = request.query.name;
        let verifyCode = request.query.verifyCode;
        //시간 초과한 인증번호 데이타는 여기서 삭제한다.
        //(추후에는 따로 스케줄러에서 삭제하는 것도 고려한다.)
        userService.deleteExpiredVerifyCode();
        const result = await userService.checkVerifyCode(name, verifyCode);
        response.status(200).send(result);
    }
    catch (err) {
        response.status(400).send('login error');
    }
});
//닉네임 중복 확인.
router.get('/checkDuplicateNickName', async (request, response) => {
    // #swagger.tags = ['account']
    const userService = new user_service_1.UserService();
    try {
        const nickName = request.query.nickName;
        let userData = await userService.findUserByNickName(nickName);
        response.status(200).send(userData != null);
    }
    catch (err) {
        response.status(400).send('checkDuplicateNickName Error');
    }
});
//자신의 기본 정보 요청.
router.use('/myProfile', authorization_1.verifyToken);
router.get('/myProfile', async (request, response) => {
    // #swagger.tags = ['account']
    const userService = new user_service_1.UserService();
    try {
        let id = response.locals['id']; //토큰으로부터 얻은 고유번호.
        let user = await userService.findUserById(id);
        response.status(200).json({ type: 'success', user: user });
    }
    catch (err) {
        response.status(400).json({
            type: 'login error',
            token: '',
        });
    }
});
//유저 아이디 찾기.
router.get('/findId', async (request, response) => {
    // #swagger.tags = ['account']
    const userService = new user_service_1.UserService();
    try {
        let email = request.query.email;
        const user = await userService.findUserByEmail(email);
        if (user === null) {
            response.status(200).send('');
            return;
        }
        response.status(200).send(user.email);
    }
    catch (err) {
        response.status(400).json({
            type: 'login error',
            token: '',
        });
    }
});
//유저 비밀번호 재설정.
//router.use('/changePassword', verifyToken);
router.put('/changePassword', async (request, response) => {
    // #swagger.tags = ['account']
    const userService = new user_service_1.UserService();
    try {
        const email = request.body.email;
        const password = request.body.password;
        const cryptedPassword = crypto_1.default.createHash('sha512').update(password).digest('base64');
        const user = await userService.findUserByEmail(email);
        if (user === null) {
            response.status(400).json({ type: 'error', message: 'not exists user' });
            return;
        }
        if (user.password === cryptedPassword) {
            //기존 비밀번호 동일 여부 체크.
            response.status(400).json({ type: 'error', message: 'same password' });
            return;
        }
        user.password = cryptedPassword;
        await userService.update(user.id, user);
        response.status(200).json({ type: 'success', user: user });
    }
    catch (err) {
        response.status(400).json({
            type: 'error',
            token: '',
        });
    }
});
//유저 비밀번호 확인.
router.use('/checkPassword', authorization_1.verifyToken);
router.get('/checkPassword', async (request, response) => {
    // #swagger.tags = ['account']
    const userService = new user_service_1.UserService();
    try {
        const id = response.locals['id'];
        const user = await userService.findUserById(id);
        if (user === null) {
            response.status(400).json({ type: 'error', message: 'not exists user' });
            return;
        }
        const password = request.query.password;
        const cryptedPassword = crypto_1.default.createHash('sha512').update(password).digest('base64');
        //비밀번호가 일치하는지 확인.
        if (user.password !== cryptedPassword) {
            response.status(200).json({
                type: 'error',
                message: 'wrong password',
            });
            return;
        }
        response.status(200).json({
            type: 'success',
        });
    }
    catch (err) {
        response.status(400).json({
            type: 'error',
            message: 'checkPassword Error',
        });
    }
});
//유저 가입 요청.
router.post('/register', async (request, response) => {
    // #swagger.tags = ['account']
    const userService = new user_service_1.UserService();
    const folderService = new folder_service_1.FolderService();
    const linkService = new link_service_1.LinkService();
    const cryptedPassword = crypto_1.default
        .createHash('sha512')
        .update(request.body.password)
        .digest('base64');
    const type = request.body.type ? 'google' : 'email';
    try {
        const createUserData = {
            email: request.body.email,
            password: cryptedPassword,
            nickname: request.body.nickName,
            profile_image: '',
            agree_marketing: false,
            join_date: new Date(),
            type,
        };
        const user = await userService.register(createUserData);
        if (user.id === undefined) {
            return response.status(400).json({ type: 'error', message: 'User ID is missing' });
        }
        //유저 정보를 가지고 토큰을 만들어낸다.
        const token = jsonwebtoken_1.default.sign({
            id: user.id,
        }, config_1.default.jwtSecretKey, {
            expiresIn: 60 * 60 * 24 * 60, //60day
        });
        const folderData = {
            user_id: user.id,
            name: 'Default',
            password: '',
            use_protection: false,
            created_date: new Date(),
        };
        // 회원 가입시 default 폴더 제공
        const folder = await folderService.register(folderData);
        console.log(folder);
        const linkData = {
            user_id: user.id,
            title: 'Example',
            link_image_url: 'https://www.google.com/images/branding/googleg/1x/googleg_standard_color_128dp.png',
            description: 'description',
            link_address: 'https://www.google.com/',
            tag: ['sample', 'welcome', 'google'],
            use_protection: false,
            password: '',
            folder_id: folder.id,
            created_date: new Date(),
        };
        // 회원 가입시 default 링크 제공
        const link = await linkService.register(linkData);
        console.log(link);
        //개인정보 제거.
        response.status(200).json({ type: 'success', user: user, token: token });
    }
    catch (err) {
        response.status(400).json({
            type: 'error',
            token: '',
        });
    }
});
//유저 로그인 요청.
router.get('/login', async (request, response) => {
    // #swagger.tags = ['account']
    const userService = new user_service_1.UserService();
    try {
        const email = request.query.email;
        const password = request.query.password;
        const cryptedPassword = crypto_1.default.createHash('sha512').update(password).digest('base64');
        //일치하는 메일이 있는지 체크.
        let user = await userService.findUserByEmail(email);
        if (user === null) {
            response.status(200).json({
                type: 'error',
                user: null,
                message: 'not exists email',
            });
            return;
        }
        //비밀번호가 일치하는지 확인.
        if (user.password !== cryptedPassword) {
            response.status(200).json({
                type: 'error',
                user: null,
                message: 'wrong password',
            });
            return;
        }
        //유저 정보를 가지고 토큰을 만들어낸다.
        const token = jsonwebtoken_1.default.sign({
            id: user.id,
        }, config_1.default.jwtSecretKey, {
            expiresIn: 60 * 60 * 24 * 60, //60day
        });
        response.status(200).json({
            type: 'success',
            user: user,
            token: token,
        });
    }
    catch (err) {
        response.status(400).send('checkDuplicateEmail Error');
    }
});
//유저 삭제 요청.(탈퇴)
router.use('/delete', authorization_1.verifyToken);
router.delete('/delete', async (request, response) => {
    // #swagger.tags = ['account']
    const userService = new user_service_1.UserService();
    try {
        let userId = response.locals['id'];
        await userService.delete(userId);
        response.status(200).json('success');
    }
    catch (err) {
        response.status(400).send('user delete error');
    }
});
exports.default = router;
//# sourceMappingURL=account-router.js.map