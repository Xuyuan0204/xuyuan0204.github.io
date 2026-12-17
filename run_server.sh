#!/bin/sh
# Preview the site at http://127.0.0.1:4000 (rebuilds on save).
# The github-pages gems need a newer Ruby than the one macOS ships,
# so prefer Homebrew's Ruby 3.3 when it is installed.
if [ -d /opt/homebrew/opt/ruby@3.3/bin ]; then
  PATH="/opt/homebrew/opt/ruby@3.3/bin:$PATH"
fi
export PAGES_REPO_NWO="Xuyuan0204/xuyuan0204.github.io"
export PAGES_DISABLE_NETWORK=1
exec bundle exec jekyll serve --livereload "$@"
