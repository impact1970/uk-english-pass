# UK English Pass iPhone 上架

- App 名稱：UK English Pass
- Bundle ID：`com.nelnel.ukenglishpass`
- SKU：`UK-ENGLISH-PASS-IOS`
- 首個版本：`1.0.0`
- 主要語言：繁體中文
- 類別：教育
- 私隱政策及支援入口：https://impact1970.github.io/uk-english-pass/legal/ios-privacy.html

## 建置及上傳

1. 在 Apple Developer 註冊上述 Bundle ID，在 App Store Connect 建立 iOS App。首版計劃一次性付費時，在「價格與供應狀況」設定售價，並確認付費 App 協議、銀行及稅務資料已生效。
2. 在日語初芽使用的 Codemagic 團隊加入 `impact1970/uk-english-pass`。選擇 `ios-app-store`，使用團隊現有名稱為 `codemagic` 的 App Store Connect 整合，為新 Bundle ID 加入 App Store 發行設定檔。
3. 執行建置。Codemagic 會打包題庫及錄音、簽署 IPA，然後上傳至 App Store Connect。首次在 iPhone 確認飛行模式下能播放、答題、查看解釋，並在重開後保留進度。
4. 在 App Store Connect 選取已處理的 Build，填寫私隱、年齡分級、內容權利及聯絡資料，加入實際 iPhone 截圖，再提交 App Review。

如已有 Mac，可用 Node 24 和 Xcode 26 或更新版本執行 `pnpm install --frozen-lockfile` 及 `pnpm ios:sync`。開啟 `ios/App/App.xcodeproj`，選擇 Apple Developer Team，再用 **Product → Archive → Distribute App → App Store Connect** 上傳。

## 商店描述

UK English Pass 為香港學習者提供 1,200 題英式英語聆聽練習，分為 CEFR B1 及 B2。400 篇原創對話附英式語音、逐題繁體中文解釋和文字稿。可調整播放速度、重溫錯題及記錄學習進度。題庫和錄音已包含在 App 內，可離線使用。

## App Review Notes

No login is required. The app bundles 400 listening lessons, their recordings, and 1,200 interactive questions. To try it offline, enable Airplane Mode, open a lesson, play its recording, and answer a question to see the explanation. Answers and progress are stored on the device. This is an independent CEFR-level learning tool.
