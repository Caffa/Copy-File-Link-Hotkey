#!/bin/sh
# Cut a release: bump the patch version, commit, tag, push.
# GitHub Actions (.github/workflows/release.yml) then builds main.js from the tag,
# attests the assets and creates a DRAFT release (main.js, manifest.json, styles.css).
# Never build or upload release assets locally: the release must come from the CI run.
set -eu
cd "$(dirname "$0")"

BRANCH="$(git rev-parse --abbrev-ref HEAD)"
[ "$BRANCH" = "master" ] || { echo "Must run on master (currently on $BRANCH)." >&2
	exit 1
}

if [ -n "$(git status --porcelain --untracked-files=no)" ]; then
	echo "Tracked files have uncommitted changes; commit or stash them first." >&2
	exit 1
fi

LASTCOMMIT=$(git log -1 --pretty=%s)

# Bumps package.json + package-lock.json, then runs the `version` lifecycle hook
# (version-bump.mjs) to bump manifest.json and add the version to versions.json.
npm version patch --no-git-tag-version

VERSION=$(node -p "require('./package.json').version")

git add package.json package-lock.json manifest.json versions.json
git commit -m "Release version $VERSION, $LASTCOMMIT"
git push origin master
git tag "$VERSION"
git push --atomic origin master "$VERSION"

echo "Pushed master and tag $VERSION."
echo "Watch:    gh run list -R Caffa/Copy-File-Link-Hotkey --workflow release.yml --limit 1"
echo "Publish:  gh release edit $VERSION --draft=false -R Caffa/Copy-File-Link-Hotkey"
