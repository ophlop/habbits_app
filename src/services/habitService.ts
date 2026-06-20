import { db } from '../db';
import type { Habit, HabitToCreate } from '../models/habbit';

export const getAllHabits = (userId: number) => {
    const habits = db.query(`
        SELECT h.id, h.name
        FROM HABITS h
        WHERE h.user_id = ?
        `
    ).all(userId);

    return habits;
}

export const createHabit = (habit: HabitToCreate): Habit => {
    const { user_id, name } = habit;
    const date = new Date().toISOString()

    const createdHabit = db.query(
        `
        INSERT INTO HABITS (user_id, name, created_at)
        VALUES (?, ?, ?)
        RETURNING *;
        `
    ).get(user_id, name, date) as Habit

    return createdHabit;
}