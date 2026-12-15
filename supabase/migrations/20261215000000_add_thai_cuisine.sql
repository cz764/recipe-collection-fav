-- Keep the database vocabulary aligned with src/constants/recipe.ts.
alter type public.cuisine_type add value if not exists 'thai';
