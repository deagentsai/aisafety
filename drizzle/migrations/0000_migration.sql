CREATE TABLE public.forum_enquiries (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  email text NOT NULL,
  question text NOT NULL,
  conversation text,
  created_at timestamptz NOT NULL DEFAULT now()
);
GRANT ALL ON public.forum_enquiries TO service_role;
ALTER TABLE public.forum_enquiries ENABLE ROW LEVEL SECURITY;