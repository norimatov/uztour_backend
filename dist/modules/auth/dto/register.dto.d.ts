import { Language } from '@app/common/enums';
export declare class RegisterDto {
    email: string;
    password: string;
    fullName: string;
    preferredLanguage?: Language;
    countryOfOrigin?: string;
}
