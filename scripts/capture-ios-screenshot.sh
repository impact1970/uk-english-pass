#!/usr/bin/env bash
set -euo pipefail

device=$(xcrun simctl list devices available -j | jq -r '
  [.devices | to_entries[] | select(.key | contains(".iOS-")) | .value[]
    | select(.isAvailable and (.name == "iPhone 17 Pro" or .name == "iPhone 16 Pro"))]
  | sort_by(.name) | last | .udid // empty')
[[ -n "$device" ]]
trap 'xcrun simctl shutdown "$device" || true' EXIT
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
