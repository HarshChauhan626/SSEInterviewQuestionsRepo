CREATE TABLE card_payments (id text PRIMARY KEY, state text NOT NULL, reserved bigint NOT NULL DEFAULT 0, taken bigint NOT NULL DEFAULT 0, CHECK (taken <= reserved));
CREATE TABLE card_events (event_id text PRIMARY KEY, payment_id text NOT NULL, kind text NOT NULL);
INSERT INTO card_payments VALUES ('p_4', 'reserved', 250000);
CREATE FUNCTION news(e text) RETURNS bigint LANGUAGE sql AS $f$
-- show
-- the card company calls us: "p_4 was taken".
-- It may call twice, so each event counts once.
WITH fresh AS (
  INSERT INTO card_events (event_id, payment_id, kind)
  VALUES (e, 'p_4', 'taken')
  ON CONFLICT DO NOTHING
  RETURNING payment_id
), moved AS (
  UPDATE card_payments p
     SET state = 'taken', taken = reserved
    FROM fresh
   WHERE p.id = fresh.payment_id
     AND p.state = 'reserved'        -- never backwards
  RETURNING p.id
)
SELECT count(*) FROM moved;          -- 1: book the entries
-- end
$f$;
SELECT 'first ' || news('ev_1'); SELECT 'same event again ' || news('ev_1'); SELECT 'other event, same news ' || news('ev_2'); SELECT state || ' ' || taken FROM card_payments;
