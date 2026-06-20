import { Database } from "bun:sqlite";
import { createHabitsTable, createTracksTable } from "./schema";

export const db = new Database("habits.db");

db.run(createHabitsTable);
db.run(createTracksTable);