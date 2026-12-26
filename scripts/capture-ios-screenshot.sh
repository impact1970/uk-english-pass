#!/usr/bin/env bash
set -euo pipefail

runtime=$(xcrun simctl list runtimes available -j | jq -r '[.runtimes[] | select(.isAvailable and (.identifier | contains(".iOS-")))] | last | .identifier // empty')
[[ -n "$runtime" ]]
device=$(xcrun simctl create "UK English Pass" com.apple.CoreSimulator.SimDeviceType.iPhone-17-Pro "$runtime")
trap 'xcrun simctl shutdown "$device" || true; xcrun simctl delete "$device" || true' EXIT
xcrun simctl boot "$device"

xcodebuild -project ios/App/App.xcodeproj -scheme App -configuration Release \
  -sdk iphonesimulator -destination "id=$device" -derivedDataPath build/simulator \
  CODE_SIGNING_ALLOWED=NO build -quiet

xcrun simctl bootstatus "$device" -b
xcrun simctl status_bar "$device" override --time '9:41' \
  --dataNetwork wifi --wifiMode active --wifiBars 3 --cellularMode active \
  --cellularBars 4 --batteryState discharging --batteryLevel 100
xcrun simctl install "$device" build/simulator/Build/Products/Release-iphonesimulator/App.app
xcrun simctl launch "$device" com.nelnel.ukenglishpass
sleep 8
mkdir -p screenshots
xcrun simctl io "$device" screenshot screenshots/01-UK-English-Pass.png
sips -g pixelWidth -g pixelHeight screenshots/01-UK-English-Pass.png
