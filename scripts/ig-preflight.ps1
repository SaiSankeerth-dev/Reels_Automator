<#
.SYNOPSIS
    Pre-render Instagram Reel & Caption quality gate.
    Wraps hookscore.py, beats.py, caption.py, and detect.py so no Reel
    proceeds to render or publish without passing hook, beat, caption, and humanizer gates.

.EXAMPLE
    .\scripts\ig-preflight.ps1 -ScriptPath .\projects\15-foo\script\spoken_beats.txt -CaptionPath .\projects\15-foo\publishing\caption.txt -Keywords "git explained,claude code" -TargetSeconds 30

.EXAMPLE
    .\scripts\ig-preflight.ps1 -CaptionPath .\caption.txt -Keywords "git explained,github workflow"
#>

[CmdletBinding()]
param(
    [string]$ScriptPath,
    [string]$CaptionPath,
    [string]$HookLine,
    [string]$Keywords = "",
    [double]$TargetSeconds = 30,
    [double]$MaxDuration = 45,
    [double]$Wpm = 165,
    [switch]$AllowNoLoop,
    [switch]$SkipScriptHumanizer,
    [string]$PythonExe = "C:\Users\V. Sai Sankeerth\AppData\Local\Programs\Python\Python312\python.exe",
    [string]$SkillsRoot = "E:\AI_Videos\Instagram\agent-talk-content-system\.agents\skills"
)

$ErrorActionPreference = "Stop"
[Console]::OutputEncoding = [System.Text.Encoding]::UTF8
$env:PYTHONIOENCODING = "utf-8"

if (-not $ScriptPath -and -not $CaptionPath -and -not $HookLine) {
    Write-Error "Provide at least -ScriptPath, -CaptionPath, or -HookLine."
    exit 2
}

if (-not (Test-Path $PythonExe)) {
    $cmd = Get-Command python -ErrorAction SilentlyContinue
    if ($cmd) {
        $PythonExe = $cmd.Source
    } else {
        Write-Error "Python executable not found at '$PythonExe' and 'python' is not on PATH."
        exit 2
    }
}

if (-not (Test-Path $SkillsRoot)) {
    $fallback = Join-Path $env:USERPROFILE ".gemini\config\skills"
    if (Test-Path $fallback) {
        $SkillsRoot = $fallback
    } else {
        Write-Error "Skills root not found at '$SkillsRoot' or '$fallback'."
        exit 2
    }
}

$HookScorePy = Join-Path $SkillsRoot "ig-reel\hookscore.py"
$BeatsPy     = Join-Path $SkillsRoot "ig-reel\beats.py"
$CaptionPy   = Join-Path $SkillsRoot "ig-caption\caption.py"
$DetectPy    = Join-Path $SkillsRoot "ig-human\detect.py"

foreach ($tool in @($HookScorePy, $BeatsPy, $CaptionPy, $DetectPy)) {
    if (-not (Test-Path $tool)) {
        Write-Error "Required linter script missing: $tool"
        exit 2
    }
}

$failures = [System.Collections.Generic.List[string]]::new()
$summary  = [System.Collections.Generic.List[PSCustomObject]]::new()

function Invoke-PyText {
    param([string]$Script, [string[]]$ToolArgs)
    $prevPref = $ErrorActionPreference
    $ErrorActionPreference = "Continue"
    $out = & $PythonExe $Script @ToolArgs 2>&1
    $code = $LASTEXITCODE
    $ErrorActionPreference = $prevPref
    return [PSCustomObject]@{
        ExitCode = $code
        Output   = ($out -join "`n")
    }
}

Write-Host ""
Write-Host "======================================================================" -ForegroundColor Cyan
Write-Host "  INSTAGRAM PRE-RENDER PREFLIGHT GATE" -ForegroundColor Cyan
Write-Host "  Python: $PythonExe" -ForegroundColor DarkGray
Write-Host "  Skills: $SkillsRoot" -ForegroundColor DarkGray
Write-Host "======================================================================" -ForegroundColor Cyan

