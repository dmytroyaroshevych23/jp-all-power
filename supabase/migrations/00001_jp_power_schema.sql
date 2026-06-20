-- ============================================
-- JP All Power Battery & Energy Ecosystem
-- Database Schema — Phase 1 MVP
-- ============================================

-- 0. Extensions
create extension if not exists "pgcrypto";

-- ============================================
-- 1. PROFILES (extends Supabase auth.users)
-- ============================================
create table public.profiles (
  id          uuid primary key references auth.users(id) on delete cascade,
  phone       text unique,
  name        text not null,
  email       text,
  address     text,
  vehicle     text,
  battery_type text,
  avatar_url  text,
  membership_level text not null default 'Silver' check (membership_level in ('Silver','Gold','Platinum')),
  points      integer not null default 0,
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now()
);

alter table public.profiles enable row level security;

create policy "Users can view own profile"
  on public.profiles for select
  using (auth.uid() = id);

create policy "Users can update own profile"
  on public.profiles for update
  using (auth.uid() = id);

-- ============================================
-- 2. PRODUCTS
-- ============================================
create table public.products (
  id            uuid primary key default gen_random_uuid(),
  sku           text unique not null,
  name_th       text not null,
  name_en       text,
  category      text not null check (category in ('battery','ev','solar','tools')),
  sub_category  text,
  price         integer not null check (price > 0),
  stock         integer not null default 0,
  warranty_months integer,
  rating        numeric(2,1) default 0,
  review_count  integer default 0,
  description   text,
  specs         jsonb default '{}',
  images        text[] default '{}',
  pdfs          text[] default '{}',
  badge         text default '',
  is_active     boolean not null default true,
  created_at    timestamptz not null default now(),
  updated_at    timestamptz not null default now()
);

alter table public.products enable row level security;

create policy "Products are publicly readable"
  on public.products for select
  using (true);

create policy "Admin can insert products"
  on public.products for insert
  with check (auth.role() = 'service_role');

create policy "Admin can update products"
  on public.products for update
  using (auth.role() = 'service_role');

-- ============================================
-- 3. ORDERS
-- ============================================
create table public.orders (
  id              uuid primary key default gen_random_uuid(),
  order_number    text unique not null,
  user_id         uuid not null references public.profiles(id),
  items           jsonb not null,
  total           integer not null,
  shipping_fee    integer not null default 0,
  discount        integer not null default 0,
  grand_total     integer not null,
  status          text not null default 'pending' check (status in ('pending','awaiting_payment','paid','processing','shipping','delivered','completed','cancelled','refunded')),
  payment_method  text,
  shipping_address jsonb,
  tracking_number  text,
  notes           text,
  created_at      timestamptz not null default now(),
  updated_at      timestamptz not null default now()
);

alter table public.orders enable row level security;

create policy "Users can view own orders"
  on public.orders for select
  using (auth.uid() = user_id);

create policy "Users can insert own orders"
  on public.orders for insert
  with check (auth.uid() = user_id);

-- ============================================
-- 4. REPAIRS
-- ============================================
create table public.repairs (
  id              uuid primary key default gen_random_uuid(),
  repair_number   text unique not null,
  user_id         uuid not null references public.profiles(id),
  assigned_to     uuid references public.profiles(id),
  product_type    text not null,
  brand           text not null,
  serial_number   text,
  problem         text not null,
  description     text,
  images          text[] default '{}',
  status          text not null default 'received' check (status in ('received','inspecting','diagnosis','quote','waiting_approval','repairing','testing','ready','delivered')),
  status_code     integer not null default 1,
  quote           jsonb,
  tech_note       text,
  before_images   text[] default '{}',
  after_images    text[] default '{}',
  created_at      timestamptz not null default now(),
  updated_at      timestamptz not null default now()
);

alter table public.repairs enable row level security;

create policy "Users can view own repairs"
  on public.repairs for select
  using (auth.uid() = user_id);

create policy "Users can insert repairs"
  on public.repairs for insert
  with check (auth.uid() = user_id);

create policy "Technicians can view all repairs"
  on public.repairs for select
  using (auth.role() = 'service_role' or auth.uid() = assigned_to);

create policy "Technicians can update repairs"
  on public.repairs for update
  using (auth.role() = 'service_role' or auth.uid() = assigned_to);

-- ============================================
-- 5. BATTERIES (registered by user)
-- ============================================
create table public.batteries (
  id              uuid primary key default gen_random_uuid(),
  user_id         uuid not null references public.profiles(id),
  name            text not null,
  battery_type    text not null,
  voltage         text,
  capacity        text,
  serial_number   text,
  purchase_date   date,
  health          integer check (health >= 0 and health <= 100),
  last_check      date,
  next_check      date,
  cycles          integer default 0,
  max_cycles      integer,
  estimated_replace date,
  image_url       text,
  notes           text,
  created_at      timestamptz not null default now(),
  updated_at      timestamptz not null default now()
);

alter table public.batteries enable row level security;

