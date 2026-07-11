"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.S3StorageService = void 0;
const aws_sdk_1 = __importDefault(require("aws-sdk"));
const client_s3_1 = require("@aws-sdk/client-s3");
const dayjs_1 = __importDefault(require("dayjs"));
const fs_1 = __importDefault(require("fs"));
class S3StorageService {
    s3;
    s3Config;
    constructor() {
        const jsonFile = fs_1.default.readFileSync('./awsconfig.json', 'utf8');
        const jsonData = JSON.parse(jsonFile);
        aws_sdk_1.default.config.loadFromPath("./awsconfig.json");
        this.s3 = new aws_sdk_1.default.S3();
        this.s3Config = new client_s3_1.S3Client({
            region: jsonData.region,
            credentials: {
                accessKeyId: jsonData.accessKeyId,
                secretAccessKey: jsonData.secretAccessKey
            }
        });
    }
    GetS3Client() {
        return this.s3Config;
    }
    uploadLocalFile(fileName, fileBody) {
        return new Promise((resolve, reject) => {
            const params = {
                Bucket: 'linkrary-storage',
                Key: 'images/' + fileName,
                ACL: 'public-read',
                Body: fileBody
            };
            try {
                this.s3.upload(params, (err, data) => {
                    err ? reject(err) : resolve(data.Location);
                });
            }
            catch (err) {
                if (err) {
                    console.log(err);
                }
            }
        });
    }
    getSingedPutUrl(folder, fileName, expires) {
        return new Promise((resolve, reject) => {
            const params = {
                Bucket: 'linkrary-storage',
                //Key: fileName,
                Key: 'images/' + folder + '/[' + (0, dayjs_1.default)().format('YYYY-MM-DD') + ']' + '/' + (0, dayjs_1.default)().format('HH_mm_ss') + '_' + fileName,
                Expires: expires,
                ACL: 'public-read',
            };
            try {
                this.s3.getSignedUrl('putObject', params, (err, url) => {
                    err ? reject(err) : resolve(url);
                });
            }
            catch (err) {
                if (err) {
                    console.log(err);
                }
            }
        });
    }
    deleteObject(objectKey) {
        return new Promise((resolve, reject) => {
            var params = {
                Bucket: 'linkrary-storage',
                Key: objectKey
            };
            this.s3.deleteObject(params, function (err, result) {
                if (err) {
                    console.warn(err);
                    reject(err);
                }
                else {
                    resolve(objectKey);
                }
            });
        });
    }
    async deleteContainer(folder, requestParams) {
        var params;
        if (requestParams != null) {
            params = requestParams;
        }
        else {
            params = {
                Bucket: 'linkrary-storage',
                Prefix: folder + '/'
            };
        }
        const listedObjects = await this.s3.listObjectsV2(params).promise();
        if (listedObjects.Contents?.length == 0) {
            return '';
        }
        else {
            let deleteParams = {
                "Bucket": 'linkrary-storage',
                "Delete": { "Objects": listedObjects.Contents.map(a => ({ "Key": a.Key })) }
            };
            const deleteObjects = await this.s3.deleteObjects(deleteParams).promise();
            if (deleteObjects.Errors && deleteObjects.Errors.length > 0) {
                return '';
            }
            else {
                if (listedObjects.IsTruncated) { //파일이 더 남아있는 경우.
                    let obj = Object.assign({}, params, {
                        ContinuationToken: listedObjects.NextContinuationToken
                    });
                    await this.deleteContainer(folder, obj);
                }
                else {
                    //모든 파일 제거 완료.
                    return folder;
                }
            }
        }
        return '';
    }
}
exports.S3StorageService = S3StorageService;
//# sourceMappingURL=s3-service.js.map