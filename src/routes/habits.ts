import { getHabits, createHabit } from '../controllers/habitController'

export const habitRoutes = {
    "/api/habits": {
        GET: getHabits,
        POST: createHabit,
    },
}