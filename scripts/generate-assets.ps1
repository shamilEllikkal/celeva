Add-Type -AssemblyName System.Drawing

$imageDir = Join-Path $PSScriptRoot "..\public\images"
New-Item -ItemType Directory -Force -Path $imageDir | Out-Null

function New-Canvas {
  param([int]$Width, [int]$Height)
  $bitmap = New-Object System.Drawing.Bitmap($Width, $Height)
  $graphics = [System.Drawing.Graphics]::FromImage($bitmap)
  $graphics.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::AntiAlias
  return @{ Bitmap = $bitmap; Graphics = $graphics }
}

function Save-Canvas {
  param($Canvas, [string]$Name)
  $path = Join-Path $imageDir $Name
  $Canvas.Bitmap.Save($path, [System.Drawing.Imaging.ImageFormat]::Png)
  $Canvas.Graphics.Dispose()
  $Canvas.Bitmap.Dispose()
}

function Draw-Stage {
  param([string]$Name, [int]$Width = 1600, [int]$Height = 900)
  $canvas = New-Canvas $Width $Height
  $g = $canvas.Graphics
  $rect = New-Object System.Drawing.Rectangle(0, 0, $Width, $Height)
  $brush = New-Object System.Drawing.Drawing2D.LinearGradientBrush($rect, [System.Drawing.Color]::FromArgb(255, 12, 17, 16), [System.Drawing.Color]::FromArgb(255, 0, 83, 72), 75)
  $g.FillRectangle($brush, $rect)
  $brush.Dispose()

  for ($i = 0; $i -lt 9; $i++) {
    $x = ($Width / 10) * ($i + 1)
    $top = 80 + (($i % 3) * 42)
    $gold = [System.Drawing.Color]::FromArgb(95, 246, 185, 74)
    $pen = New-Object System.Drawing.Pen($gold, 4)
    $g.DrawLine($pen, $x, $top + 70, $x, $Height - 170)
    $pen.Dispose()
    for ($r = 130; $r -gt 32; $r -= 34) {
      $alpha = [Math]::Max(12, 95 - $r / 2)
      $glow = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb($alpha, 255, 204, 91))
      $g.FillEllipse($glow, $x - $r / 2, $top - $r / 2, $r, $r)
      $glow.Dispose()
    }
    $core = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(230, 238, 255, 225))
    $g.FillEllipse($core, $x - 28, $top - 28, 56, 56)
    $core.Dispose()
  }

  for ($i = 0; $i -lt 8; $i++) {
    $pen = New-Object System.Drawing.Pen([System.Drawing.Color]::FromArgb(55, 16, 185, 129), 8)
    $y = 480 + ($i * 55)
    $g.DrawArc($pen, -260, $y - 330, $Width + 520, 340, 196, 148)
    $pen.Dispose()
  }

  $vignette = New-Object System.Drawing.Drawing2D.GraphicsPath
  $vignette.AddEllipse(-260, -180, $Width + 520, $Height + 360)
  $pathBrush = New-Object System.Drawing.Drawing2D.PathGradientBrush($vignette)
  $pathBrush.CenterColor = [System.Drawing.Color]::FromArgb(0, 0, 0, 0)
  $pathBrush.SurroundColors = @([System.Drawing.Color]::FromArgb(210, 0, 0, 0))
  $g.FillRectangle($pathBrush, $rect)
  $pathBrush.Dispose()
  $vignette.Dispose()
  Save-Canvas $canvas $Name
}

