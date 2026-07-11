import prisma from '../prisma';
import crypto from 'crypto';
import config from '../config';
import { User } from '../model/user';
import { VerifyCode } from '../model/verifyCode';
import { VerifyService } from './verify-service';
import { FolderService } from './folder-service';

export class UserService {
  public async register(user: User): Promise<User> {
    const newUserData: User = await prisma.user.create({
      data: {
        ...user,
        favorites: undefined,
        link: undefined,
        shared_link: undefined,
        shared_link_reply: undefined,
      },
    });

    return newUserData;
  }

  public async count() {
    const count: number = await prisma.user.count();
    return count;
  }

  public async findUserByNickName(nickName: string): Promise<User | null> {
    const user: User | null = await prisma.user.findUnique({
      where: {
        nickname: nickName,
      },
    });
    return user;
  }

  public async findUserByEmail(email: string): Promise<User | null> {
    const user: User | null = await prisma.user.findUnique({
      where: {
        email: email,
      },
    });
    return user;
  }

  public async findUserById(id: number): Promise<User | null> {
    const user: User | null = await prisma.user.findUnique({
      where: {
        id: id,
      },
      include: {
        link: true,
        shared_link: true,
      },
    });
    return user;
  }

  public async find(page: number, count: number): Promise<User[]> {
    const userList: User[] = await prisma.user.findMany({
      orderBy: {
        join_date: 'desc',
      },
      skip: (page - 1) * count,
      take: count,
    });
    return userList;
  }

  public async update(id: number, user: User): Promise<User | null> {
    const userData: User | null = await prisma.user.update({
      where: {
        id: id,
      },
      data: {
        ...user,
        favorites: undefined,
        link: undefined,
        shared_link: undefined,
        shared_link_reply: undefined,
      },
    });
    return userData;
  }

  public async delete(id: number) {
    const deleteUser = prisma.user.delete({
      where: {
        id: id,
      },
    });
    return deleteUser;
  }

  public async requestVerifyCode(name: string): Promise<void> {
    //저장할 이메일주소 암호화.
    const cryptedName = crypto.createHash('sha512').update(name).digest('base64');

    //기존 인증번호 데이타 제거.
    await prisma.verifyCode.deleteMany({
      where: {
        name: cryptedName,
      },
    });

    //이메일 인증번호 요청.
    let randomNumber: number = this.getRandomInt(100000, 999999);

    //인증번호 발송.
    const verifyService = new VerifyService();

    if (process.env.NODE_ENV !== 'development') {
      //프로덕션에서만 실제로 전송
      await verifyService.requestEmailVerification(name, randomNumber.toString());
    }

    //DB에 인증코드 저장.
    const newVerifyCode: VerifyCode = {
      name: cryptedName,
      type: 'email',
      verify_code: randomNumber.toString(),
      created_date: new Date(),
      expired_date: new Date(new Date().getTime() + 3 * 60 * 1000), //3분 뒤 만료
    };
    await prisma.verifyCode.create({ data: newVerifyCode });
  }

  public async checkVerifyCode(name: string, verifyCode: string): Promise<boolean> {
    //인증번호 확인.
    const cryptedName = crypto.createHash('sha512').update(name).digest('base64');
    const verifyCodeData: VerifyCode | null = await prisma.verifyCode.findUnique({
      where: {
        name: cryptedName,
        verify_code: verifyCode,
        expired_date: {
          gt: new Date(),
        },
      },
    });

    return verifyCodeData != null;
  }

  public async deleteExpiredVerifyCode(): Promise<void> {
    //이메일 인증번호 확인.
    await prisma.verifyCode.deleteMany({
      where: {
        expired_date: {
          lte: new Date(),
        },
      },
    });
  }

  public getRandomInt(min: number, max: number) {
    return Math.floor(Math.random() * (max - min)) + min;
  }
}
