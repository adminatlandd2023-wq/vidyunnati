$ErrorActionPreference = 'Stop'

$projectRoot = Split-Path -Parent $PSScriptRoot
$courses = Get-Content -LiteralPath (Join-Path $projectRoot 'src/assets/data/courses.json') -Raw | ConvertFrom-Json
$outputDir = Join-Path $projectRoot 'src/assets/course-spines'
New-Item -ItemType Directory -Force -Path $outputDir | Out-Null

Add-Type -AssemblyName System.Drawing
$jpegCodec = [System.Drawing.Imaging.ImageCodecInfo]::GetImageEncoders() | Where-Object MimeType -eq 'image/jpeg'
$quality = New-Object System.Drawing.Imaging.EncoderParameters(1)
$quality.Param[0] = New-Object System.Drawing.Imaging.EncoderParameter([System.Drawing.Imaging.Encoder]::Quality, [long]92)
$courseSchemes = @{
  angular = '#28313A|Bahnschrift SemiCondensed'; csharp = '#343257|Segoe UI Semibold'
  toastmasters = '#52323C|Georgia'; 'pc-building' = '#332930|Franklin Gothic Medium'
  'pc-components' = '#39343C|Bahnschrift Condensed'; 'r15-v3-maintenance' = '#283C51|Arial Black'
  'tvs-jupiter-maintenance' = '#48525A|Trebuchet MS'; 'creta-maintenance' = '#334448|Corbel'
  'gym-workouts' = '#4C343A|Impact'; java = '#55413D|Constantia'
  'spring-java-frameworks' = '#37463F|Candara'; 'java-build-tools' = '#424B54|Consolas'
  'stock-market-india' = '#2D4058|Palatino Linotype'; 'mutual-funds-india' = '#475043|Cambria'
  'bonds-reits-debt-india' = '#575044|Caladea'; 'loans-for-life-india' = '#33475A|Gentium Book Basic'
  cycling = '#355257|Linux Biolinum G'; yoga = '#64544D|Linux Libertine G'
  'raising-a-child' = '#604842|Gentium Basic'; running = '#5C3D37|Bahnschrift'
  calisthenics = '#3C4859|Segoe UI Black'; geopolitics = '#3C4752|Linux Libertine Display G'
  'body-language' = '#503F4D|Sylfaen'
}

