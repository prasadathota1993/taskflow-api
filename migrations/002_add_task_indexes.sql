CREATE INDEX IF NOT EXISTS idx_tasks_project_status
ON tasks(project_id, status);

CREATE INDEX IF NOT EXISTS idx_tasks_project_created_at
ON tasks(project_id, created_at);

CREATE INDEX IF NOT EXISTS idx_tasks_project_due_date
ON tasks(project_id, due_date);

CREATE INDEX IF NOT EXISTS idx_tasks_project_title
ON tasks(project_id, title);
