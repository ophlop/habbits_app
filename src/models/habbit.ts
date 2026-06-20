export interface Habit {
    id: number
    user_id: number
    name: string
    created_at: string
}

export interface HabitToCreate {
    user_id: number
    name: string
}