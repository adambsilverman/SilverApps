#!/bin/bash
# Double-click once. Keeps the SilverApps Page Editor running on this Mac (it starts again at login),
# then opens it:  http://localhost:8800/edit   ← bookmark that page (⌘D).
# The page shows a SilverApps page on top and its text, ready to edit, below. APPLY CHANGES writes
# the change into the source files, rebuilds the site and (if ticked) publishes it to GitHub.
# Only this Mac can open it. To turn it off:  ./"Install Page Editor.command" --remove
cd "$(dirname "$0")" || exit 1
ROOT="$(pwd)"
LABEL="com.adamsilverman.silverapps-editor"
PLIST="$HOME/Library/LaunchAgents/$LABEL.plist"
LOG="$HOME/Library/Logs/SilverApps-editor.log"
URL="http://localhost:8800/edit"

launchctl bootout "gui/$(id -u)/$LABEL" 2>/dev/null
if [ "$1" = "--remove" ]; then rm -f "$PLIST"; echo "The Page Editor is off."; exit 0; fi

PY="$(command -v python3)"
[ -n "$PY" ] || { echo "python3 wasn't found. Install Apple's command line tools (xcode-select --install) and try again."; exit 1; }
mkdir -p "$HOME/Library/LaunchAgents" "$HOME/Library/Logs"
cat > "$PLIST" <<PLIST
<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">
<plist version="1.0">
<dict>
  <key>Label</key><string>$LABEL</string>
  <key>ProgramArguments</key><array><string>/bin/bash</string><string>-c</string>
    <string>cd "$ROOT" &amp;&amp; "$PY" build/editor/server.py 8800 --fixed-port --no-open --service</string></array>
  <key>EnvironmentVariables</key><dict><key>PATH</key><string>/opt/homebrew/bin:/usr/local/bin:/usr/bin:/bin:/usr/sbin:/sbin</string></dict>
  <key>RunAtLoad</key><true/>
  <key>KeepAlive</key><dict><key>SuccessfulExit</key><false/></dict>
  <key>StandardOutPath</key><string>$LOG</string>
  <key>StandardErrorPath</key><string>$LOG</string>
</dict>
</plist>
PLIST
: > "$LOG"
launchctl bootstrap "gui/$(id -u)" "$PLIST" || { echo "Couldn't start it (see $LOG)."; exit 1; }
for i in $(seq 1 20); do curl -fs "http://localhost:8800/__edit/status" >/dev/null && break; sleep 0.5; done
if grep -q "Operation not permitted" "$LOG"; then
  echo "⚠ macOS blocked the editor from reading Documents."
  echo "In the window that opens: click +, press Cmd-Shift-G, type /bin/bash, click Open, turn it on, then double-click this file again."
  open "x-apple.systempreferences:com.apple.preference.security?Privacy_AllFiles"; exit 1
fi
if curl -fs "http://localhost:8800/__edit/status" >/dev/null; then
  echo "✓ The SilverApps Page Editor is running and will start again whenever you log in."
  echo "  Opening $URL — bookmark it (⌘D)."
  open "$URL"
else
  echo "It didn't start. Last lines of $LOG:"; tail -15 "$LOG"
fi
