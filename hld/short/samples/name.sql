-- needs schema
PREPARE n(text, text, bigint) AS
-- show
-- an own name: the primary key decides who was first
INSERT INTO links (code, url, url_hash, owner_id, own_name)
VALUES (lower($1), $2, sha256(convert_to($2, 'UTF8')), $3, true)
ON CONFLICT (code) DO NOTHING
RETURNING code;            -- no row: 409, name_taken
-- end
EXECUTE n('Diwali-Sale', 'https://a.in', 1);
EXECUTE n('diwali-sale', 'https://b.in', 2);
EXECUTE n('second-name', 'https://a.in', 1);
SELECT count(*) FROM links;
