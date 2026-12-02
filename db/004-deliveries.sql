-- Persiste a primeira entrega de cada aluno por atividade.
CREATE TABLE IF NOT EXISTS deliveries (
    activity_id uuid NOT NULL REFERENCES activities(id) ON DELETE CASCADE,
    student_id integer NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    body text NOT NULL CHECK (char_length(body) BETWEEN 1 AND 10000),
    created_at timestamptz NOT NULL DEFAULT now(),
    PRIMARY KEY (activity_id, student_id)
);
