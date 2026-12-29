-- needs schema
INSERT INTO videos VALUES ('v_9', 1, 'trip'); INSERT INTO jobs (video_id, piece, quality, state) VALUES ('v_9',1,240,'done'),('v_9',1,1080,'open');
-- show
-- after each piece: was this the last one?
UPDATE videos v SET state = 'ready'
 WHERE id = 'v_9' AND state = 'preparing'
   AND NOT EXISTS (SELECT 1 FROM jobs
                    WHERE video_id = v.id AND state <> 'done')
RETURNING id;               -- one row, once: tell the owner
-- end
UPDATE jobs SET state = 'done'; UPDATE videos v SET state = 'ready' WHERE state = 'preparing' AND NOT EXISTS (SELECT 1 FROM jobs WHERE video_id = v.id AND state <> 'done') RETURNING 'now ' || id;