function Draw-CourseMark {
  param([System.Drawing.Graphics]$Surface, [string]$CourseId, [System.Drawing.Color]$Ink)

  $state = $Surface.Save()
  $Surface.TranslateTransform([single]30, [single]130)
  $Surface.ScaleTransform([single]0.96, [single]0.96)
  $pen = New-Object System.Drawing.Pen($Ink, [single]9)
  $pen.StartCap = [System.Drawing.Drawing2D.LineCap]::Round
  $pen.EndCap = [System.Drawing.Drawing2D.LineCap]::Round
  $pen.LineJoin = [System.Drawing.Drawing2D.LineJoin]::Round
  $brush = New-Object System.Drawing.SolidBrush($Ink)
  try {
    switch ($CourseId) {
      angular {
        $Surface.DrawPolygon($pen, [System.Drawing.Point[]]@([System.Drawing.Point]::new(100, 12), [System.Drawing.Point]::new(175, 45), [System.Drawing.Point]::new(157, 152), [System.Drawing.Point]::new(100, 190), [System.Drawing.Point]::new(43, 152), [System.Drawing.Point]::new(25, 45)))
        $Surface.DrawLine($pen, 100, 43, 65, 140); $Surface.DrawLine($pen, 100, 43, 135, 140); $Surface.DrawLine($pen, 77, 106, 123, 106)
      }
      csharp {
        $Surface.DrawPolygon($pen, [System.Drawing.Point[]]@([System.Drawing.Point]::new(100, 15), [System.Drawing.Point]::new(180, 55), [System.Drawing.Point]::new(180, 145), [System.Drawing.Point]::new(100, 185), [System.Drawing.Point]::new(20, 145), [System.Drawing.Point]::new(20, 55)))
        $font = New-Object System.Drawing.Font('Consolas', 74, [System.Drawing.FontStyle]::Bold, [System.Drawing.GraphicsUnit]::Pixel)
        try { $Surface.DrawString('C#', $font, $brush, [single]42, [single]59) } finally { $font.Dispose() }
      }
      toastmasters {
        $Surface.DrawEllipse($pen, 70, 17, 60, 89); $Surface.DrawArc($pen, 50, 47, 100, 94, 0, 180)
        $Surface.DrawLine($pen, 100, 139, 100, 171); $Surface.DrawLine($pen, 62, 173, 138, 173)
      }
      'pc-building' {
        $Surface.DrawRectangle($pen, 58, 18, 84, 165); $Surface.DrawEllipse($pen, 76, 39, 48, 48)
        $Surface.DrawEllipse($pen, 76, 102, 48, 48); $Surface.FillEllipse($brush, 96, 166, 8, 8)
      }
      'pc-components' {
        $Surface.DrawRectangle($pen, 50, 46, 100, 108)
        foreach ($pin in @(65, 100, 135)) {
          $Surface.DrawLine($pen, $pin, 20, $pin, 46); $Surface.DrawLine($pen, $pin, 154, $pin, 180)
          $Surface.DrawLine($pen, 23, $pin, 50, $pin); $Surface.DrawLine($pen, 150, $pin, 177, $pin)
        }
      }
      'r15-v3-maintenance' {
        $Surface.DrawEllipse($pen, 22, 120, 48, 48); $Surface.DrawEllipse($pen, 132, 120, 48, 48)
        $Surface.DrawLines($pen, [System.Drawing.Point[]]@([System.Drawing.Point]::new(46, 144), [System.Drawing.Point]::new(85, 88), [System.Drawing.Point]::new(145, 142), [System.Drawing.Point]::new(98, 142), [System.Drawing.Point]::new(46, 144)))
        $Surface.DrawLine($pen, 87, 87, 129, 76); $Surface.DrawLine($pen, 140, 87, 159, 72)
      }
      'tvs-jupiter-maintenance' {
        $Surface.DrawEllipse($pen, 25, 133, 39, 39); $Surface.DrawEllipse($pen, 137, 133, 39, 39)
        $Surface.DrawLines($pen, [System.Drawing.Point[]]@([System.Drawing.Point]::new(44, 152), [System.Drawing.Point]::new(73, 102), [System.Drawing.Point]::new(126, 102), [System.Drawing.Point]::new(147, 153)))
        $Surface.DrawLine($pen, 113, 101, 118, 47); $Surface.DrawLine($pen, 118, 47, 145, 43); $Surface.DrawLine($pen, 75, 100, 111, 101)
      }
      'creta-maintenance' {
        $Surface.DrawLines($pen, [System.Drawing.Point[]]@([System.Drawing.Point]::new(20, 139), [System.Drawing.Point]::new(37, 92), [System.Drawing.Point]::new(75, 73), [System.Drawing.Point]::new(140, 73), [System.Drawing.Point]::new(171, 100), [System.Drawing.Point]::new(183, 139), [System.Drawing.Point]::new(20, 139)))
        $Surface.DrawEllipse($pen, 42, 125, 32, 32); $Surface.DrawEllipse($pen, 132, 125, 32, 32)
      }
      'gym-workouts' {
        $Surface.DrawLine($pen, 40, 100, 160, 100)
        $Surface.FillRectangle($brush, 24, 59, 24, 82); $Surface.FillRectangle($brush, 55, 70, 16, 60)
        $Surface.FillRectangle($brush, 129, 70, 16, 60); $Surface.FillRectangle($brush, 152, 59, 24, 82)
      }
      java {
        $Surface.DrawArc($pen, 56, 75, 92, 84, 0, 180); $Surface.DrawLine($pen, 57, 116, 57, 151)
        $Surface.DrawLine($pen, 147, 116, 147, 151); $Surface.DrawArc($pen, 141, 99, 42, 52, -90, 180)
        $Surface.DrawLine($pen, 45, 164, 159, 164)
        $Surface.DrawArc($pen, 81, 24, 35, 60, 35, 120); $Surface.DrawArc($pen, 107, 19, 35, 60, 35, 120)
      }
      'spring-java-frameworks' {
        $Surface.DrawArc($pen, 29, 30, 149, 125, 12, 230); $Surface.DrawLine($pen, 42, 158, 154, 52)
        $Surface.DrawLine($pen, 84, 119, 70, 79); $Surface.DrawLine($pen, 114, 92, 150, 94)
      }
      'java-build-tools' {
        $Surface.DrawLines($pen, [System.Drawing.Point[]]@([System.Drawing.Point]::new(65, 170), [System.Drawing.Point]::new(66, 67), [System.Drawing.Point]::new(112, 21), [System.Drawing.Point]::new(139, 48), [System.Drawing.Point]::new(99, 87), [System.Drawing.Point]::new(98, 170)))
        $Surface.DrawLine($pen, 46, 170, 119, 170); $Surface.DrawLine($pen, 80, 97, 145, 159)
      }
      'stock-market-india' {
        $Surface.DrawLine($pen, 38, 155, 38, 59); $Surface.FillRectangle($brush, 27, 90, 22, 45)
        $Surface.DrawLine($pen, 82, 145, 82, 32); $Surface.FillRectangle($brush, 71, 55, 22, 60)
        $Surface.DrawLine($pen, 126, 132, 126, 50); $Surface.FillRectangle($brush, 115, 68, 22, 38)
        $Surface.DrawLine($pen, 170, 107, 170, 18); $Surface.FillRectangle($brush, 159, 40, 22, 45)
      }
      'mutual-funds-india' {
        $Surface.DrawEllipse($pen, 34, 98, 62, 62); $Surface.DrawEllipse($pen, 74, 70, 62, 62)
        $Surface.DrawEllipse($pen, 114, 42, 62, 62); $Surface.DrawLine($pen, 39, 58, 161, 23)
        $Surface.DrawLine($pen, 161, 23, 142, 21); $Surface.DrawLine($pen, 161, 23, 152, 42)
      }
      'bonds-reits-debt-india' {
        $Surface.DrawRectangle($pen, 49, 21, 102, 150); $Surface.DrawLine($pen, 69, 52, 130, 52)
        $Surface.DrawLine($pen, 69, 76, 120, 76); $Surface.DrawEllipse($pen, 77, 101, 48, 48)
        $Surface.DrawLine($pen, 87, 148, 74, 175); $Surface.DrawLine($pen, 113, 148, 126, 175)
      }
      'loans-for-life-india' {
        $Surface.DrawLines($pen, [System.Drawing.Point[]]@([System.Drawing.Point]::new(33, 84), [System.Drawing.Point]::new(99, 29), [System.Drawing.Point]::new(167, 84)))
        $Surface.DrawRectangle($pen, 52, 84, 97, 86); $Surface.DrawRectangle($pen, 88, 117, 26, 53)
        $Surface.DrawEllipse($pen, 91, 20, 16, 16)
      }
      cycling {
        $Surface.DrawEllipse($pen, 18, 111, 62, 62); $Surface.DrawEllipse($pen, 122, 111, 62, 62)
        $Surface.DrawLines($pen, [System.Drawing.Point[]]@([System.Drawing.Point]::new(49, 142), [System.Drawing.Point]::new(82, 87), [System.Drawing.Point]::new(153, 142), [System.Drawing.Point]::new(49, 142)))
        $Surface.DrawLine($pen, 82, 87, 111, 142); $Surface.DrawLine($pen, 111, 142, 153, 142)
        $Surface.DrawLine($pen, 82, 87, 69, 73); $Surface.DrawLine($pen, 137, 79, 151, 142)
      }
      yoga {
        $Surface.FillEllipse($brush, 87, 22, 26, 26); $Surface.DrawArc($pen, 58, 55, 84, 83, 8, 165)
        $Surface.DrawArc($pen, 30, 116, 141, 57, 0, 180); $Surface.DrawLine($pen, 88, 89, 64, 130)
        $Surface.DrawLine($pen, 112, 89, 137, 130)
      }
      'raising-a-child' {
        $Surface.FillEllipse($brush, 43, 35, 32, 32); $Surface.FillEllipse($brush, 130, 65, 24, 24)
        $Surface.DrawLine($pen, 59, 72, 59, 151); $Surface.DrawLine($pen, 142, 92, 142, 151)
        $Surface.DrawLine($pen, 59, 94, 101, 115); $Surface.DrawLine($pen, 101, 115, 142, 101)
        $Surface.DrawLine($pen, 59, 151, 43, 181); $Surface.DrawLine($pen, 142, 151, 154, 180)
      }
      running {
        $Surface.FillEllipse($brush, 100, 20, 27, 27); $Surface.DrawLine($pen, 105, 61, 82, 107)
        $Surface.DrawLine($pen, 82, 107, 128, 125); $Surface.DrawLine($pen, 128, 125, 155, 172)
        $Surface.DrawLine($pen, 82, 107, 56, 146); $Surface.DrawLine($pen, 56, 146, 22, 160)
        $Surface.DrawLine($pen, 100, 76, 150, 82); $Surface.DrawLine($pen, 92, 82, 47, 61)
      }
      calisthenics {
        $Surface.DrawLine($pen, 25, 27, 175, 27); $Surface.DrawLine($pen, 38, 27, 38, 172)
        $Surface.DrawLine($pen, 162, 27, 162, 172); $Surface.FillEllipse($brush, 88, 70, 24, 24)
        $Surface.DrawLine($pen, 100, 96, 100, 147); $Surface.DrawLine($pen, 100, 103, 62, 56)
        $Surface.DrawLine($pen, 100, 103, 138, 56); $Surface.DrawLine($pen, 100, 147, 70, 179)
        $Surface.DrawLine($pen, 100, 147, 130, 179)
      }
      geopolitics {
        $Surface.DrawEllipse($pen, 21, 21, 158, 158); $Surface.DrawEllipse($pen, 60, 21, 80, 158)
        $Surface.DrawLine($pen, 22, 100, 178, 100); $Surface.DrawArc($pen, 22, 55, 156, 89, 0, 180)
      }
      'body-language' {
        $Surface.DrawArc($pen, 20, 39, 76, 110, 60, 255); $Surface.DrawArc($pen, 105, 39, 76, 110, 225, 255)
        $Surface.DrawLine($pen, 87, 71, 100, 79); $Surface.DrawLine($pen, 113, 71, 100, 79)
        $Surface.DrawLine($pen, 73, 161, 100, 178); $Surface.DrawLine($pen, 127, 161, 100, 178)
      }
      default { throw "No spine icon defined for $CourseId" }
    }
  } finally {
    $brush.Dispose()
    $pen.Dispose()
    $Surface.Restore($state)
  }
}

