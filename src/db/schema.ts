export const createHabitsTable = `
CREATE TABLE IF NOT EXISTS HABITS (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER NOT NULL,
    name TEXT NOT NULL,
    created_at TEXT NOT NULL,
    FOREIGN KEY (user_id) REFERENCES users(id)
);
`;

export const createTracksTable = `
CREATE TABLE IF NOT EXISTS TRACKS (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    habit_id INTEGER NOT NULL,
    done INTEGER NOT NULL,
    date TEXT NOT NULL,
    UNIQUE(habit_id,date),
    FOREIGN KEY (habit_id) REFERENCES habits(id)
);
`