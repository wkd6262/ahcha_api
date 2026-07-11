import { SharedLink, User } from '@prisma/client';

export interface SharedLinkReply {
  id?: number;

  // 댓글 작성자
  user_id: number;

  // 연동되는 SharedLink의 ID
  shared_link_id: number;

  // 멘션된 사용자 ID (null일 수 있음)
  mention_user_id?: number | null;

  // 댓글 내용
  reply: string;

  // 댓글 생성일
  created_date: Date;

  // 좋아요 카운트
  like_count: number;

  // 연관된 사용자 (댓글 작성자) - user가 null일 수 있음
  user?: User | null;

  // 멘션된 사용자 (mention_user가 없을 경우 null일 수 있음)
  mention_user?: User | null;

  // 연관된 SharedLink
  shared_link?: SharedLink;
}
