import { Controller, Post, UploadedFile, UseInterceptors } from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { memoryStorage } from 'multer';
import { CvService } from './cv.service';

@Controller('cv')
export class CvController {
  constructor(private readonly cvService: CvService) {}

 @Post('parse')
  @UseInterceptors(FileInterceptor('file', { storage: memoryStorage() }))
  parse(@UploadedFile() file: Express.Multer.File) {
    return this.cvService.parseCv(file);
  }

  
}