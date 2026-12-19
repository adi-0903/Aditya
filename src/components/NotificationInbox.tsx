"use client";

import { Inbox } from "@novu/react";
import { inboxDarkTheme } from "@novu/react/themes";
import { useTheme } from "@/components/providers/ThemeProvider";

export function NotificationInbox() {
  const { theme } = useTheme();
  const applicationIdentifier =
    process.env.NEXT_PUBLIC_NOVU_APPLICATION_IDENTIFIER;

  if (!applicationIdentifier) {
    return null;
  }

  const isDark = theme === "dark";

  return (
    <Inbox
      applicationIdentifier={applicationIdentifier}
      tokenEndpoint="/api/novu-token"
      placement="bottom-end"
      placementOffset={8}
      appearance={{
        baseTheme: isDark ? inboxDarkTheme : undefined,
        variables: isDark
          ? {
              colorPrimary: "#ff5c28",
              colorPrimaryForeground: "#09090b",
              colorSecondary: "#111114",
              colorSecondaryForeground: "#f4f3ef",
              colorCounter: "#ff5c28",
              colorCounterForeground: "#09090b",
              colorBackground: "#09090b",
              colorForeground: "#f4f3ef",
              colorNeutral: "rgba(244, 243, 239, 0.11)",
              colorRing: "#ff5c28",
              fontSize: "14px",
            }
          : {
              colorPrimary: "#d94814",
              colorPrimaryForeground: "#ffffff",
              colorSecondary: "#ece9e1",
              colorSecondaryForeground: "#111113",
              colorCounter: "#d94814",
              colorCounterForeground: "#ffffff",
              colorBackground: "#f6f4ef",
              colorForeground: "#111113",
              colorNeutral: "rgba(17, 17, 19, 0.12)",
              colorRing: "#d94814",
              fontSize: "14px",
            },
        elements: {
          bellIcon: {
            color: isDark ? "#f4f3ef" : "#111113",
          },
          bellContainer: {
            border: isDark
              ? "1px solid rgba(244, 243, 239, 0.11)"
              : "1px solid rgba(17, 17, 19, 0.12)",
            backgroundColor: isDark ? "#111114" : "#ece9e1",
          },
        },
      }}
    />
  );
}

export default NotificationInbox;
