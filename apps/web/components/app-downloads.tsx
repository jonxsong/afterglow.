import { Laptop, Smartphone } from "lucide-react";
import { useLocale } from "@/components/locale-provider";

const appStoreUrl = "https://apps.apple.com/us/app/id6836620328";

const platforms = [
  {
    icon: Smartphone,
    href: appStoreUrl,
    storefront: "App Store",
    lead: "downloadIphoneBadge",
    label: "downloadIphoneApp",
  },
  {
    icon: Laptop,
    href: `${appStoreUrl}?platform=mac`,
    storefront: "Mac App Store",
    lead: "downloadMacBadge",
    label: "downloadMacApp",
  },
] as const;

export function AppDownloads() {
  const { t } = useLocale();

  return (
    <div className="app-downloads" role="group" aria-label={t("nativeAppDownloads")}>
      {platforms.map(({ icon: Icon, href, storefront, lead, label }) => (
        <a key={href} className="app-download-link" href={href} aria-label={t(label)}>
          <Icon size={23} strokeWidth={1.6} aria-hidden="true" />
          <span className="app-download-copy">
            <span>{t(lead)}</span>
            <strong>{storefront}</strong>
          </span>
        </a>
      ))}
    </div>
  );
}
