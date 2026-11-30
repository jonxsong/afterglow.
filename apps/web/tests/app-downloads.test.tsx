import { cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { AppDownloads } from "@/components/app-downloads";
import { LanguageToggle, LocaleProvider } from "@/components/locale-provider";

function renderDownloads() {
  render(<LocaleProvider><LanguageToggle /><AppDownloads /></LocaleProvider>);
}

describe("AppDownloads", () => {
  beforeEach(() => window.localStorage.clear());
  afterEach(cleanup);

  it("links each visible download badge to the right platform", () => {
    renderDownloads();

    const downloads = within(screen.getByRole("group", { name: "Afterglow for iPhone and Mac" }));
    const iphone = downloads.getByRole("link", { name: "Download Afterglow for iPhone on the App Store" });
    const mac = downloads.getByRole("link", { name: "Download Afterglow on the Mac App Store" });

    expect(iphone).toHaveTextContent("Download for iPhone");
    expect(iphone).toHaveAttribute("href", "https://apps.apple.com/us/app/id6836620328");
    expect(mac).toHaveTextContent("Mac App Store");
    expect(mac).toHaveAttribute("href", "https://apps.apple.com/us/app/id6836620328?platform=mac");
  });

  it("localizes the download badges when the language changes", () => {
    renderDownloads();
    fireEvent.click(screen.getByRole("button", { name: "中文" }));

    expect(screen.getByRole("link", { name: "在 App Store 下载 Afterglow 的 iPhone 版" }))
      .toHaveTextContent("下载 iPhone 版");
    expect(screen.getByRole("link", { name: "在 Mac App Store 下载 Afterglow" }))
      .toHaveTextContent("下载 Mac 版");
  });
});
