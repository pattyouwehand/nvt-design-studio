BEGIN;

-- Reconcile historical Artwork schema changes
ALTER TABLE public."Artwork"
DROP COLUMN "metadata";

-- Reconcile historical Product schema changes
ALTER TABLE public."Product"
DROP COLUMN "label",
DROP COLUMN "metadata",
ADD COLUMN "labels" JSONB NOT NULL DEFAULT '[]',
ADD COLUMN "badges" JSONB NOT NULL DEFAULT '[]',
ADD COLUMN "featured" BOOLEAN NOT NULL DEFAULT false;

COMMIT;