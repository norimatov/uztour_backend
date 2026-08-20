import { SetMetadata } from '@nestjs/common';

export const IS_PUBLIC_KEY = 'isPublic';

/**
 * @Public() bilan belgilangan endpointlar JWT tekshiruvisiz ochiq boʻladi.
 * Masalan: joylar roʻyxati, QR skanerlash, login/register.
 */
export const Public = () => SetMetadata(IS_PUBLIC_KEY, true);
