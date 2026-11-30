-- Persiste atividades publicadas por turma e seus prazos absolutos.
CREATE TABLE IF NOT EXISTS activities (
    id uuid PRIMARY KEY,
    class_id uuid NOT NULL REFERENCES classes(id) ON DELETE CASCADE,
    title text NOT NULL CHECK (char_length(title) BETWEEN 1 AND 120),
    instructions text NOT NULL CHECK (char_length(instructions) BETWEEN 1 AND 5000),
    deadline timestamptz NOT NULL
);

CREATE INDEX IF NOT EXISTS activities_class_deadline_idx ON activities (class_id, deadline);
