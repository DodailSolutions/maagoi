import type { Access } from "payload";

export type UserRole = "admin" | "editor" | "crm_manager" | "seo_manager";

function getRole(user: unknown): UserRole | undefined {
  if (user && typeof user === "object" && "role" in user) {
    return (user as { role?: UserRole }).role;
  }
  return undefined;
}

export const isAuthenticated: Access = ({ req }) => Boolean(req.user);

export const isAdmin: Access = ({ req }) => getRole(req.user) === "admin";

export const isAdminOrSelf: Access = ({ req }) => {
  if (!req.user) return false;
  if (getRole(req.user) === "admin") return true;
  return { id: { equals: req.user.id } };
};

export const isAdminOrEditor: Access = ({ req }) => {
  const role = getRole(req.user);
  return role === "admin" || role === "editor";
};

export const isAdminOrCrm: Access = ({ req }) => {
  const role = getRole(req.user);
  return role === "admin" || role === "crm_manager";
};

export const isAdminOrSeo: Access = ({ req }) => {
  const role = getRole(req.user);
  return role === "admin" || role === "seo_manager";
};
