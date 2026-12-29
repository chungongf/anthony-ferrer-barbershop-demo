export const BASE_PATH = "/anthony-ferrer-barbershop-demo";

export function withBasePath(path: string): string {
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return `${BASE_PATH}${normalized}`;
}
