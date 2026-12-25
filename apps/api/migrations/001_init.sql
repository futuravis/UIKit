CREATE TABLE themes (
  id         integer GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  name       text        NOT NULL UNIQUE,
  is_default boolean     NOT NULL DEFAULT false,
  created_at timestamptz NOT NULL DEFAULT now()
);

-- At most one default theme.
CREATE UNIQUE INDEX one_default_theme ON themes (is_default) WHERE is_default;

CREATE TABLE tokens (
  id         integer GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  theme_id   integer     NOT NULL REFERENCES themes (id) ON DELETE CASCADE,
  category   text        NOT NULL CHECK (category IN ('color', 'spacing', 'radius', 'fontSize')),
  name       text        NOT NULL,
  value      text        NOT NULL,
  updated_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (theme_id, category, name)
);

CREATE TABLE components (
  id          integer GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  name        text NOT NULL UNIQUE,
  description text NOT NULL,
  status      text NOT NULL CHECK (status IN ('stable', 'beta', 'deprecated'))
);
