BEGIN;

LOCK TABLE "User" IN SHARE ROW EXCLUSIVE MODE;

DO $$
BEGIN
  IF EXISTS (
    SELECT 1
    FROM "User"
    GROUP BY lower(normalize(btrim("email"), NFC))
    HAVING count(*) > 1
  ) THEN
    RAISE EXCEPTION 'Multiple user accounts share an email after normalization. Resolve the duplicate addresses before retrying this migration.';
  END IF;
END;
$$;

UPDATE "User"
SET "email" = lower(normalize(btrim("email"), NFC))
WHERE "email" <> lower(normalize(btrim("email"), NFC));

COMMIT;
