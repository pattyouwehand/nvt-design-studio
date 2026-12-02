BEGIN;

-- Enable row-level security on application tables
ALTER TABLE public."Artwork" ENABLE ROW LEVEL SECURITY;
ALTER TABLE public."Category" ENABLE ROW LEVEL SECURITY;
ALTER TABLE public."Collection" ENABLE ROW LEVEL SECURITY;
ALTER TABLE public."ContactMessage" ENABLE ROW LEVEL SECURITY;
ALTER TABLE public."Customer" ENABLE ROW LEVEL SECURITY;
ALTER TABLE public."Label" ENABLE ROW LEVEL SECURITY;
ALTER TABLE public."Order" ENABLE ROW LEVEL SECURITY;
ALTER TABLE public."OrderItem" ENABLE ROW LEVEL SECURITY;
ALTER TABLE public."Product" ENABLE ROW LEVEL SECURITY;
ALTER TABLE public."ProductSharedImage" ENABLE ROW LEVEL SECURITY;
ALTER TABLE public."PublishedProduct" ENABLE ROW LEVEL SECURITY;
ALTER TABLE public."SharedImage" ENABLE ROW LEVEL SECURITY;

-- Remove unnecessary public table privileges
REVOKE ALL PRIVILEGES ON TABLE
  public."Artwork",
  public."Category",
  public."Collection",
  public."ContactMessage",
  public."Customer",
  public."Label",
  public."Order",
  public."OrderItem",
  public."Product",
  public."ProductSharedImage",
  public."PublishedProduct",
  public."SharedImage"
FROM anon, authenticated, PUBLIC;

-- Secure Prisma migration metadata when present.
-- This table may not exist in a shadow database.
DO $$
BEGIN
  IF to_regclass('public._prisma_migrations') IS NOT NULL THEN
    ALTER TABLE public."_prisma_migrations"
      ENABLE ROW LEVEL SECURITY;

    REVOKE ALL PRIVILEGES ON TABLE
      public."_prisma_migrations"
    FROM anon, authenticated, PUBLIC;
  END IF;
END $$;

-- Secure default privileges for future database objects
ALTER DEFAULT PRIVILEGES FOR ROLE postgres IN SCHEMA public
REVOKE ALL ON TABLES FROM anon, authenticated, PUBLIC;

ALTER DEFAULT PRIVILEGES FOR ROLE postgres IN SCHEMA public
REVOKE ALL ON SEQUENCES FROM anon, authenticated, PUBLIC;

ALTER DEFAULT PRIVILEGES FOR ROLE postgres IN SCHEMA public
REVOKE ALL ON FUNCTIONS FROM anon, authenticated, PUBLIC;

ALTER DEFAULT PRIVILEGES FOR ROLE postgres
REVOKE EXECUTE ON FUNCTIONS FROM PUBLIC;

COMMIT;