"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ogImage = void 0;
const express_1 = require("express");
const axios_1 = __importDefault(require("axios")); // axios 라이브러리 추가
const ogs = require('open-graph-scraper');
const { JSDOM } = require('jsdom');
const router = (0, express_1.Router)();
// 네이버 블로그의 실제 URL 추출
const getNaverBlogStandardURL = (htmlBody) => {
    const noEnter = htmlBody.replace('\n', '');
    const dom = new JSDOM(noEnter);
    const iFrameTag = dom.window.document.querySelector('#mainFrame');
    if (iFrameTag?.getAttribute('allowfullscreen')) {
        return `https://blog.naver.com${iFrameTag.getAttribute('src')}`;
    }
    return '';
};
const ogImage = async (url) => {
    try {
        // 네이버 블로그 URL인 경우
        if (url.includes('blog.naver.com')) {
            const axiosOptions = {
                // 네이버의 봇방지 때문에 추가한 header
                headers: {
                    'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/58.0.3029.110 Safari/537.36',
                },
            };
            const { data: body } = await axios_1.default.get(url, axiosOptions);
            const standardURL = getNaverBlogStandardURL(body);
            if (standardURL) {
                const options = { url: standardURL };
                const { result } = await ogs(options);
                return result?.ogImage ? result.ogImage[0].url : '';
            }
            else {
                throw new Error('Failed to get standard URL from Naver blog');
            }
        }
        // 일반 URL의 Open Graph 데이터 가져오기
        const options = { url };
        const { result } = await ogs(options);
        return result?.ogImage ? result.ogImage[0].url : '';
    }
    catch (error) {
        console.error(error);
        return ''; // 에러가 발생한 경우 빈 문자열 반환
    }
};
exports.ogImage = ogImage;
//# sourceMappingURL=ogImage.js.map