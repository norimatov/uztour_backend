import { Language } from '@app/common/enums';
export declare class UpdateProfileDto {
    fullName?: string;
    phoneNumber?: string;
    avatarUrl?: string;
    preferredLanguage?: Language;
    countryOfOrigin?: string;
}
