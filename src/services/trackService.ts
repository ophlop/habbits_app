import { db } from '../db';
import type { Track } from '../models/track';

export const upsertTrack = (habitId: number, done: boolean): Track => {
    const date = new Date().toISOString();
    const numberDone = Number(done);

    const track = db.query(
        `
        INSERT INTO tracks (habit_id, date, done)
        VALUES (?, ?, ?)
        ON CONFLICT (habit_id, date) DO UPDATE SET done = excluded.done
        RETURNING *
        `
    ).get(habitId, date, numberDone) as Track

    return track;
};