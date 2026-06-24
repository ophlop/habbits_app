export interface Track {
    id: number,
    habit_id: number,
    done: number,
    date: string
}

export interface TrackToCreate {
    habit_id?: number,
    done: boolean
}