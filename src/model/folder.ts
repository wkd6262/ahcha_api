import { Link } from "./link";

export interface Folder {
  id?: number;
  user_id: number;
  name: string;
  use_protection: boolean;
  password: string;
  created_date: Date;
  link?: Link[];
}