# --- GATE 1: HOOKSCORE ---
if ($HookLine -or $ScriptPath) {
    $hookToTest = $HookLine
    if (-not $hookToTest -and $ScriptPath) {
        if (-not (Test-Path $ScriptPath)) {
            Write-Error "ScriptPath not found: $ScriptPath"
            exit 2
        }
        $firstLine = (Get-Content $ScriptPath -Encoding UTF8 | Where-Object { $_.Trim() -ne "" } | Select-Object -First 1)
        if (-not $firstLine) {
            Write-Error "ScriptPath has no non-empty lines: $ScriptPath"
            exit 2
        }
        $hookToTest = $firstLine.Trim()
    }

    Write-Host "`n[1/4] HOOKSCORE GATE (hookscore.py)" -ForegroundColor Yellow
    $hookTextRes = Invoke-PyText -Script $HookScorePy -ToolArgs @("--hook", $hookToTest)
    Write-Host $hookTextRes.Output

    $hookJsonRes = Invoke-PyText -Script $HookScorePy -ToolArgs @("--hook", $hookToTest, "--json")
    $hookData = $hookJsonRes.Output | ConvertFrom-Json
    $hookPass = ($hookData.score -ge 70 -and $hookData.verdict -eq "STRONG" -and $hookData.flags.Count -eq 0)

    if ($hookPass) {
        $summary.Add([PSCustomObject]@{ Gate = "hookscore.py"; Status = "PASS"; Detail = "$($hookData.score) $($hookData.verdict)" })
    } else {
        $reason = "$($hookData.score) $($hookData.verdict) (need >=70 STRONG, 0 dealbreakers; weakest: $($hookData.weakest))"
        $failures.Add("hookscore.py: $reason")
        $summary.Add([PSCustomObject]@{ Gate = "hookscore.py"; Status = "FAIL"; Detail = $reason })
    }
}

# --- GATE 2: BEATS TIMING & LOOP ---
if ($ScriptPath) {
    Write-Host "`n[2/4] BEATS TIMING GATE (beats.py)" -ForegroundColor Yellow
    $beatsTextRes = Invoke-PyText -Script $BeatsPy -ToolArgs @($ScriptPath, "--wpm", "$Wpm", "--target", "$TargetSeconds")
    Write-Host $beatsTextRes.Output

    $beatsJsonRes = Invoke-PyText -Script $BeatsPy -ToolArgs @($ScriptPath, "--wpm", "$Wpm", "--target", "$TargetSeconds", "--json")
    if ($beatsJsonRes.ExitCode -ne 0) {
        $failures.Add("beats.py: failed to parse script ($($beatsJsonRes.Output))")
        $summary.Add([PSCustomObject]@{ Gate = "beats.py"; Status = "FAIL"; Detail = "Parse error" })
    } else {
        $beatsData = $beatsJsonRes.Output | ConvertFrom-Json
        $beatFlags = @()
        if ($beatsData.beats[0].dur -gt 3.0) {
            $beatFlags += "Hook beat 1 is $($beatsData.beats[0].dur)s (>3.0s limit)"
        }
        $slowBeats = @($beatsData.beats | Where-Object { $_.dur -gt 4.0 })
        if ($slowBeats.Count -gt 0) {
            $nums = ($slowBeats | ForEach-Object { "#$($_.n)($($_.dur)s)" }) -join ", "
            $beatFlags += "Beat(s) exceed 4.0s: $nums"
        }
        if ($beatsData.total_seconds -gt $MaxDuration) {
            $beatFlags += "Total duration $($beatsData.total_seconds)s exceeds max ${MaxDuration}s"
        }
        $hasLoop = ($beatsData.notes | Where-Object { $_ -like "Loops:*" }).Count -gt 0
        if (-not $AllowNoLoop -and -not $hasLoop) {
            $beatFlags += "No end-to-start loop word detected"
        }

        if ($beatFlags.Count -eq 0) {
            $summary.Add([PSCustomObject]@{ Gate = "beats.py"; Status = "PASS"; Detail = "$($beatsData.total_seconds)s across $($beatsData.beats.Count) beats (hook $($beatsData.beats[0].dur)s, loop OK)" })
        } else {
            $reason = $beatFlags -join "; "
            $failures.Add("beats.py: $reason")
            $summary.Add([PSCustomObject]@{ Gate = "beats.py"; Status = "FAIL"; Detail = $reason })
        }
    }

    if (-not $SkipScriptHumanizer) {
        Write-Host "`n[2b/4] SCRIPT HUMANIZER GATE (detect.py)" -ForegroundColor Yellow
        $scriptDetectText = Invoke-PyText -Script $DetectPy -ToolArgs @($ScriptPath)
        Write-Host $scriptDetectText.Output

        $scriptDetectJson = Invoke-PyText -Script $DetectPy -ToolArgs @($ScriptPath, "--json")
        $sdData = $scriptDetectJson.Output | ConvertFrom-Json
        if ($sdData.verdict -eq "PASS") {
            $summary.Add([PSCustomObject]@{ Gate = "detect.py (script)"; Status = "PASS"; Detail = "$($sdData.human_score) $($sdData.verdict)" })
        } else {
            $reason = "$($sdData.human_score) $($sdData.verdict) (need >=70 PASS, min check >=55)"
            $failures.Add("detect.py (script): $reason")
            $summary.Add([PSCustomObject]@{ Gate = "detect.py (script)"; Status = "FAIL"; Detail = $reason })
        }
    }
}

