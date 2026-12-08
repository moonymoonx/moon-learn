#!/usr/bin/env python3
"""End-to-end behavioral regression suite for the pstack learning guide.

Verifies all 4 live Astro routes (/pstack, /pstack/anatomy, /pstack/playbook,
/pstack/make-it-yours) at desktop (1440x900) and mobile (390x844), plus the
offline single-file export (exports/pstack-field-guide.html) over file://.
"""

from __future__ import annotations

import json
import os
import subprocess
import sys
import time
from pathlib import Path
from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parent.parent
STANDALONE_HTML = ROOT / "exports" / "pstack-field-guide.html"
PORT = 4345
BASE_URL = f"http://127.0.0.1:{PORT}"

failures: list[str] = []


def check(name: str, condition: bool, detail: str = "") -> None:
    if condition:
        print(f"  PASS  {name}")
    else:
        msg = f"  FAIL  {name}" + (f" :: {detail}" if detail else "")
        print(msg)
        failures.append(msg)


def parse_yaml_frontmatter(markdown: str) -> tuple[bool, dict | str]:
    """Parse YAML frontmatter with node_modules/js-yaml (same parser Astro uses)."""
    lines = markdown.splitlines()
    if len(lines) < 3 or lines[0].strip() != "---":
        return False, "Missing opening --- delimiter"
    try:
        end_idx = lines.index("---", 1)
    except ValueError:
        return False, "Missing closing --- delimiter"
    frontmatter = "\n".join(lines[1:end_idx])
    node_code = (
        "const yaml = require('./node_modules/js-yaml');"
        "const fs = require('node:fs');"
        "const raw = fs.readFileSync(0, 'utf8');"
        "const doc = yaml.load(raw);"
        "process.stdout.write(JSON.stringify(doc));"
    )
    proc = subprocess.run(
        ["node", "-e", node_code],
        input=frontmatter,
        text=True,
        capture_output=True,
        cwd=str(ROOT),
    )
    if proc.returncode != 0:
        return False, proc.stderr.strip()
    try:
        return True, json.loads(proc.stdout)
    except Exception as exc:
        return False, str(exc)


