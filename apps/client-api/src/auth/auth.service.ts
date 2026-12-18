import { Injectable } from '@nestjs/common';

@Injectable()
export class AuthService {
  me() {
    return { authenticated: false, message: 'Client auth placeholder' };
  }
}