function Draw-Portrait {
  param([string]$Name, [string]$Seed, [int]$HueShift = 0)
  $canvas = New-Canvas 900 1200
  $g = $canvas.Graphics
  $rect = New-Object System.Drawing.Rectangle(0, 0, 900, 1200)
  $start = [System.Drawing.Color]::FromArgb(255, 7 + ($HueShift % 18), 44 + ($HueShift % 42), 38 + ($HueShift % 25))
  $end = [System.Drawing.Color]::FromArgb(255, 236, 244, 240)
  if ($HueShift % 2 -eq 0) { $end = [System.Drawing.Color]::FromArgb(255, 12, 28, 28) }
  $brush = New-Object System.Drawing.Drawing2D.LinearGradientBrush($rect, $start, $end, 65)
  $g.FillRectangle($brush, $rect)
  $brush.Dispose()

  for ($i = 0; $i -lt 9; $i++) {
    $pen = New-Object System.Drawing.Pen([System.Drawing.Color]::FromArgb(45, 16, 185, 129), 3)
    $g.DrawArc($pen, 70 + ($i * 38), 120 + ($i * 54), 760 - ($i * 52), 840 - ($i * 44), 190, 210)
    $pen.Dispose()
  }

  $shadow = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(95, 0, 0, 0))
  $g.FillEllipse($shadow, 245, 1015, 420, 80)
  $shadow.Dispose()

  $skin = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(255, 216, 184, 154))
  $hair = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(255, 45 + ($HueShift % 40), 34, 28))
  $suit = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(255, 1, 91, 78))
  $darkSuit = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(255, 8, 29, 32))
  $shirt = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(245, 246, 248, 244))

  $g.FillEllipse($hair, 310, 195, 270, 250)
  $g.FillEllipse($skin, 335, 235, 220, 245)
  $g.FillPie($hair, 300, 170, 290, 235, 185, 190)
  $g.FillRectangle($skin, 405, 455, 80, 110)

  $pointsLeft = @(
    (New-Object System.Drawing.Point(235, 1110)),
    (New-Object System.Drawing.Point(360, 535)),
    (New-Object System.Drawing.Point(443, 605)),
    (New-Object System.Drawing.Point(420, 1110))
  )
  $pointsRight = @(
    (New-Object System.Drawing.Point(665, 1110)),
    (New-Object System.Drawing.Point(540, 535)),
    (New-Object System.Drawing.Point(457, 605)),
    (New-Object System.Drawing.Point(480, 1110))
  )
  $g.FillPolygon($suit, $pointsLeft)
  $g.FillPolygon($darkSuit, $pointsRight)
  $g.FillPolygon($shirt, @(
    (New-Object System.Drawing.Point(382, 565)),
    (New-Object System.Drawing.Point(518, 565)),
    (New-Object System.Drawing.Point(490, 1110)),
    (New-Object System.Drawing.Point(410, 1110))
  ))

  $glow = New-Object System.Drawing.Pen([System.Drawing.Color]::FromArgb(145, 78, 222, 163), 6)
  $g.DrawBezier($glow, 240, 520, 140, 340, 245, 170, 440, 150)
  $g.DrawBezier($glow, 660, 520, 755, 340, 645, 170, 455, 150)
  $glow.Dispose()

  $skin.Dispose()
  $hair.Dispose()
  $suit.Dispose()
  $darkSuit.Dispose()
  $shirt.Dispose()
  Save-Canvas $canvas $Name
}

function Draw-Spotlight {
  param([string]$Name)
  $canvas = New-Canvas 1000 1400
  $g = $canvas.Graphics
  $rect = New-Object System.Drawing.Rectangle(0, 0, 1000, 1400)
  $brush = New-Object System.Drawing.Drawing2D.LinearGradientBrush($rect, [System.Drawing.Color]::FromArgb(255, 8, 13, 14), [System.Drawing.Color]::FromArgb(255, 28, 38, 39), 90)
  $g.FillRectangle($brush, $rect)
  $brush.Dispose()
  for ($r = 760; $r -gt 100; $r -= 80) {
    $alpha = [Math]::Max(18, 115 - ($r / 7))
    $cone = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb($alpha, 255, 255, 250))
    $g.FillPie($cone, 145, -65, 710, 1320, 70, 40)
    $cone.Dispose()
  }
  $beam = New-Object System.Drawing.Drawing2D.GraphicsPath
  $beam.AddPolygon(@(
    (New-Object System.Drawing.Point(455, 20)),
    (New-Object System.Drawing.Point(545, 20)),
    (New-Object System.Drawing.Point(775, 1180)),
    (New-Object System.Drawing.Point(225, 1180))
  ))
  $beamBrush = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(120, 245, 247, 244))
  $g.FillPath($beamBrush, $beam)
  $beamBrush.Dispose()
  $beam.Dispose()
  $floor = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(120, 238, 242, 238))
  $g.FillEllipse($floor, 165, 1110, 670, 95)
  $floor.Dispose()
  Save-Canvas $canvas $Name
}

Draw-Stage "hero-stage.png"
Draw-Stage "theater-phone.png" 1100 1400
Draw-Spotlight "auth-spotlight.png"

$talents = @(
  @("marcus-sterling.png", "Marcus", 3),
  @("elena-rossi.png", "Elena", 31),
  @("sarah-jenkins.png", "Sarah", 58),
  @("julian-vance.png", "Julian", 12),
  @("amara-k.png", "Amara", 76),
  @("thomas-wright.png", "Thomas", 45),
  @("julianne-sterling.png", "Julianne", 68)
)

foreach ($talent in $talents) {
  Draw-Portrait $talent[0] $talent[1] $talent[2]
}