def run_suite() -> int:
    if not STANDALONE_HTML.exists():
        print(f"ERROR: Missing {STANDALONE_HTML}. Run `bun run verify` first.")
        return 2

    server = subprocess.Popen(
        ["bun", "x", "astro", "preview", "--port", str(PORT), "--host", "127.0.0.1"],
        cwd=str(ROOT),
        stdout=subprocess.DEVNULL,
        stderr=subprocess.DEVNULL,
    )
    time.sleep(2.0)

    try:
        with sync_playwright() as pw:
            browser = pw.chromium.launch()

            # ------------------------------------------------------------------
            # 1. Live Desktop (1440x900) checks across all 4 routes
            # ------------------------------------------------------------------
            print("\n[1/3] Live routes at desktop (1440x900)")
            ctx = browser.new_context(
                viewport={"width": 1440, "height": 900},
                permissions=["clipboard-read", "clipboard-write"],
            )
            page = ctx.new_page()
            console_errors: list[str] = []
            page_errors: list[str] = []
            page.on("console", lambda m: console_errors.append(m.text) if m.type == "error" else None)
            page.on("pageerror", lambda e: page_errors.append(str(e)))

            # --- Bag 1: /pstack ---
            page.goto(f"{BASE_URL}/pstack", wait_until="networkidle")
            overflow = page.evaluate("document.documentElement.scrollWidth > document.documentElement.clientWidth")
            check("Bag 1 desktop has zero horizontal overflow", not overflow)

            # Vertical ArrowDown on PstackPromptBench tablist
            page.locator("[data-bench-step='0']").focus()
            page.keyboard.press("ArrowDown")
            step_after_down = page.locator("[data-bench-step-label]").inner_text().strip()
            check(
                "PstackPromptBench supports ArrowDown on vertical brick tablist",
                step_after_down == "STEP 02",
                f"got {step_after_down!r}",
            )

            # Next step keeps roving tabIndex synced
            page.click("[data-bench-next]")
            tab_indices = page.evaluate(
                "Array.from(document.querySelectorAll('[data-bench-step]')).map(b => [b.getAttribute('aria-selected'), b.tabIndex])"
            )
            check(
                "PstackPromptBench Next step syncs roving tabIndex to active step 03",
                tab_indices == [["false", -1], ["false", -1], ["true", 0], ["false", -1]],
                f"got {tab_indices}",
            )

            # --- Bag 2: /pstack/anatomy ---
            page.goto(f"{BASE_URL}/pstack/anatomy", wait_until="networkidle")
            overflow = page.evaluate("document.documentElement.scrollWidth > document.documentElement.clientWidth")
            check("Bag 2 desktop has zero horizontal overflow", not overflow)

            # PstackArchMap: click top tab 02, then left brick 04 -> only ONE active/red tab and synced tabIndex
            page.click("[data-arch-tab='playbooks']")
            page.click("[data-arch-node='principles']")
            arch_tabs = page.evaluate(
                """Array.from(document.querySelectorAll('[data-arch-tab]')).map(b => ({
                    id: b.dataset.archTab,
                    selected: b.getAttribute('aria-selected'),
                    isActive: b.classList.contains('is-active'),
                    tabIndex: b.tabIndex
                }))"""
            )
            active_arch = [t for t in arch_tabs if t["selected"] == "true" or t["isActive"]]
            check(
                "PstackArchMap keeps single active tab and roving tabIndex when clicking left brick",
                len(active_arch) == 1
                and active_arch[0]["id"] == "principles"
                and active_arch[0]["tabIndex"] == 0
                and all(t["tabIndex"] == -1 for t in arch_tabs if t["id"] != "principles"),
                f"got {arch_tabs}",
            )

            # PotetoModeXRay: full view scroll stays inside pane, line 80 syncs tabIndex, line 30 maps to zone
            page.locator("#mode-xray").scroll_into_view_if_needed()
            page.wait_for_timeout(150)
            y_before_full = page.evaluate("window.scrollY")
            page.click("[data-xray-full-toggle]")
            page.wait_for_timeout(250)
            y_after_full = page.evaluate("window.scrollY")
            check(
                "PotetoModeXRay toggling full view does not yank outer window scroll",
                abs(y_after_full - y_before_full) < 40,
                f"scrollY jumped from {y_before_full} to {y_after_full}",
            )

            page.click("[data-line-number='80']")
            xray_tabs = page.evaluate(
                "Array.from(document.querySelectorAll('[data-xray-zone]')).map(b => [b.dataset.xrayZone, b.getAttribute('aria-selected'), b.tabIndex])"
            )
            autonomy_tab = [t for t in xray_tabs if t[0] == "autonomy"][0]
            other_zero = [t for t in xray_tabs if t[0] != "autonomy" and t[2] == 0]
            check(
                "PotetoModeXRay clicking line 80 syncs roving tabIndex to autonomy tab",
                autonomy_tab[1] == "true" and autonomy_tab[2] == 0 and len(other_zero) == 0,
                f"got {xray_tabs}",
            )

            page.click("[data-line-number='30']")
            active_after_30 = page.evaluate(
                "document.querySelector('[data-xray-zone][aria-selected=\"true\"]')?.dataset.xrayZone"
            )
            check(
                "PotetoModeXRay clicking line 30 selects non-negotiables zone",
                active_after_30 == "non-negotiables",
                f"got {active_after_30!r}",
            )

            # ModelBudgetSimulator: medium & small rung step-downs, no leading '-', clean inherit slug
            page.click("[data-budget-id='medium']")
            med_out = page.locator("[data-sim-output] code").inner_text()
            check(
                "ModelBudgetSimulator medium uses role: value syntax without leading dash",
                "\nfeature, refactoring: claude-opus-5-5-high-fast" in med_out and "\n- feature" not in med_out,
                f"output:\n{med_out}",
            )
            check(
                "ModelBudgetSimulator medium steps high roles down to medium",
                "swarm workers: claude-opus-5-5-medium-fast" in med_out
                and "arena runners: claude-fable-5-2-medium, claude-opus-5-5-medium-fast, gemini-4-neon-high" in med_out,
                f"output:\n{med_out}",
            )

            page.click("[data-budget-id='small']")
            small_out = page.locator("[data-sim-output] code").inner_text()
            check(
                "ModelBudgetSimulator small steps all panel slugs down two rungs",
                "arena runners: claude-fable-5-2-low, claude-opus-5-5-low-fast, gemini-4-neon-medium" in small_out
                and "swarm workers: claude-opus-5-5-low-fast" in small_out,
                f"output:\n{small_out}",
            )

            page.click("[data-budget-id='inherit']")
            inh_out = page.locator("[data-sim-output] code").inner_text()
            check(
                "ModelBudgetSimulator inherit emits clean inherit-parent slug without prose",
                "arena cross-judge pool: inherit-parent\n" in (inh_out + "\n")
                and "single-vendor fallback" not in inh_out,
                f"output:\n{inh_out}",
            )

            # Anatomy data consistency: Antigravity uses .agents/skills/ and Harness peek omits orphaned heading
            harness_text = page.locator("#harness-map").inner_text()
            check(
                "Bag 2 Antigravity harness card lists .agents/skills/ (plural)",
                ".agents/skills/" in harness_text and ".agent/skills/" not in harness_text,
                "found singular .agent/skills/",
            )
            harness_peek = page.locator("#harness-map pre code").inner_text()
            check(
                "Bag 2 Harness FilePeek does not end with orphaned ## Writing the reply heading",
                "## Writing the reply" not in harness_peek,
                f"tail: {harness_peek[-80:]!r}",
            )

            # --- Bag 3: /pstack/playbook ---
            page.goto(f"{BASE_URL}/pstack/playbook", wait_until="networkidle")
            overflow = page.evaluate("document.documentElement.scrollWidth > document.documentElement.clientWidth")
            check("Bag 3 desktop has zero horizontal overflow", not overflow)

            # Triage vertical ArrowDown
            page.locator("[data-triage-id='vague']").focus()
            page.keyboard.press("ArrowDown")
            active_triage = page.evaluate(
                "document.querySelector('[data-triage-id][aria-selected=\"true\"]')?.dataset.triageId"
            )
            check(
                "PstackTriageDesk supports ArrowDown on vertical tablist",
                active_triage == "broken",
                f"got {active_triage!r}",
            )

            # InstinctDrill: stale/fake localStorage IDs cannot inflate score above 4/4, Reset syncs tabIndex
            page.evaluate("localStorage.setItem('pstack-drill-solved-v2', JSON.stringify(['fake-1','fake-2','fake-3','fake-4','fake-5']))")
            page.reload(wait_until="networkidle")
            score_text = page.locator("[data-drill-score]").inner_text().strip()
            check(
                "PstackInstinctDrill ignores unknown localStorage IDs (never > 4/4)",
                score_text == "0 / 4 solved",
                f"got {score_text!r}",
            )

            page.click("[data-drill-idx='2']")
            page.click("[data-drill-reset]")
            drill_tabs = page.evaluate(
                "Array.from(document.querySelectorAll('[data-drill-idx]')).map(b => [b.getAttribute('aria-selected'), b.tabIndex])"
            )
            check(
                "PstackInstinctDrill Reset syncs roving tabIndex back to tab 01",
                drill_tabs == [["true", 0], ["false", -1], ["false", -1], ["false", -1]],
                f"got {drill_tabs}",
            )

            # SkillFinder: search while on Starter 6 switches active filter honestly to All 36, and clicking Starter 6 filters strictly
            page.fill("[data-skill-search]", "diagram")
            active_sf = page.evaluate(
                "document.querySelector('[data-skill-filter].is-active')?.dataset.skillFilter"
            )
            check(
                "PstackSkillFinder switches active filter pill from Starter 6 to All when searching",
                active_sf == "all",
                f"got {active_sf!r}",
            )
            page.click("[data-skill-filter='starter']")
            visible_starter_diagram = page.locator("[data-skill-row]:not([hidden])").count()
            check(
                "PstackSkillFinder clicking Starter 6 during search restricts to Starter 6 only",
                visible_starter_diagram == 0,
                f"got {visible_starter_diagram} visible rows",
            )
            page.fill("[data-skill-search]", "")

            # PlaybookPrincipleExplorer: defaults to 6 rows, expands on Show all, and shows empty state on 0 matches
            default_dual_rows = page.locator("[data-dual-panel='principles'] [data-dual-item]:not([hidden])").count()
            check(
                "PlaybookPrincipleExplorer defaults to 6 visible rows before expanding",
                default_dual_rows == 6,
                f"got {default_dual_rows}",
            )
            page.click("[data-dual-more]")
            expanded_dual_rows = page.locator("[data-dual-panel='principles'] [data-dual-item]:not([hidden])").count()
            check(
                "PlaybookPrincipleExplorer Show all reveals all 24 safety rules",
                expanded_dual_rows == 24,
                f"got {expanded_dual_rows}",
            )
            page.fill("[data-dual-search]", "zzzznonexistent999")
            dual_empty_visible = page.locator("[data-dual-empty]").is_visible() if page.locator("[data-dual-empty]").count() > 0 else False
            check(
                "PlaybookPrincipleExplorer shows visible empty state on 0 matches",
                dual_empty_visible,
                "missing or hidden [data-dual-empty]",
            )

            # --- Bag 4: /pstack/make-it-yours ---
            page.goto(f"{BASE_URL}/pstack/make-it-yours", wait_until="networkidle")
            overflow = page.evaluate("document.documentElement.scrollWidth > document.documentElement.clientWidth")
            check("Bag 4 desktop has zero horizontal overflow", not overflow)

            # Copy button honors custom copiedLabel ('Copied SKILL.md')
            page.click("[data-sb-copy]")
            try:
                page.wait_for_function(
                    "() => document.querySelector('[data-sb-copy]')?.textContent?.trim() !== 'Copy SKILL.md'",
                    timeout=1000,
                )
            except Exception:
                pass
            copied_label = page.locator("[data-sb-copy]").inner_text().strip()
            check(
                "bindCopyButton honors custom 4th copiedLabel ('Copied SKILL.md')",
                copied_label == "Copied SKILL.md",
                f"got {copied_label!r}",
            )

            # YAML frontmatter validity across adversarial inputs + 1) step normalization
            yaml_cases = [
                ("trailing-backslash", "my-skill", "Ends with \\", "1) First step\n2) Second step"),
                ("windows-path", "my-skill", "Use on C:\\project\\notes with \"quotes\"", "1. Step one\n2. Step two"),
                ("multiline-frontmatter-break", "my-skill", "Line 1\n---\n# injected heading", "- Step A\n* Step B"),
                ("yaml-boolean-name", "true", "Plain description for boolean name test.", "1) Alpha\n2) Beta"),
                ("yaml-number-name", "1234", "Plain description for numeric name test.", "1) Alpha\n2) Beta"),
            ]
            for case_id, name_val, desc_val, steps_val in yaml_cases:
                page.fill("[data-sb-name]", name_val)
                page.fill("[data-sb-desc]", desc_val)
                page.fill("[data-sb-steps]", steps_val)
                md = page.locator("[data-sb-preview]").inner_text()
                ok, parsed = parse_yaml_frontmatter(md)
                valid_types = ok and isinstance(parsed, dict) and isinstance(parsed.get("name"), str) and isinstance(parsed.get("description"), str)
                check(
                    f"PstackPromptComposer valid YAML frontmatter ({case_id})",
                    valid_types,
                    f"parsed={parsed!r}",
                )
                if case_id == "trailing-backslash":
                    check(
                        "PstackPromptComposer strips 1) step prefixes without double numbering",
                        "1. First step" in md and "1. 1)" not in md,
                        f"md={md!r}",
                    )

            # Mode 2: Adversarial review uses routedSkills (/interrogate etc.) and unchecks bug-fix constraint
            page.click("[data-builder-mode='prompt']")
            page.click("[data-prompt-preset='review']")
            pm_out = page.locator("[data-pm-preview]").inner_text()
            check(
                "PstackPromptComposer Mode 2 Adversarial review routes to /interrogate instead of /poteto-mode",
                pm_out.startswith("/interrogate") and "/blast-radius" in pm_out,
                f"got:\n{pm_out}",
            )
            check(
                "PstackPromptComposer Mode 2 Adversarial review unchecks bug-fix reproduce constraint",
                "Reproduce the issue first" not in pm_out,
                f"got:\n{pm_out}",
            )

            check(
                "Zero console/page errors across all 4 live desktop routes",
                len(console_errors) == 0 and len(page_errors) == 0,
                f"console={console_errors}, page={page_errors}",
            )
            ctx.close()

            # ------------------------------------------------------------------
            # 2. Live Mobile (390x844) checks across all 4 routes
            # ------------------------------------------------------------------
            print("\n[2/3] Live routes at mobile (390x844)")
            mctx = browser.new_context(viewport={"width": 390, "height": 844})
            mpage = mctx.new_page()
            m_errors: list[str] = []
            mpage.on("pageerror", lambda e: m_errors.append(str(e)))

            for route in ["/pstack", "/pstack/anatomy", "/pstack/playbook", "/pstack/make-it-yours"]:
                mpage.goto(f"{BASE_URL}{route}", wait_until="networkidle")
                m_overflow = mpage.evaluate("document.documentElement.scrollWidth > document.documentElement.clientWidth")
                check(f"Mobile {route} has zero horizontal overflow", not m_overflow)

                # Mobile Jump-to-section drawer closes after clicking an anchor
                toc_details = mpage.locator("details[data-guide-mobile-toc]")
                if toc_details.count() > 0:
                    toc_details.locator("summary").click()
                    toc_details.locator("a").first.click()
                    mpage.wait_for_timeout(100)
                    is_open = toc_details.evaluate("el => el.open")
                    check(f"Mobile {route} Jump-to-section closes after clicking link", not is_open)

            # Mobile PstackArchMap tab bar has zero internal clipping
            mpage.goto(f"{BASE_URL}/pstack/anatomy", wait_until="networkidle")
            arch_clip = mpage.evaluate(
                """() => {
                    const bar = document.querySelector('[data-arch-tablist]');
                    const barRect = bar.getBoundingClientRect();
                    const tabs = Array.from(bar.querySelectorAll('[data-arch-tab]')).map(b => {
                        const r = b.getBoundingClientRect();
                        return { id: b.dataset.archTab, right: Math.round(r.right), barRight: Math.round(barRect.right), vw: window.innerWidth };
                    });
                    return {
                        scrollOverflow: bar.scrollWidth > bar.clientWidth + 1,
                        clipped: tabs.filter(t => t.right > t.barRight + 2 || t.right > t.vw)
                    };
                }"""
            )
            check(
                "Mobile PstackArchMap tablist fits all 4 tabs with zero clipping",
                not arch_clip["scrollOverflow"] and len(arch_clip["clipped"]) == 0,
                f"got {arch_clip}",
            )
            check("Zero mobile page errors", len(m_errors) == 0, f"errors={m_errors}")
            mctx.close()

            # ------------------------------------------------------------------
            # 3. Offline Standalone Export (file://exports/pstack-field-guide.html)
            # ------------------------------------------------------------------
            print("\n[3/3] Offline standalone export (file://)")
            octx = browser.new_context(viewport={"width": 1440, "height": 900}, accept_downloads=True)
            opage = octx.new_page()
            o_errors: list[str] = []
            opage.on("console", lambda m: o_errors.append(m.text) if m.type == "error" else None)
            opage.on("pageerror", lambda e: o_errors.append(str(e)))

            file_url = f"file://{STANDALONE_HTML}"
            opage.goto(file_url, wait_until="load")

            # Auto-play stops when switching to Bag 2
            opage.click("[data-bench-play]")
            opage.locator("[data-guide-nav='anatomy']").click()
            opage.wait_for_timeout(2500)
            opage.locator("[data-guide-nav='overview']").click()
            step_after_return = opage.locator("[data-bench-step-label]").inner_text().strip()
            play_pressed = opage.locator("[data-bench-play]").get_attribute("aria-pressed")
            check(
                "Offline PstackPromptBench stops auto-play when switching chapters",
                step_after_return == "STEP 01" and play_pressed == "false",
                f"step={step_after_return!r}, aria-pressed={play_pressed!r}",
            )

            # Back/Forward history across chapters + decoded document.title
            opage.locator("[data-guide-nav='anatomy']").click()
            opage.locator("[data-guide-nav='playbook']").click()
            playbook_title = opage.title()
            check(
                "Offline Bag 3 document.title decodes HTML entities (no &amp;)",
                "&amp;" not in playbook_title and "&" in playbook_title,
                f"title={playbook_title!r}",
            )

            opage.go_back()
            opage.wait_for_timeout(150)
            after_back = opage.evaluate("document.body?.dataset?.currentChapter ?? null")
            check(
                "Offline browser Back returns from Bag 3 to Bag 2",
                after_back == "anatomy",
                f"got chapter={after_back!r}",
            )
            if after_back is None:
                opage.goto(file_url, wait_until="load")

            opage.locator("[data-guide-nav='make-it-yours']").click()
            maker_title = opage.title()
            check(
                "Offline Bag 4 document.title decodes HTML entities (no &amp;)",
                "&amp;" not in maker_title and "&" in maker_title,
                f"title={maker_title!r}",
            )

            # Copy button works offline on file:// via execCommand fallback (never 'Copy manually')
            opage.click("[data-sb-copy]")
            offline_copy_label = opage.locator("[data-sb-copy]").inner_text().strip()
            check(
                "Offline Copy button succeeds on file:// with fallback",
                offline_copy_label == "Copied SKILL.md",
                f"got {offline_copy_label!r}",
            )

            # Download SKILL.md works offline on file:// and reveals saved drop-path confirmation
            with opage.expect_download() as dl_info:
                opage.click("[data-sb-download]")
            check(
                "Offline Download SKILL.md produces SKILL.md file",
                dl_info.value.suggested_filename == "SKILL.md",
            )
            check(
                "Offline Download SKILL.md reveals saved drop-path confirmation banner",
                opage.locator("[data-sb-saved]").is_visible(),
            )

            check("Zero console/page errors on offline file:// export", len(o_errors) == 0, f"errors={o_errors}")
            octx.close()
            browser.close()
    finally:
        server.terminate()
        try:
            server.wait(timeout=3)
        except subprocess.TimeoutExpired:
            server.kill()

    print()
    if failures:
        print(f"RESULT: {len(failures)} check(s) FAILED.")
        return 1
    print("RESULT: ALL CHECKS PASSED.")
    return 0


if __name__ == "__main__":
    sys.exit(run_suite())
