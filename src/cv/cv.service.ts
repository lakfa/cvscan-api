import { Injectable, BadRequestException } from '@nestjs/common';
import { extractPdfText } from './parsers/pdf-text-extractor';
import { extractEmail, extractPhone } from './extractors/contact.extractor';
import { extractLinkedIn, extractGithub } from './extractors/links.extractor';
import { extractSkills } from './extractors/skills.extractor';
import { extractExperiencesMvp } from './extractors/experience.extractor';
import type { CandidateParsed } from './dto/candidate-parsed.dto';

@Injectable()
export class CvService {
  async parseCv(file: Express.Multer.File): Promise<CandidateParsed> {
    if (!file) throw new BadRequestException('No file uploaded');
    if (file.mimetype !== 'application/pdf') {
      throw new BadRequestException('Only PDF supported for now');
    }

    const text = await extractPdfText(file.buffer);

    return {
      profile: {
        firstName: '',
        lastName: '',
        email: extractEmail(text),
        phone: extractPhone(text),
        city: '',
        country: '',
        linkedin: extractLinkedIn(text),
        github: extractGithub(text),
        summary: text.replace(/\s+/g, ' ').trim().slice(0, 250),
      },
      skills: extractSkills(text),
      experiences: extractExperiencesMvp(text),
    };
  }
}