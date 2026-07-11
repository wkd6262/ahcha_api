import { Link, SharedLinkReply, User } from '@prisma/client';
import { Favorite } from './favorite';

export interface SharedLink {
  id?: number;

  // 링크 공유자
  user_id: number;

  // 공유되는 링크 테이블의 id값.
  link_id: number;

  // 공유시 사용되는 타이틀
  title: string;

  // 공유시 사용되는 설명
  description: string;

  // 태그목록 (배열 형태로5개까지)
  tag: any;

  // 익명등록 여부 true일 경우 익명으로
  is_anonymous: boolean;

  //좋아요 수.
  like_count: number;

  //즐겨찾기 수.
  favorite_count: number;

  // 생성일
  created_date: Date;
  user?: User;
  link?: Link;
  shared_link_reply?: SharedLinkReply[];
  favorites?: Favorite[];
}
