INSERT OR IGNORE INTO components (name, description, status) VALUES
  ('Toggle', 'On/off switch with a label, tinted with the primary color.', 'stable'),
  ('Avatar', 'Circular identity badge showing the initials of a name.', 'stable');

UPDATE components SET status = 'stable' WHERE name = 'TextField';
