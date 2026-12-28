-- needs schema
INSERT INTO number_blocks VALUES (1, 1);
-- show
-- one call for the next 1,000 numbers
UPDATE number_blocks
   SET next_no = next_no + 1000
 WHERE id = 1
RETURNING next_no - 1000 AS first_no,
          next_no - 1    AS last_no;
-- end
UPDATE number_blocks SET next_no = next_no + 1000 WHERE id = 1 RETURNING next_no - 1000, next_no - 1;
