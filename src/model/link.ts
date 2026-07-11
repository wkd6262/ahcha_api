import { Favorite, Folder, User } from '@prisma/client';
import { SharedLink } from './sharedLink';

export interface Link {
  id?: number;

  // 링크생성자
  user_id: number;

  // 폴더 값
  folder_id: number;

  // 제목
  title: string;

  // 메타태그 긁어서 가져오는 크롤링 기능 필요
  link_image_url: string;

  // 설명
  description: string;

  // 링크주소
  link_address: string;

  // 태그목록 (배열 형태로5개까지)
  tag: any;

  // 링크 암호화 여부
  use_protection: boolean;

  // 링크 암호화 시 사용되는 암호.
  password: string;

  // 생성일일
  created_date: Date;
  user?: User;
  folder?: Folder;
  shared_link?: SharedLink | null;
}
