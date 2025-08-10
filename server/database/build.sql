BEGIN;

DROP TABLE IF EXISTS users cascade;

CREATE TABLE users (
  id SERIAL PRIMARY KEY NOT NULL,
  name VARCHAR(100) NOT NULL,
  location VARCHAR(100) NOT Null
);

INSERT INTO users (name,location) VALUES
  ('Aysha','Gaza'),
  ('Nada','Gaza');

COMMIT;
