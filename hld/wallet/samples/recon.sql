CREATE TABLE ours (ref TEXT, paise BIGINT, state TEXT); CREATE TABLE bank_file (ref TEXT, paise BIGINT);
INSERT INTO ours VALUES ('r1',25000,'success'),('r2',9900,'pending'),('r3',5000,'success'),('r5',700,'failed');
INSERT INTO bank_file VALUES ('r1',25000),('r2',9900),('r4',12000);
-- show
SELECT coalesce(o.ref, b.ref) AS ref,
  CASE
    WHEN b.ref IS NULL AND o.state = 'success'
      THEN 'we say paid, bank says nothing'
    WHEN o.ref IS NULL
      THEN 'bank has it, we do not'
    WHEN o.paise <> b.paise
      THEN 'different amount'
    WHEN o.state <> 'success'
      THEN 'bank has it, ours is ' || o.state
  END AS problem
  FROM ours o
  FULL JOIN bank_file b USING (ref)
 WHERE o.ref IS NULL OR o.paise <> b.paise
    OR (b.ref IS NULL) = (o.state = 'success');
-- end
