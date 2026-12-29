# TimeMasterhk iOS App

Capacitor project wrapping the TimeMasterhk web app (www/index.html) as a native iOS app for App Store submission.

## Requirements
- Mac with Xcode (latest)
- Node.js 18+
- Apple Developer Program membership (US$99/year) for TestFlight/App Store

## Build steps (on Mac)
```bash
cd timemasterhk-ios
npm install
npx cap add ios
npx cap sync ios
npx cap open ios
```
In Xcode:
1. Select target App > Signing & Capabilities > choose your Team.
2. Bundle Identifier: hk.timemasterhk.app (change if taken).
3. Set app icon (1024x1024 PNG, no transparency) in Assets.xcassets.
4. Run on simulator/device to test live transport data.
5. Product > Archive > Distribute App > App Store Connect.

## App Store listing draft
- Name: TimeMasterhk
- Subtitle: 出門時間＋香港交通實況
- Category: Travel / Utilities
- Description: 計算出門時間，查九巴、城巴、港鐵、輕鐵、綠色小巴、電車、渡輪實時到站同車費。
- Keywords: 香港交通,九巴,港鐵,巴士到站,出門時間,TimeMasterhk
- Privacy: App does not collect personal data; live times fetched from public transport operator APIs. Privacy policy URL required by Apple - host a simple page (e.g. GitHub Pages /privacy.html).

## Notes
- Live data needs internet; APIs are public operator endpoints.
- Update www/index.html from the web version, then run `npx cap sync ios` before each release.
- Apple review guideline 4.2: app must offer native value beyond a website. Consider adding native features before submission: local notifications for departure reminders, home-screen widget, Siri shortcuts, location-based nearest stop.
