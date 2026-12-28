-- show
CREATE TABLE contacts (
  tenant_id BIGINT NOT NULL,  -- which company
  id        BIGINT NOT NULL,
  owner_id  BIGINT NOT NULL,  -- which sales person
  name      TEXT   NOT NULL,
  phone     TEXT,
  custom    JSONB  NOT NULL DEFAULT '{}',
  version   INT    NOT NULL DEFAULT 1,
  PRIMARY KEY (tenant_id, id)
);
CREATE INDEX ON contacts (tenant_id, owner_id, id);

CREATE TABLE tickets (
  tenant_id BIGINT NOT NULL,
  id        BIGINT NOT NULL,
  contact_id BIGINT NOT NULL,
  state     TEXT   NOT NULL DEFAULT 'open',
  minutes_left INT NOT NULL,
  due_at    TIMESTAMPTZ,      -- empty while paused
  escalated BOOLEAN NOT NULL DEFAULT FALSE,
  PRIMARY KEY (tenant_id, id),
  FOREIGN KEY (tenant_id, contact_id)
    REFERENCES contacts (tenant_id, id)
);
-- end