create policy "Users can view own batteries"
  on public.batteries for select
  using (auth.uid() = user_id);

create policy "Users can insert own batteries"
  on public.batteries for insert
  with check (auth.uid() = user_id);

create policy "Users can delete own batteries"
  on public.batteries for delete
  using (auth.uid() = user_id);

-- ============================================
-- 6. WARRANTIES
-- ============================================
create table public.warranties (
  id              uuid primary key default gen_random_uuid(),
  user_id         uuid not null references public.profiles(id),
  product_id      uuid references public.products(id),
  serial_number   text not null,
  purchase_date   date not null,
  period_months   integer not null,
  expiry_date     date not null,
  status          text not null default 'active' check (status in ('active','expired','claimed')),
  documents       text[] default '{}',
  created_at      timestamptz not null default now()
);

alter table public.warranties enable row level security;

create policy "Users can view own warranties"
  on public.warranties for select
  using (auth.uid() = user_id);

create policy "Users can insert warranties"
  on public.warranties for insert
  with check (auth.uid() = user_id);

-- ============================================
-- 7. WARRANTY CLAIMS
-- ============================================
create table public.warranty_claims (
  id              uuid primary key default gen_random_uuid(),
  warranty_id     uuid not null references public.warranties(id),
  user_id         uuid not null references public.profiles(id),
  issue           text not null,
  description     text,
  images          text[] default '{}',
  status          text not null default 'pending' check (status in ('pending','reviewing','approved','rejected','completed')),
  resolution      text,
  created_at      timestamptz not null default now(),
  updated_at      timestamptz not null default now()
);

alter table public.warranty_claims enable row level security;

create policy "Users can view own claims"
  on public.warranty_claims for select
  using (auth.uid() = user_id);

create policy "Users can insert claims"
  on public.warranty_claims for insert
  with check (auth.uid() = user_id);

-- ============================================
-- 8. KNOWLEDGE ARTICLES
-- ============================================
create table public.articles (
  id              uuid primary key default gen_random_uuid(),
  title_th        text not null,
  title_en        text,
  category        text not null check (category in ('battery','ev','solar','tools')),
  tags            text[] default '{}',
  content         text not null,
  excerpt         text,
  images          text[] default '{}',
  video_url       text,
  pdfs            text[] default '{}',
  read_count      integer default 0,
  is_published    boolean not null default false,
  created_at      timestamptz not null default now(),
  updated_at      timestamptz not null default now()
);

alter table public.articles enable row level security;

create policy "Articles are publicly readable"
  on public.articles for select
  using (true);

-- ============================================
-- 9. COURSES
-- ============================================
create table public.courses (
  id              uuid primary key default gen_random_uuid(),
  title_th        text not null,
  title_en        text,
  description     text,
  category        text,
  price           integer not null default 0,
  lesson_count    integer default 0,
  duration_hours  numeric(4,1),
  rating          numeric(2,1) default 0,
  student_count   integer default 0,
  image_url       text,
  is_free         boolean not null default false,
  is_published    boolean not null default false,
  created_at      timestamptz not null default now(),
  updated_at      timestamptz not null default now()
);

alter table public.courses enable row level security;

create policy "Courses are publicly readable"
  on public.courses for select
  using (true);

-- ============================================
-- 10. COURSE LESSONS
-- ============================================
create table public.lessons (
  id              uuid primary key default gen_random_uuid(),
  course_id       uuid not null references public.courses(id) on delete cascade,
  title_th        text not null,
  sort_order      integer not null,
  video_url       text,
  duration        text,
  content         text,
  pdfs            text[] default '{}',
  is_free         boolean not null default false,
  created_at      timestamptz not null default now()
);

alter table public.lessons enable row level security;

create policy "Lessons are publicly readable"
  on public.lessons for select
  using (true);

-- ============================================
-- 11. ENROLLMENTS
-- ============================================
create table public.enrollments (
  id              uuid primary key default gen_random_uuid(),
  user_id         uuid not null references public.profiles(id),
  course_id       uuid not null references public.courses(id) on delete cascade,
  progress        integer not null default 0 check (progress >= 0 AND progress <= 100),
  completed       boolean not null default false,
  certificate_url text,
  enrolled_at     timestamptz not null default now(),
  completed_at    timestamptz,
  unique(user_id, course_id)
);

alter table public.enrollments enable row level security;

create policy "Users can view own enrollments"
  on public.enrollments for select
  using (auth.uid() = user_id);

create policy "Users can insert own enrollments"
  on public.enrollments for insert
  with check (auth.uid() = user_id);

-- ============================================
-- 12. QUIZ QUESTIONS
-- ============================================
create table public.quiz_questions (
  id              uuid primary key default gen_random_uuid(),
  lesson_id       uuid not null references public.lessons(id) on delete cascade,
  question        text not null,
  options         jsonb not null,
  correct_index   integer not null,
  sort_order      integer not null default 0
);

alter table public.quiz_questions enable row level security;

