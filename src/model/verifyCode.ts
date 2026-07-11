export interface VerifyCode {
    _id?: string;
    type: string;
    name: string;
    verify_code: string;
    created_date: Date;
    expired_date: Date;
}