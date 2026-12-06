-- DesignVault — modelo inicial (rascunho da Fase 5; ainda NÃO aplicado em nenhum banco)
-- Convenções: uuid como PK, timestamps em UTC, RLS ligada em todas as tabelas.

create extension if not exists pgcrypto;

-- ---------- tipos ----------
create type publish_status as enum ('draft', 'published', 'unpublished', 'backlog');
create type item_kind as enum ('template', 'component', 'prompt', 'custom_theme');
create type project_status as enum ('idea', 'planning', 'design', 'development', 'testing', 'published', 'archived');
create type roadmap_status as enum ('backlog', 'planned', 'in_progress', 'testing', 'released');
create type prompt_level as enum ('quick', 'detailed', 'engineering');
create type user_role as enum ('user', 'admin');

-- ---------- perfis ----------
create table profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  display_name text,
  role user_role not null default 'user',
  created_at timestamptz not null default now()
);

create or replace function is_admin() returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from profiles where id = auth.uid() and role = 'admin');
$$;

-- ---------- acervo ----------
create table categories (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  name text not null,
  kind text not null check (kind in ('category', 'visual_style', 'app_type')),
  sort int not null default 0
);

create table tags (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  name text not null
);

create table templates (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  name text not null,
  description text not null,
  category_id uuid references categories(id),
  app_types text[] not null default '{}',
  theme text not null check (theme in ('light', 'dark', 'both')),
  status publish_status not null default 'draft',
  current_version text not null default '1.0.0',
  license text not null default 'MIT',
  design_md text,
  prompt_md text,
  prompt_short text,
  popularity int not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index templates_status_idx on templates(status);
create index templates_category_idx on templates(category_id);

create table template_tags (
  template_id uuid references templates(id) on delete cascade,
  tag_id uuid references tags(id) on delete cascade,
  primary key (template_id, tag_id)
);

create table template_versions (
  id uuid primary key default gen_random_uuid(),
  template_id uuid not null references templates(id) on delete cascade,
  version text not null,
  notes text,
  snapshot jsonb not null,          -- metadata + tokens + prompt daquela versão
  created_at timestamptz not null default now(),
  unique (template_id, version)
);

create table design_tokens (
  template_id uuid primary key references templates(id) on delete cascade,
  tokens jsonb not null,            -- mesmo formato de content/templates/<slug>/tokens.json
  updated_at timestamptz not null default now()
);

create table template_references (
  id uuid primary key default gen_random_uuid(),
  template_id uuid not null references templates(id) on delete cascade,
  title text not null,
  url text,
  purpose text                       -- o que inspirou (sem assets de terceiros)
);

create table template_previews (
  id uuid primary key default gen_random_uuid(),
  template_id uuid not null references templates(id) on delete cascade,
  variant text not null check (variant in ('landing', 'dashboard', 'mobile')),
  path text not null,                -- caminho no Storage ou em /public/previews
  thumbnail_path text,
  unique (template_id, variant)
);

create table components (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  name text not null,
  category text not null,            -- buttons, cards, navigation, ...
  template_id uuid references templates(id) on delete set null,  -- null = componente base da biblioteca
  description text,
  code jsonb not null default '{}',  -- { react, tailwind, css }
  prompt text,
  status publish_status not null default 'draft',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index components_category_idx on components(category);

create table prompts (                -- Prompt Library (reutilizáveis, com variáveis)
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  title text not null,
  category text not null,
  body text not null,
  variables jsonb not null default '[]',
  template_id uuid references templates(id) on delete set null,
  status publish_status not null default 'draft',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- ---------- espaço do usuário ----------
create table favorites (
  user_id uuid not null references auth.users(id) on delete cascade,
  item_kind item_kind not null,
  item_id uuid not null,
  created_at timestamptz not null default now(),
  primary key (user_id, item_kind, item_id)
);

create table collections (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  name text not null,
  description text,
  created_at timestamptz not null default now()
);
create index collections_user_idx on collections(user_id);

create table collection_items (
  id uuid primary key default gen_random_uuid(),
  collection_id uuid not null references collections(id) on delete cascade,
  item_kind item_kind not null,
  item_id uuid not null,
  note text,                          -- anotações do usuário
  added_at timestamptz not null default now(),
  unique (collection_id, item_kind, item_id)
);

create table custom_themes (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  base_template_id uuid references templates(id) on delete set null,
  base_version text,
  name text not null,
  overrides jsonb not null default '{}',  -- só os tokens alterados
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table projects (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  name text not null,
  description text,
  goal text,
  template_id uuid references templates(id) on delete set null,
  template_version text,
  custom_theme_id uuid references custom_themes(id) on delete set null,
  stack jsonb not null default '{}',
  status project_status not null default 'idea',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index projects_user_idx on projects(user_id);

create table project_references (
  id uuid primary key default gen_random_uuid(),
  project_id uuid not null references projects(id) on delete cascade,
  kind text not null check (kind in ('url', 'image', 'template', 'component', 'design_md', 'tokens', 'text')),
  value text not null,                -- URL, caminho no Storage, id ou texto
  purpose text                        -- "usar a navegação do Linear"
);

create table project_components (
  project_id uuid references projects(id) on delete cascade,
  component_id uuid references components(id) on delete cascade,
  primary key (project_id, component_id)
);

create table project_documents (
  id uuid primary key default gen_random_uuid(),
  project_id uuid not null references projects(id) on delete cascade,
  filename text not null check (filename in ('PROMPT.md', 'DESIGN.md', 'CLAUDE.md', 'AGENTS.md', 'PRD.md', 'ROADMAP.md', 'tokens.json', 'theme.css')),
  content text not null,
  updated_at timestamptz not null default now(),
  unique (project_id, filename)
);

create table prompt_configurations (   -- entradas do Builder
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  project_id uuid references projects(id) on delete set null,
  config jsonb not null,
  created_at timestamptz not null default now()
);

create table prompt_generations (      -- prompts gerados/salvos
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  configuration_id uuid references prompt_configurations(id) on delete set null,
  project_id uuid references projects(id) on delete set null,
  template_id uuid references templates(id) on delete set null,
  template_version text not null,
  level prompt_level not null,
  title text,
  created_at timestamptz not null default now()
);
create index prompt_generations_user_idx on prompt_generations(user_id);

create table prompt_versions (
  id uuid primary key default gen_random_uuid(),
  generation_id uuid not null references prompt_generations(id) on delete cascade,
  version int not null,
  body text not null,
  edited boolean not null default false,
  created_at timestamptz not null default now(),
  unique (generation_id, version)
);

-- ---------- roadmap ----------
create table roadmap_versions (
  id text primary key,                 -- 'v1' ... 'v6'
  title text not null,
  goal text not null,
  sort int not null
);

create table roadmap_features (
  id uuid primary key default gen_random_uuid(),
  version_id text not null references roadmap_versions(id),
  module text not null,
  title text not null,
  detail text,
  status roadmap_status not null default 'backlog',
  updated_at timestamptz not null default now()
);
create index roadmap_features_version_idx on roadmap_features(version_id);

create table changelog_entries (
  id uuid primary key default gen_random_uuid(),
  version_id text references roadmap_versions(id),
  released_on date not null,
  title text not null,
  body text
);

-- ---------- RLS ----------
alter table profiles enable row level security;
alter table categories enable row level security;
alter table tags enable row level security;
alter table templates enable row level security;
alter table template_tags enable row level security;
alter table template_versions enable row level security;
alter table design_tokens enable row level security;
alter table template_references enable row level security;
alter table template_previews enable row level security;
alter table components enable row level security;
alter table prompts enable row level security;
alter table favorites enable row level security;
alter table collections enable row level security;
alter table collection_items enable row level security;
alter table custom_themes enable row level security;
alter table projects enable row level security;
alter table project_references enable row level security;
alter table project_components enable row level security;
alter table project_documents enable row level security;
alter table prompt_configurations enable row level security;
alter table prompt_generations enable row level security;
alter table prompt_versions enable row level security;
alter table roadmap_versions enable row level security;
alter table roadmap_features enable row level security;
alter table changelog_entries enable row level security;

-- perfil: cada um vê e edita o seu; papel só muda pelo admin
create policy profiles_self_read on profiles for select using (id = auth.uid() or is_admin());
create policy profiles_self_update on profiles for update using (id = auth.uid())
  with check (id = auth.uid() and role = (select role from profiles p where p.id = auth.uid()));
create policy profiles_admin_all on profiles for all using (is_admin()) with check (is_admin());

-- acervo: leitura pública só do publicado; escrita só admin
create policy templates_public_read on templates for select using (status = 'published' or is_admin());
create policy templates_admin_write on templates for all using (is_admin()) with check (is_admin());
create policy components_public_read on components for select using (status = 'published' or is_admin());
create policy components_admin_write on components for all using (is_admin()) with check (is_admin());
create policy prompts_public_read on prompts for select using (status = 'published' or is_admin());
create policy prompts_admin_write on prompts for all using (is_admin()) with check (is_admin());

create policy categories_read on categories for select using (true);
create policy categories_admin on categories for all using (is_admin()) with check (is_admin());
create policy tags_read on tags for select using (true);
create policy tags_admin on tags for all using (is_admin()) with check (is_admin());

-- tabelas filhas do template seguem o status do pai
create policy template_tags_read on template_tags for select
  using (exists (select 1 from templates t where t.id = template_id and (t.status = 'published' or is_admin())));
create policy template_tags_admin on template_tags for all using (is_admin()) with check (is_admin());
create policy template_versions_read on template_versions for select
  using (exists (select 1 from templates t where t.id = template_id and (t.status = 'published' or is_admin())));
create policy template_versions_admin on template_versions for all using (is_admin()) with check (is_admin());
create policy design_tokens_read on design_tokens for select
  using (exists (select 1 from templates t where t.id = template_id and (t.status = 'published' or is_admin())));
create policy design_tokens_admin on design_tokens for all using (is_admin()) with check (is_admin());
create policy template_references_read on template_references for select
  using (exists (select 1 from templates t where t.id = template_id and (t.status = 'published' or is_admin())));
create policy template_references_admin on template_references for all using (is_admin()) with check (is_admin());
create policy template_previews_read on template_previews for select
  using (exists (select 1 from templates t where t.id = template_id and (t.status = 'published' or is_admin())));
create policy template_previews_admin on template_previews for all using (is_admin()) with check (is_admin());

-- dados do usuário: só o dono
create policy favorites_owner on favorites for all using (user_id = auth.uid()) with check (user_id = auth.uid());
create policy collections_owner on collections for all using (user_id = auth.uid()) with check (user_id = auth.uid());
create policy collection_items_owner on collection_items for all
  using (exists (select 1 from collections c where c.id = collection_id and c.user_id = auth.uid()))
  with check (exists (select 1 from collections c where c.id = collection_id and c.user_id = auth.uid()));
create policy custom_themes_owner on custom_themes for all using (user_id = auth.uid()) with check (user_id = auth.uid());
create policy projects_owner on projects for all using (user_id = auth.uid()) with check (user_id = auth.uid());
create policy project_references_owner on project_references for all
  using (exists (select 1 from projects p where p.id = project_id and p.user_id = auth.uid()))
  with check (exists (select 1 from projects p where p.id = project_id and p.user_id = auth.uid()));
create policy project_components_owner on project_components for all
  using (exists (select 1 from projects p where p.id = project_id and p.user_id = auth.uid()))
  with check (exists (select 1 from projects p where p.id = project_id and p.user_id = auth.uid()));
create policy project_documents_owner on project_documents for all
  using (exists (select 1 from projects p where p.id = project_id and p.user_id = auth.uid()))
  with check (exists (select 1 from projects p where p.id = project_id and p.user_id = auth.uid()));
create policy prompt_configurations_owner on prompt_configurations for all using (user_id = auth.uid()) with check (user_id = auth.uid());
create policy prompt_generations_owner on prompt_generations for all using (user_id = auth.uid()) with check (user_id = auth.uid());
create policy prompt_versions_owner on prompt_versions for all
  using (exists (select 1 from prompt_generations g where g.id = generation_id and g.user_id = auth.uid()))
  with check (exists (select 1 from prompt_generations g where g.id = generation_id and g.user_id = auth.uid()));

-- roadmap: leitura pública, escrita admin
create policy roadmap_versions_read on roadmap_versions for select using (true);
create policy roadmap_versions_admin on roadmap_versions for all using (is_admin()) with check (is_admin());
create policy roadmap_features_read on roadmap_features for select using (true);
create policy roadmap_features_admin on roadmap_features for all using (is_admin()) with check (is_admin());
create policy changelog_read on changelog_entries for select using (true);
create policy changelog_admin on changelog_entries for all using (is_admin()) with check (is_admin());

-- updated_at automático
create or replace function touch_updated_at() returns trigger language plpgsql as $$
begin new.updated_at = now(); return new; end; $$;
create trigger templates_touch before update on templates for each row execute function touch_updated_at();
create trigger components_touch before update on components for each row execute function touch_updated_at();
create trigger prompts_touch before update on prompts for each row execute function touch_updated_at();
create trigger custom_themes_touch before update on custom_themes for each row execute function touch_updated_at();
create trigger projects_touch before update on projects for each row execute function touch_updated_at();