create policy "Quiz questions are publicly readable"
  on public.quiz_questions for select
  using (true);

-- ============================================
-- 13. CHATBOT MESSAGES (AI Assistant)
-- ============================================
create table public.chat_messages (
  id              uuid primary key default gen_random_uuid(),
  user_id         uuid not null references public.profiles(id),
  role            text not null check (role in ('user','assistant','system')),
  content         text not null,
  session_id      uuid,
  created_at      timestamptz not null default now()
);

alter table public.chat_messages enable row level security;

create policy "Users can view own messages"
  on public.chat_messages for select
  using (auth.uid() = user_id);

create policy "Users can insert messages"
  on public.chat_messages for insert
  with check (auth.uid() = user_id);

-- ============================================
-- 14. COMMUNITY POSTS
-- ============================================
create table public.community_posts (
  id              uuid primary key default gen_random_uuid(),
  user_id         uuid not null references public.profiles(id),
  category        text not null check (category in ('ev','solar','diy','home_charger','tools')),
  title           text not null,
  content         text not null,
  images          text[] default '{}',
  likes           integer not null default 0,
  is_pinned       boolean not null default false,
  created_at      timestamptz not null default now(),
  updated_at      timestamptz not null default now()
);

alter table public.community_posts enable row level security;

create policy "Posts are publicly readable"
  on public.community_posts for select
  using (true);

create policy "Users can insert posts"
  on public.community_posts for insert
  with check (auth.uid() = user_id);

create policy "Users can update own posts"
  on public.community_posts for update
  using (auth.uid() = user_id);

-- ============================================
-- 15. COMMENTS
-- ============================================
create table public.comments (
  id              uuid primary key default gen_random_uuid(),
  post_id         uuid not null references public.community_posts(id) on delete cascade,
  user_id         uuid not null references public.profiles(id),
  content         text not null,
  parent_id       uuid references public.comments(id),
  created_at      timestamptz not null default now()
);

alter table public.comments enable row level security;

create policy "Comments are publicly readable"
  on public.comments for select
  using (true);

create policy "Users can insert comments"
  on public.comments for insert
  with check (auth.uid() = user_id);

-- ============================================
-- 16. NOTIFICATIONS
-- ============================================
create table public.notifications (
  id              uuid primary key default gen_random_uuid(),
  user_id         uuid not null references public.profiles(id),
  type            text not null check (type in ('order','repair','warranty','battery','promo','course','system')),
  title           text not null,
  message         text not null,
  data            jsonb,
  is_read         boolean not null default false,
  created_at      timestamptz not null default now()
);

alter table public.notifications enable row level security;

create policy "Users can view own notifications"
  on public.notifications for select
  using (auth.uid() = user_id);

create policy "Users can update own notifications"
  on public.notifications for update
  using (auth.uid() = user_id);

-- ============================================
-- 17. USER SAVED ARTICLES (Bookmarks)
-- ============================================
create table public.user_saved_articles (
  user_id     uuid not null references public.profiles(id),
  article_id  uuid not null references public.articles(id),
  created_at  timestamptz not null default now(),
  primary key (user_id, article_id)
);

alter table public.user_saved_articles enable row level security;

create policy "Users can view own saved articles"
  on public.user_saved_articles for select
  using (auth.uid() = user_id);

create policy "Users can save articles"
  on public.user_saved_articles for insert
  with check (auth.uid() = user_id);

create policy "Users can unsave articles"
  on public.user_saved_articles for delete
  using (auth.uid() = user_id);

-- ============================================
-- INDEXES
-- ============================================
create index idx_orders_user_id on public.orders(user_id);
create index idx_orders_status on public.orders(status);
create index idx_repairs_user_id on public.repairs(user_id);
create index idx_repairs_status on public.repairs(status);
create index idx_batteries_user_id on public.batteries(user_id);
create index idx_warranties_user_id on public.warranties(user_id);
create index idx_articles_category on public.articles(category);
create index idx_courses_category on public.courses(category);
create index idx_lessons_course_id on public.lessons(course_id);
create index idx_chat_messages_user_id on public.chat_messages(user_id);
create index idx_chat_messages_session on public.chat_messages(session_id);
create index idx_community_posts_category on public.community_posts(category);
create index idx_notifications_user_id on public.notifications(user_id);
create index idx_notifications_unread on public.notifications(user_id) where not is_read;

-- ============================================
-- TRIGGER: auto-update updated_at
-- ============================================
create or replace function public.update_updated_at()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

create trigger trg_profiles_updated_at
  before update on public.profiles
  for each row execute function public.update_updated_at();

create trigger trg_products_updated_at
  before update on public.products
  for each row execute function public.update_updated_at();

create trigger trg_orders_updated_at
  before update on public.orders
  for each row execute function public.update_updated_at();

create trigger trg_repairs_updated_at
  before update on public.repairs
  for each row execute function public.update_updated_at();

create trigger trg_batteries_updated_at
  before update on public.batteries
  for each row execute function public.update_updated_at();
