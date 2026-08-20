import { Repository } from 'typeorm';
import { Event } from './entities/event.entity';
import { CreateEventDto } from './dto/create-event.dto';
import { QueryEventsDto } from './dto/query-events.dto';
export declare class EventsService {
    private eventsRepo;
    constructor(eventsRepo: Repository<Event>);
    create(dto: CreateEventDto): Promise<Event>;
    findAll(query: QueryEventsDto): Promise<{
        items: Event[];
        meta: {
            total: number;
            page: number;
            limit: number;
            totalPages: number;
        };
    }>;
    findOne(id: string): Promise<Event>;
    markInterested(id: string): Promise<{
        success: boolean;
    }>;
    findUpcoming(limit?: number): Promise<Event[]>;
}
