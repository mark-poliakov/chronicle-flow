import { Controller, Get } from '@nestjs/common';

@Controller()
export class AppController {
  @Get('version')
  getVersion() {
    return {
      sha: process.env.GIT_SHA ?? 'unknown',
    };
  }
}
