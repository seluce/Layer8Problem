#!/usr/bin/env bash
# The identity check without a window: several headless browsers share the
# cases (run.html?part=k/n), on the graphics card where there is one. A hidden
# browser pane throttles the page until the run hangs; this does not.
#
#   tools/identity/headless.sh [parts] [quick]     parts defaults to 4
#
# GPU=nvidia (default where the driver is there), amd or cpu picks the device;
# measured on the 15 quick cases: cpu 292 s, amd 135 s, nvidia 105 s.
# Needs the dev server on port 5199 (pixel-mockup), or IDENTITY_URL.
# Exit 1 on any difference, or on a part that did not finish.
set -u
parts=${1:-4}
query=px; [ "${2:-}" = quick ] && query='quick&px'
url=${IDENTITY_URL:-http://localhost:5199/tools/identity/run.html}
browser=${CHROMIUM:-chromium}
nvidia=/usr/share/glvnd/egl_vendor.d/10_nvidia.json
gpu=${GPU:-$([ -e "$nvidia" ] && echo nvidia || echo amd)}
case $gpu in
  nvidia) export __NV_PRIME_RENDER_OFFLOAD=1 __GLX_VENDOR_LIBRARY_NAME=nvidia __EGL_VENDOR_LIBRARY_FILENAMES=$nvidia
          flags=(--use-angle=gl-egl --ignore-gpu-blocklist --enable-gpu-rasterization) ;;
  amd)    flags=(--ignore-gpu-blocklist --enable-gpu-rasterization) ;;
  cpu)    flags=(--disable-gpu) ;;
  *)      echo "GPU must be nvidia, amd or cpu, not $gpu" >&2; exit 2 ;;
esac
curl -sf -o /dev/null "$url" || { echo "nothing answers at $url: is the dev server running?" >&2; exit 2; }

tmp=$(mktemp -d); trap 'rm -rf "$tmp"' EXIT
start=$(date +%s)
for k in $(seq 1 "$parts"); do
  # the virtual time budget only lets the page's own timers run; the dump
  # comes once nothing is pending, which is when the run has written its result
  ( timeout "${IDENTITY_TIMEOUT:-3600}" "$browser" --headless=new --no-first-run --user-data-dir="$tmp/profile$k" "${flags[@]}" \
      --virtual-time-budget=36000000 --dump-dom "$url?$query&part=$k/$parts" 2>/dev/null \
    | sed -n '/<pre id="out">/,/<\/pre>/p' | sed 's/<pre id="out">//; s/<\/pre>.*//; s/&amp;/\&/g; s/&lt;/</g; s/&gt;/>/g' > "$tmp/out$k" ) &
done
wait

bad=0
for k in $(seq 1 "$parts"); do
  out=$(grep -v '^done in' "$tmp/out$k")
  echo "${out:-part $k/$parts: no result (timed out or crashed)}"
  grep -q 'ALL IDENTICAL' "$tmp/out$k" || bad=1
done
echo "$parts parts on $gpu in $(( $(date +%s) - start )) s: $([ $bad = 0 ] && echo 'ALL IDENTICAL' || echo 'DIFFERENCES OR MISSING PARTS')"
exit $bad
