-- show
CREATE TABLE room_nights (        -- one row per room type and night
  room_id  bigint,
  night    date,
  total    int NOT NULL,
  held     int NOT NULL DEFAULT 0,
  sold     int NOT NULL DEFAULT 0,
  PRIMARY KEY (room_id, night),
  CHECK (held >= 0 AND sold >= 0 AND held + sold <= total)
);

CREATE TABLE bookings (
  id         text PRIMARY KEY,
  try_key    text NOT NULL UNIQUE, -- pressed twice: one booking
  user_id    bigint NOT NULL,
  room_id    bigint NOT NULL,
  check_in   date NOT NULL,
  check_out  date NOT NULL,        -- this night is not included
  state      text NOT NULL CHECK (state IN
    ('held','paying','booked','expired','failed','cancelled')),
  pay_before timestamptz NOT NULL,
  paise      bigint NOT NULL,      -- the agreed price, copied
  CHECK (check_out > check_in)
);

CREATE TABLE saga (                -- where each booking stands
  booking_id text PRIMARY KEY,
  step       int  NOT NULL DEFAULT 0,
  going      text NOT NULL DEFAULT 'forward',
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE outbox (              -- messages still to be sent
  id    bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  topic text NOT NULL,
  body  jsonb NOT NULL,
  sent  boolean NOT NULL DEFAULT false
);
-- end
