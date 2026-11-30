"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";

export type Locale = "en" | "zh";

const copy = {
  en: {
    home: "Afterglow home", navigation: "Main navigation", explore: "Explore", about: "About", openMenu: "Open menu",
    language: "Language", english: "English", chinese: "中文", heroEyebrow: "SUNSET COLOR FORECAST",
    heroLineOne: "View the", heroLineTwo: "golden hour.", heroDescription: "Find out what colors tonight’s sunset might bring and when to step outside to see them.",
    heroCta: "See tonight’s sky", examplePalette: "Sample palette", heroColors: "Peach · Rose · Lavender",
    nativeAppDownloads: "Afterglow for iPhone and Mac", downloadIphoneBadge: "Download for iPhone", downloadMacBadge: "Download on the",
    downloadIphoneApp: "Download Afterglow for iPhone on the App Store", downloadMacApp: "Download Afterglow on the Mac App Store",
    howItWorks: "HOW IT WORKS", aboutLeadOne: "Weather tells you if it will rain.", aboutLeadTwo: "Afterglow tells you to look up.",
    aboutBodyOne: "We translate cloud layers, moisture, visibility, precipitation, forecast uncertainty, and the sun’s position into a simple color outlook.",
    aboutBodyTwo: "It is a scientifically grounded interpretation—not a promise. The atmosphere keeps some mystery for itself.",
    stepOneTitle: "Read the atmosphere", stepOneBody: "Live weather forecasts reveal the cloud structure and clarity around sunset.",
    stepTwoTitle: "Follow the light", stepTwoBody: "Solar geometry shows how evening light will meet those atmospheric layers.",
    stepThreeTitle: "Learn from the sky", stepThreeBody: "Observed sunset photos help measure where the color forecast was right—or beautifully wrong.",
    footerTagline: "View the golden hour.", footerDisclaimer: "Forecasts are atmospheric interpretations, not safety-critical weather advice.",
    tonightForecast: "TONIGHT’S FORECAST", loading: "Reading the evening atmosphere…", errorEyebrow: "THE SKY WENT QUIET",
    errorTitle: "We couldn’t read this evening yet.", tryAgain: "Try again", sunset: "Sunset", predictedColors: "Predicted colors",
    exploreEvening: "Explore the evening", beforeSunset: "before sunset", afterSunset: "after sunset",
    timelineNote: "A visual interpretation around sunset; forecast colors and conditions are for the sunset hour.",
    playEvening: "Play evening", pauseEvening: "Pause", cachedForecast: "Showing the last forecast retrieved today at",
    sampleSky: "Sample sunset", previewTitle: "Explore a sample sunset",
    backToForecast: "Back to tonight’s forecast",
    previewNote: "Live weather is temporarily unavailable for this location. Try the sunset timeline while you wait.",
    sampleTimelineNote: "Illustrated example with sample times and colors.",
    vibrancy: "Vibrancy", exceptional: "Exceptional", beautiful: "Beautiful", gentle: "Gentle", subtle: "Subtle",
    confidence: "forecast confidence", bestTime: "Best time to step outside", cloudCover: "Cloud cover", highCloud: "high cloud",
    humidity: "Humidity", rainChance: "chance of rain", visibility: "Visibility", sunsetHour: "At the sunset hour",
    weatherData: "Weather data from", backupWeatherNote: "Backup forecast using 3-hour data", weatherFieldUnavailable: "Data unavailable", rainChanceUnavailable: "Rain chance unavailable",
    heuristic: "Heuristic forecast", method: "Based on live weather data and solar geometry—not a photograph or trained-ML claim.",
    weekAhead: "THE WEEK AHEAD", weekTitle: "The evenings ahead, at a glance.", weekNote: "Confidence naturally decreases farther into the forecast.",
    tonight: "Tonight", best: "BEST", closeLoop: "CLOSE THE LOOP", verifyTitle: "What did the sky actually do?",
    verifyBody: "Upload tonight’s sunset to compare its colors with the forecast. Color comparison runs privately in your browser; an optional AI reading sends a reduced copy only when you choose it.",
    readingColors: "Reading the colors…", choosePhoto: "Choose a sunset photo", photoRequirements: "JPEG, PNG or WebP · 10 MB max",
    comparison: "Forecast comparison", paletteSimilarity: "palette similarity", meanDifference: "Mean color difference", forecast: "FORECAST", observed: "OBSERVED",
    changeLocation: "Change location", chooseLocation: "Choose a location", closeLocation: "Close location search", findSky: "FIND YOUR SKY",
    shareForecast: "Share forecast", forecastLinkCopied: "Link copied", copyForecastLink: "Copy this forecast link",
    watchWhere: "Where will you watch?", searchRegion: "Search city or region", cityRegion: "City or region", currentLocation: "Use my current location",
    unavailableLocation: "Location is not available in this browser.", findingHorizon: "Finding your horizon…",
    permissionDenied: "Permission was not granted. You can still search for a city.", currentLocationName: "Current location",
    searchingMap: "Looking across the map…", recent: "RECENT", forecastInterpretation: "Forecast interpretation",
    noCities: "No matching city. Try a nearby city or use your current location.", cityIndexCredit: "City index adapted from",
    paletteLabel: "Palette", scoreLabel: "Vibrancy score", outOf: "out of 100", locationSearchUnavailable: "Location search is temporarily unavailable.",
    forecastUnavailable: "The atmosphere is temporarily out of reach.", moveToExplore: "Move to explore", uploadTooLarge: "Image exceeds the 10 MB upload limit.",
    uploadType: "Upload a JPEG, PNG, or WebP image.", imageUnreadable: "This browser could not read the image.", serviceUnavailable: "Afterglow could not reach the forecast service.",
    aiEyebrow: "AI SKY READING", aiTitle: "There’s more in this sky.", aiDisclosure: "A reduced copy will be sent to OpenAI for analysis. Afterglow does not store the image.",
    aiButton: "Read this sky with AI", aiReading: "Reading the atmosphere…", aiError: "The AI sky reading is temporarily unavailable. Please try again.",
    aiPowered: "AI INTERPRETATION", aiMatchScore: "forecast match", aiColorStory: "COLOR STORY", aiAtmosphereStory: "ATMOSPHERE", aiForecastMatch: "FORECAST VS. REALITY", aiPhotoTip: "FOR YOUR NEXT SHOT",
  },
  zh: {
    home: "Afterglow 首页", navigation: "主导航", explore: "探索", about: "关于", openMenu: "打开菜单",
    language: "语言", english: "English", chinese: "中文", heroEyebrow: "晚霞色彩预报",
    heroLineOne: "欣赏", heroLineTwo: "黄金时刻。", heroDescription: "看看今晚的晚霞可能呈现哪些色彩，以及何时出门最适合观赏。",
    heroCta: "查看今晚的天空", examplePalette: "示例色盘", heroColors: "桃色 · 玫瑰色 · 薰衣草紫",
    nativeAppDownloads: "Afterglow 的 iPhone 和 Mac 版", downloadIphoneBadge: "下载 iPhone 版", downloadMacBadge: "下载 Mac 版",
    downloadIphoneApp: "在 App Store 下载 Afterglow 的 iPhone 版", downloadMacApp: "在 Mac App Store 下载 Afterglow",
    howItWorks: "工作原理", aboutLeadOne: "天气预报告诉你会不会下雨。", aboutLeadTwo: "Afterglow 提醒你抬头看天。",
    aboutBodyOne: "我们将云层、湿度、能见度、降水、预报不确定性与太阳位置，转译成一目了然的晚霞色彩展望。",
    aboutBodyTwo: "这是有科学依据的解读，却不是承诺。大气永远为自己保留一点神秘。",
    stepOneTitle: "读懂大气", stepOneBody: "实时天气预报揭示日落前后的云层结构与天空通透度。",
    stepTwoTitle: "追随光线", stepTwoBody: "太阳几何关系告诉我们，暮光将如何穿过不同的大气层。",
    stepThreeTitle: "向天空学习", stepThreeBody: "真实的晚霞照片帮助我们了解色彩预报何时准确，又何时美丽地出乎意料。",
    footerTagline: "欣赏黄金时刻。", footerDisclaimer: "本预报是对大气的色彩解读，不能替代关键天气与安全信息。",
    tonightForecast: "今晚预报", loading: "正在读取傍晚的大气…", errorEyebrow: "天空暂时沉默了",
    errorTitle: "暂时无法读取今晚的天空。", tryAgain: "重试", sunset: "日落", predictedColors: "预测色彩",
    exploreEvening: "探索傍晚时光", beforeSunset: "日落前", afterSunset: "日落后",
    timelineNote: "日落前后的天空示意；预测色彩与天气数据对应日落时刻。",
    playEvening: "播放日落", pauseEvening: "暂停", cachedForecast: "正在显示今天获取的最近一次预报，更新时间为",
    sampleSky: "日落示例", previewTitle: "探索一场示例日落",
    backToForecast: "返回今晚预报",
    previewNote: "暂时无法获取此地点的实时天气。等待期间，你可以试用日落时间轴。",
    sampleTimelineNote: "此示意图使用示例时间与色彩。",
    vibrancy: "绚丽指数", exceptional: "惊艳", beautiful: "绚丽", gentle: "柔和", subtle: "淡雅",
    confidence: "预报可信度", bestTime: "最佳观赏时间", cloudCover: "云量", highCloud: "高云",
    humidity: "湿度", rainChance: "降雨概率", visibility: "能见度", sunsetHour: "日落时刻",
    weatherData: "天气数据来源", backupWeatherNote: "备用预报，每 3 小时更新一个预测时点", weatherFieldUnavailable: "暂无数据", rainChanceUnavailable: "暂无降雨概率",
    heuristic: "启发式预报", method: "基于实时天气数据与太阳几何关系，并非照片或训练型机器学习结论。",
    weekAhead: "未来一周", weekTitle: "接下来的傍晚，一眼看尽。", weekNote: "日期越远，预报可信度会自然降低。",
    tonight: "今晚", best: "最佳", closeLoop: "让预报形成闭环", verifyTitle: "今晚的天空，究竟如何？",
    verifyBody: "上传今晚的晚霞照片，与预报色彩进行比较。色彩对比完全在浏览器内完成；只有在你主动选择 AI 解读时，才会发送缩小后的图片副本。",
    readingColors: "正在读取色彩…", choosePhoto: "选择晚霞照片", photoRequirements: "JPEG、PNG 或 WebP · 最大 10 MB",
    comparison: "预报对比", paletteSimilarity: "色盘相似度", meanDifference: "平均色差", forecast: "预报", observed: "实景",
    changeLocation: "更改地点", chooseLocation: "选择地点", closeLocation: "关闭地点搜索", findSky: "寻找你的天空",
    shareForecast: "分享预报", forecastLinkCopied: "链接已复制", copyForecastLink: "复制此预报链接",
    watchWhere: "你会在哪里看晚霞？", searchRegion: "搜索城市或地区", cityRegion: "城市或地区", currentLocation: "使用我的当前位置",
    unavailableLocation: "此浏览器无法获取位置信息。", findingHorizon: "正在寻找你的地平线…",
    permissionDenied: "未获得定位权限，你仍可搜索城市。", currentLocationName: "当前位置",
    searchingMap: "正在搜索地图…", recent: "最近使用", forecastInterpretation: "晚霞预报示意图",
    noCities: "未找到匹配的城市。请尝试附近的城市，或使用当前位置。", cityIndexCredit: "城市索引改编自",
    paletteLabel: "色盘", scoreLabel: "绚丽指数", outOf: "满分 100", locationSearchUnavailable: "地点搜索暂时不可用。",
    forecastUnavailable: "暂时无法获取大气数据。", moveToExplore: "移动光标，探索天空", uploadTooLarge: "图片超过 10 MB 上传限制。",
    uploadType: "请上传 JPEG、PNG 或 WebP 图片。", imageUnreadable: "此浏览器无法读取这张图片。", serviceUnavailable: "Afterglow 暂时无法连接预报服务。",
    aiEyebrow: "AI 天空解读", aiTitle: "这片天空，还有更多故事。", aiDisclosure: "缩小后的图片副本将发送至 OpenAI 进行分析。Afterglow 不会存储图片。",
    aiButton: "让 AI 解读这片天空", aiReading: "正在解读大气…", aiError: "AI 天空解读暂时不可用，请稍后重试。",
    aiPowered: "AI 解读", aiMatchScore: "预报吻合度", aiColorStory: "色彩故事", aiAtmosphereStory: "大气解读", aiForecastMatch: "预报与实景", aiPhotoTip: "下次拍摄建议",
  },
} as const;