$courseIndex = 0
foreach ($course in $courses) {
  $spine = New-Object System.Drawing.Bitmap(256, 1600)
  $graphics = [System.Drawing.Graphics]::FromImage($spine)
  try {
    $graphics.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::HighQuality
    $graphics.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
    $graphics.TextRenderingHint = [System.Drawing.Text.TextRenderingHint]::AntiAliasGridFit

    $scheme = $courseSchemes[$course.id].Split('|')
    $baseColor = [System.Drawing.ColorTranslator]::FromHtml($scheme[0])
    $lightSpine = ($courseIndex % 6) -eq 2
    $bookColor = if ($lightSpine) {
      [System.Drawing.Color]::FromArgb(
        [int](185 + $baseColor.R * 0.14),
        [int](180 + $baseColor.G * 0.14),
        [int](170 + $baseColor.B * 0.14)
      )
    } else { $baseColor }
    $letterColor = if ($lightSpine) { [System.Drawing.Color]::FromArgb(38, 39, 42) } else { [System.Drawing.Color]::FromArgb(239, 230, 210) }
    $bookBrush = New-Object System.Drawing.SolidBrush($bookColor)
    $letterBrush = New-Object System.Drawing.SolidBrush($letterColor)
    $wearBrush = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(19, $letterColor))
    $seamBrush = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(145, 18, 20, 24))
    try {
      $graphics.FillRectangle($bookBrush, 0, 0, 256, 1600)
      $random = New-Object System.Random(1977 + $courseIndex * 71)
      for ($grain = 0; $grain -lt 260; $grain++) {
        $x = $random.Next(14, 244)
        $y = $random.Next(15, 1585)
        $graphics.FillRectangle($wearBrush, $x, $y, $random.Next(1, 3), $random.Next(2, 28))
      }

      Draw-CourseMark -Surface $graphics -CourseId $course.id -Ink $letterColor
      $graphics.FillRectangle($seamBrush, 0, 0, 8, 1600)
      $graphics.FillRectangle($seamBrush, 248, 0, 8, 1600)
      $graphics.FillRectangle($wearBrush, 18, 20, 2, 1560)
      $graphics.FillRectangle($wearBrush, 236, 20, 2, 1560)

      $label = if ($course.shortTitle) { $course.shortTitle } else { $course.title }
      $fontSize = 88
      do {
        $font = New-Object System.Drawing.Font($scheme[1], $fontSize, [System.Drawing.FontStyle]::Regular, [System.Drawing.GraphicsUnit]::Pixel)
        $measured = $graphics.MeasureString($label, $font)
        if ($measured.Width -le 940 -or $fontSize -le 42) { break }
        $font.Dispose()
        $fontSize -= 2
      } while ($true)
      try {
        $titleBottom = [single](1020 + $measured.Width / 2)
        $graphics.TranslateTransform([single]((256 - $measured.Height) / 2), $titleBottom)
        $graphics.RotateTransform(-90)
        $graphics.DrawString($label, $font, $letterBrush, 0, 0)
        $graphics.ResetTransform()
      } finally { $font.Dispose() }
    } finally {
      $bookBrush.Dispose()
      $letterBrush.Dispose()
      $wearBrush.Dispose()
      $seamBrush.Dispose()
    }

    $spine.Save((Join-Path $outputDir ($course.id + '.jpg')), $jpegCodec, $quality)
  } finally {
    $graphics.Dispose()
    $spine.Dispose()
  }
  $courseIndex++
}

Write-Output "Generated $($courses.Count) course spine images."
