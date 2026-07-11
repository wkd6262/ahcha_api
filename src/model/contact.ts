export interface Contact {
    id?: number;
    user_id: number; //문의한 유저 id
    subject: string; //문의 주제.
    content: string; //문의 내용.
    created_date: Date;
}