-- needs schema
-- show
-- one bundle: many clicks, a few rows
INSERT INTO clicks_per_minute (code, minute, batch, n)
VALUES ('k3Qz8Pa', '2026-12-29 10:00+00', 'p3:8800', 412),
       ('Zt70bWm', '2026-12-29 10:00+00', 'p3:8800', 3)
ON CONFLICT DO NOTHING;      -- the same bundle again: no change

SELECT sum(n) FROM clicks_per_minute
 WHERE code = 'k3Qz8Pa';
-- end
INSERT INTO clicks_per_minute VALUES ('k3Qz8Pa','2026-12-29 10:00+00','p3:8800',412) ON CONFLICT DO NOTHING;
SELECT 'after repeat', sum(n) FROM clicks_per_minute WHERE code='k3Qz8Pa';
