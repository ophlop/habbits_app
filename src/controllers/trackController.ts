import type { TrackToCreate } from '../models/track';
import { upsertTrack as upsertTrackService } from '../services/trackService';

export const upsertTrack = async (req: Request) => {
    const body = await req.json() as TrackToCreate;
    const isTrackDone = body.done;

    const trackReq = req as Request & { params: Record<string, string> }
    const habitID = Number(trackReq.params.id);

    if (isNaN(habitID)) {
        return new Response(JSON.stringify({ error: 'Invalid habit id' }), {
            status: 400,
            headers: { "Content-Type": "application/json" }
        })
    }

    const track = upsertTrackService(habitID, isTrackDone);
    return new Response(JSON.stringify(track), {
        status: 200,
        headers: { "Content-Type": "application/json" }
    })
};