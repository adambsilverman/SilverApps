#!/bin/bash
# For a second Mac (e.g. the MacBook Air): run once after copying SilverApps to this Mac with
#   git clone https://github.com/adambsilverman/SilverApps.git ~/Documents/"GitHub Sync"/SilverApps
# It puts sync.sh beside SilverApps (the editor publishes with it), checks this Mac can publish to GitHub,
# then installs the Page Editor (http://localhost:8800/edit). Each time you apply a change, the editor
# first pulls the latest from GitHub, so the iMac and this Mac stay in step.
cd "$(dirname "$0")" || exit 1
HERE="$(pwd)"; PARENT="$(dirname "$HERE")"
[ -f "$PARENT/sync.sh" ] || { cp build/editor/sync.sh "$PARENT/sync.sh"; chmod +x "$PARENT/sync.sh"; echo "✓ Added sync.sh to $PARENT"; }
git config pull.rebase true
echo "Checking that this Mac can publish to GitHub…"
if git push --dry-run -q 2>/dev/null; then
  echo "✓ Publishing works."
else
  echo
  echo "This Mac isn't signed in to GitHub yet, so the editor could save and rebuild but not publish."
  if command -v gh >/dev/null; then
    echo "Signing in with GitHub CLI (choose GitHub.com › HTTPS › Login with a web browser):"
    gh auth login -h github.com -p https -w && gh auth setup-git && git push --dry-run -q && echo "✓ Publishing works."
  else
    echo "Sign in once now: Terminal will ask for your GitHub username, then a password —"
    echo "for the password paste a token from https://github.com/settings/tokens (classic, 'repo' box ticked)."
    echo "macOS keeps it in your Keychain, so you won't be asked again."
    git config --global credential.helper osxkeychain
    git push --dry-run && echo "✓ Publishing works."
  fi
fi
echo
bash "$HERE/Install Page Editor.command"
