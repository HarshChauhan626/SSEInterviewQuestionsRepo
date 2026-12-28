CREATE TABLE kitchens (id bigint PRIMARY KEY, name text, opens time, closes time, rating numeric, cook_min int, busy boolean DEFAULT false);
-- serves.sql, repeated for the test
-- calculated when a kitchen changes its area, not in the search
CREATE TABLE serves (
  cell       text,               -- a small square of the map
  kitchen_id bigint,
  ride_min   int NOT NULL,       -- usual minutes to this cell
  PRIMARY KEY (cell, kitchen_id)
);
INSERT INTO kitchens VALUES (1,'Dosa Corner','08:00','23:00',4.6,12,false), (2,'Biryani House','11:00','23:30',4.4,25,false), (3,'Late Rolls','20:00','23:59',4.8,10,false), (4,'Thali Point','08:00','23:00',4.9,15,true), (5,'Far Pizza','08:00','23:00',4.9,15,false);
INSERT INTO serves VALUES ('tdr1y',1,8), ('tdr1y',2,6), ('tdr1y',3,5), ('tdr1y',4,5), ('tdr9z',5,5);
PREPARE near(text, time) AS
-- show
-- all kitchens that bring food to my cell, best first
SELECT k.name, k.cook_min + s.ride_min AS minutes
  FROM serves s JOIN kitchens k ON k.id = s.kitchen_id
 WHERE s.cell = $1
   AND $2 BETWEEN k.opens AND k.closes
   AND NOT k.busy
 ORDER BY 2 * k.rating - 0.1 * (k.cook_min + s.ride_min) DESC
 LIMIT 20;
-- end
EXECUTE near('tdr1y', '13:00'); EXECUTE near('tdr1y', '21:00');
