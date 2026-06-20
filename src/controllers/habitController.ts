import { getAllHabits } from '../services/habitService'
import type { Habit, HabitToCreate } from '../models/habbit';
import { createHabit as createHabitService } from '../services/habitService';

export const getHabits = (req: Request) => {
    const userId = "1";

    const habits = getAllHabits(Number(userId));

    return new Response(JSON.stringify(habits), {
        headers: { "Content-Type": "application/json" }
    })
}

export const createHabit = async (req: Request) => {
    const body = await req.json() as HabitToCreate;
    const userId = 1;
    const habitName = body.name;

    if (habitName) {
        const createdHabit = createHabitService(
            { user_id: userId, name: habitName }
        );

        return new Response(
            JSON.stringify(createdHabit), {
            status: 201,
            headers: {
                "Content-Type": "application/json"
            }

        })
    } else {
        return new Response(
            JSON.stringify({ error: 'Habit not created' }), {
            status: 400,
            headers: {
                "Content-Type": "application/json"
            }
        })
    }
}