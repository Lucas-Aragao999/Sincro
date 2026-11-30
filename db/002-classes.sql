-- Persiste turmas e a matrícula única de cada aluno.
CREATE TABLE IF NOT EXISTS classes (
    id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    owner_id integer NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    name text NOT NULL CHECK (char_length(name) BETWEEN 1 AND 120),
    code text NOT NULL UNIQUE
);

CREATE INDEX IF NOT EXISTS classes_owner_idx ON classes (owner_id);

CREATE TABLE IF NOT EXISTS class_memberships (
    class_id uuid NOT NULL REFERENCES classes(id) ON DELETE CASCADE,
    student_id integer NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    PRIMARY KEY (class_id, student_id)
);

CREATE INDEX IF NOT EXISTS class_memberships_student_idx ON class_memberships (student_id);
