import { Favorite, Link, SharedLink, SharedLinkReply } from '@prisma/client';

export interface User {
  id?: number;
  type: string;
  email: string;
  password: string;
  nickname: string; //닉네임.
  profile_image: string;
  agree_marketing: boolean;
  join_date?: Date; //가입 날짜.
  last_login_date?: Date | null; //로그인 날짜.
  purchased_date?: Date | null; //결제 날짜.
  favorites?: Favorite[];
  link?: Link[];
  shared_Link?: SharedLink[];
  shared_Link_reply?: SharedLinkReply;
}
