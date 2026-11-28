const base = import.meta.env.BASE_URL;

export const withBase = (path: string): string => {
  if (!path.startsWith('/')) return path;
  return `${base.replace(/\/$/, '')}${path}`;
};
