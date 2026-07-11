"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const cors_1 = __importDefault(require("cors"));
const morgan_1 = __importDefault(require("morgan"));
const account_router_1 = __importDefault(require("../routes/account-router"));
const user_router_1 = __importDefault(require("../routes/user-router"));
const upload_router_1 = __importDefault(require("../routes/upload-router"));
const etc_router_1 = __importDefault(require("../routes/etc-router"));
const link_router_1 = __importDefault(require("../routes/link-router"));
const folder_router_1 = __importDefault(require("../routes/folder-router"));
const sharedLink_router_1 = __importDefault(require("../routes/sharedLink-router"));
const config_1 = __importDefault(require("../config"));
const logger_1 = __importDefault(require("../loaders/logger"));
exports.default = ({ app }) => {
    /**
     * Health Check endpoints
     * @TODO Explain why they are here
     */
    const formatMaker = function (tokens, req, res) {
        return [
            '[REQ]',
            '[' + config_1.default.serverNumber + ']',
            '[' + tokens['response-time'](req, res),
            'ms]',
            //tokens.res(req, res, 'content-length'), '-',
            tokens['remote-addr'](req, res),
            '[' + tokens['user-agent'](req, res) + ']',
            '[' + req.headers['authorization'] + ']',
            '[' + tokens.method(req, res) + ']',
            '[' + tokens.url(req, res) + ']',
            '[' + tokens.status(req, res) + ']',
            '[' + JSON.stringify(req.body) + ']',
        ].join(' ');
    };
    //morgan http request log.
    const httpLogStream = {
        write: (message) => {
            logger_1.default.http(message);
        },
    };
    //app.use(morgan('combined', {stream: httpLogStream}));
    //app.use(morgan('combined', {stream: httpLogStream, immediate: true}));
    app.use((0, morgan_1.default)(formatMaker, {
        skip: function (request, response) {
            /*
            if(request.path == "/test") {
              return true;
            }
            */
            //return response.statusCode < 400;
            return false;
        },
        stream: httpLogStream,
    }));
    app.get('/status', (req, res) => {
        res.status(200).end();
    });
    app.head('/status', (req, res) => {
        res.status(200).end();
    });
    // Useful if you're behind a reverse proxy (Heroku, Bluemix, AWS ELB, Nginx, etc)
    // It shows the real origin IP in the heroku or Cloudwatch logs
    //app.enable('trust proxy');
    app.use('/uploads', express_1.default.static('uploads'));
    app.use(express_1.default.json()); //req.body를 json으로 받을 수 있도록 한다.
    app.use(express_1.default.urlencoded({ extended: true }));
    app.use((0, cors_1.default)()); //cors를 allow한다.
    app.use('/auth/account', account_router_1.default);
    app.use('/user', user_router_1.default);
    app.use('/upload', upload_router_1.default);
    app.use('/etc', etc_router_1.default);
    app.use('/link', link_router_1.default);
    app.use('/folder', folder_router_1.default);
    app.use('/sharedLink', sharedLink_router_1.default);
    /// catch 404 and forward to error handler
    app.use((req, res, next) => {
        const err = new Error('Not Found');
        err['status'] = 404;
        next(err);
    });
    /// error handlers
    app.use((err, req, res, next) => {
        /**
         * Handle 401 thrown by express-jwt library
         */
        if (err.name === 'UnauthorizedError') {
            return res.status(err.status).send({ message: err.message }).end();
        }
        return next(err);
    });
    app.use((err, req, res, next) => {
        res.error = (statusCode, errorMessage) => res.status(statusCode).json(errorMessage);
        res.status(err.status || 500);
        res.json({
            errors: {
                message: err.message,
            },
        });
    });
};
//# sourceMappingURL=express.js.map