# --- GATE 3 & 4: CAPTION LINT + CAPTION HUMANIZER ---
if ($CaptionPath) {
    if (-not (Test-Path $CaptionPath)) {
        Write-Error "CaptionPath not found: $CaptionPath"
        exit 2
    }

    Write-Host "`n[3/4] CAPTION LINT GATE (caption.py)" -ForegroundColor Yellow
    $capArgs = @($CaptionPath)
    if ($Keywords -ne "") {
        $capArgs += @("--keywords", $Keywords)
    }
    $capTextRes = Invoke-PyText -Script $CaptionPy -ToolArgs $capArgs
    Write-Host $capTextRes.Output

    $capJsonRes = Invoke-PyText -Script $CaptionPy -ToolArgs ($capArgs + @("--json"))
    $capData = $capJsonRes.Output | ConvertFrom-Json
    if ($capData.verdict -eq "READY") {
        $summary.Add([PSCustomObject]@{ Gate = "caption.py"; Status = "PASS"; Detail = "READY ($($capData.characters) chars, $($capData.hashtags.Count) hashtags, fold $($capData.first_line_chars) chars)" })
    } else {
        $bad = ($capData.checks | Where-Object { $_.status -ne "PASS" } | ForEach-Object { "$($_.status): $($_.check)" }) -join ", "
        $reason = "VERDICT $($capData.verdict) ($bad)"
        $failures.Add("caption.py: $reason")
        $summary.Add([PSCustomObject]@{ Gate = "caption.py"; Status = "FAIL"; Detail = $reason })
    }

    Write-Host "`n[4/4] CAPTION HUMANIZER GATE (detect.py)" -ForegroundColor Yellow
    $capDetectText = Invoke-PyText -Script $DetectPy -ToolArgs @($CaptionPath)
    Write-Host $capDetectText.Output

    $capDetectJson = Invoke-PyText -Script $DetectPy -ToolArgs @($CaptionPath, "--json")
    $cdData = $capDetectJson.Output | ConvertFrom-Json
    if ($cdData.verdict -eq "PASS") {
        $summary.Add([PSCustomObject]@{ Gate = "detect.py (caption)"; Status = "PASS"; Detail = "$($cdData.human_score) $($cdData.verdict)" })
    } else {
        $reason = "$($cdData.human_score) $($cdData.verdict) (need >=70 PASS, min check >=55)"
        $failures.Add("detect.py (caption): $reason")
        $summary.Add([PSCustomObject]@{ Gate = "detect.py (caption)"; Status = "FAIL"; Detail = $reason })
    }
}

Write-Host "----------------------------------------------------------------------" -ForegroundColor Cyan
Write-Host "PREFLIGHT SUMMARY" -ForegroundColor Cyan
$summary | Format-Table -AutoSize | Out-String | Write-Host

if ($failures.Count -gt 0) {
    Write-Host "BLOCKED: Render/publish halted. Fix these gates:" -ForegroundColor Red
    foreach ($f in $failures) {
        Write-Host "  - $f" -ForegroundColor Red
    }
    exit 1
}

Write-Host "ALL GATES PASSED: Cleared for render & publish." -ForegroundColor Green
exit 0