export type CopyKey = keyof typeof copy.en;
type LocaleContextValue = { locale: Locale; setLocale: (locale: Locale) => void; t: (key: CopyKey) => string };
const LocaleContext = createContext<LocaleContextValue | null>(null);

export function LocaleProvider({ children }: { children: React.ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>("en");
  useEffect(() => {
    const saved = window.localStorage.getItem("afterglow:locale");
    if (saved === "en" || saved === "zh") setLocaleState(saved);
  }, []);
  useEffect(() => {
    window.localStorage.setItem("afterglow:locale", locale);
    const title = locale === "zh" ? "Afterglow — 欣赏黄金时刻" : "Afterglow — View the golden hour";
    const syncDocument = () => {
      document.documentElement.lang = locale === "zh" ? "zh-CN" : "en";
      if (document.title !== title) document.title = title;
    };
    syncDocument();
    const timer = window.setTimeout(syncDocument, 250);
    return () => window.clearTimeout(timer);
  }, [locale]);
  const value = useMemo(() => ({ locale, setLocale: setLocaleState, t: (key: CopyKey) => copy[locale][key] }), [locale]);
  return <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>;
}

export function useLocale() {
  const context = useContext(LocaleContext);
  if (!context) throw new Error("useLocale must be used within LocaleProvider");
  return context;
}

export function LanguageToggle() {
  const { locale, setLocale, t } = useLocale();
  return (
    <div className="language-toggle" role="group" aria-label={t("language")}>
      <button className={locale === "en" ? "active" : ""} onClick={() => setLocale("en")} aria-pressed={locale === "en"}>EN</button>
      <span aria-hidden>/</span>
      <button className={locale === "zh" ? "active" : ""} onClick={() => setLocale("zh")} aria-pressed={locale === "zh"}>中文</button>
    </div>
  );
}
