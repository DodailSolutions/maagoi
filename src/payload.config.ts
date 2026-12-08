import path from "node:path";
import { fileURLToPath } from "node:url";
import { buildConfig } from "payload";
import { postgresAdapter } from "@payloadcms/db-postgres";
import { sqliteAdapter } from "@payloadcms/db-sqlite";
import { lexicalEditor } from "@payloadcms/richtext-lexical";
import sharp from "sharp";

import { Users } from "./collections/Users";
import { Media } from "./collections/Media";
import { Services } from "./collections/Services";
import { Portfolio } from "./collections/Portfolio";
import { Industries } from "./collections/Industries";
import { Insights } from "./collections/Insights";
import { Enquiries } from "./collections/Enquiries";
import { TeamMessages } from "./collections/TeamMessages";
import { ChatSessions } from "./collections/ChatSessions";

import { SiteSettings } from "./globals/SiteSettings";
import { HeaderGlobal } from "./globals/HeaderGlobal";
import { FooterGlobal } from "./globals/FooterGlobal";
import { HomepageGlobal } from "./globals/HomepageGlobal";
import { AboutPageGlobal } from "./globals/AboutPageGlobal";
import { HyderabadPageGlobal } from "./globals/HyderabadPageGlobal";
import { SocialIntegrations } from "./globals/SocialIntegrations";

const filename = fileURLToPath(import.meta.url);
const dirname = path.dirname(filename);

const dbUrl = process.env.DATABASE_URL || "file:./maagoi_cms.db";
const isPostgres = dbUrl.startsWith("postgres://") || dbUrl.startsWith("postgresql://");

export default buildConfig({
  admin: {
    user: Users.slug,
    avatar: {
      Component: "@/components/admin/Avatar#MaagoiAvatar",
    },
    components: {
      graphics: {
        Logo: "@/components/admin/Logo#MaagoiLogo",
        Icon: "@/components/admin/Icon#MaagoiIcon",
      },
      beforeDashboard: ["@/components/admin/BeforeDashboard#BeforeDashboard"],
      afterNavLinks: ["@/components/admin/AfterNavLinks#AfterNavLinks"],
    },
    importMap: {
      baseDir: path.resolve(dirname),
    },
    meta: {
      titleSuffix: "— Maagoi CMS",
    },
  },
  collections: [
    Users,
    Media,
    Services,
    Portfolio,
    Industries,
    Insights,
    Enquiries,
    TeamMessages,
    ChatSessions,
  ],
  globals: [
    SiteSettings,
    HeaderGlobal,
    FooterGlobal,
    HomepageGlobal,
    AboutPageGlobal,
    HyderabadPageGlobal,
    SocialIntegrations,
  ],
  editor: lexicalEditor(),
  secret: process.env.PAYLOAD_SECRET || "maagoi-local-dev-secret-change-me",
  typescript: {
    outputFile: path.resolve(dirname, "payload-types.ts"),
  },
  db: isPostgres
    ? postgresAdapter({
        push: process.env.PAYLOAD_DISABLE_PUSH !== "true",
        pool: {
          connectionString: dbUrl,
        },
      })
    : sqliteAdapter({
        push: process.env.PAYLOAD_DISABLE_PUSH !== "true",
        client: {
          url: dbUrl,
          ...(process.env.DATABASE_AUTH_TOKEN
            ? { authToken: process.env.DATABASE_AUTH_TOKEN }
            : {}),
        },
      }),
  sharp,
});
