import { Link } from './link';
import { SharedLink } from './sharedLink';
import { User } from './user';

export interface Favorite {
  id?: number;
  user_id: number;
  shared_link_id: number;
  user?: User;
  shared_link?: SharedLink;
  created_date: Date;
}
