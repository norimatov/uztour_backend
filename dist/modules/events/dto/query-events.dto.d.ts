import { EventType, EventStatus, Region } from '@app/common/enums';
export declare class QueryEventsDto {
    search?: string;
    type?: EventType;
    status?: EventStatus;
    regionId?: string;
    regionCode?: Region;
    page?: number;
    limit?: number;
}
