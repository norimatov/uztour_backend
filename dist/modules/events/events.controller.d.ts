import { EventsService } from './events.service';
import { CreateEventDto } from './dto/create-event.dto';
import { QueryEventsDto } from './dto/query-events.dto';
export declare class EventsController {
    private eventsService;
    constructor(eventsService: EventsService);
    findAll(query: QueryEventsDto): Promise<{
        items: import("./entities/event.entity").Event[];
        meta: {
            total: number;
            page: number;
            limit: number;
            totalPages: number;
        };
    }>;
    findUpcoming(limit?: number): Promise<import("./entities/event.entity").Event[]>;
    findOne(id: string): Promise<import("./entities/event.entity").Event>;
    markInterested(id: string): Promise<{
        success: boolean;
    }>;
    create(dto: CreateEventDto): Promise<import("./entities/event.entity").Event>;
}
