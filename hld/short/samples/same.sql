-- needs schema
PREPARE make(text, text, bigint) AS
-- show
INSERT INTO links (code, url, url_hash, owner_id)
VALUES ($1, $2, sha256(convert_to($2, 'UTF8')), $3)
ON CONFLICT (owner_id, url_hash) WHERE NOT own_name
DO UPDATE SET owner_id = links.owner_id  -- changes nothing,
RETURNING code;                          -- but gives the old code
-- end
EXECUTE make('aaaaaaa', 'https://shop.in', 7);
EXECUTE make('bbbbbbb', 'https://shop.in', 7);
EXECUTE make('ccccccc', 'https://shop.in', 8);
EXECUTE make('ddddddd', 'https://shop.in/a\b', 8);
SELECT count(*) FROM links;
