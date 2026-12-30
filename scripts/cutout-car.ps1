Add-Type -AssemblyName System.Drawing
$root = Split-Path -Parent $PSScriptRoot
$source = [System.Drawing.Image]::FromFile((Join-Path $root 'assets\venue-source.png'))
$outline = New-Object System.Drawing.Drawing2D.GraphicsPath
function Add-Curve($x1,$y1,$x2,$y2,$x3,$y3,$x4,$y4) {
  $outline.AddBezier($x1,$y1,$x2,$y2,$x3,$y3,$x4,$y4)
}
Add-Curve 22 283 19 232 29 177 49 144
Add-Curve 49 144 70 110 97 91 146 77
Add-Curve 146 77 167 48 205 43 260 42
Add-Curve 260 42 370 40 501 38 566 44
Add-Curve 566 44 593 47 607 54 614 69
Add-Curve 614 69 633 76 649 91 666 109
Add-Curve 666 109 692 138 714 170 743 199
Add-Curve 743 199 803 207 867 224 905 247
Add-Curve 905 247 924 259 932 277 934 300
Add-Curve 934 300 936 320 936 340 938 357
Add-Curve 938 357 939 379 933 397 920 409
Add-Curve 920 409 908 418 879 423 851 428
Add-Curve 851 428 840 450 826 460 807 459
Add-Curve 807 459 789 459 776 451 767 440
Add-Curve 767 440 716 440 658 439 595 434
Add-Curve 595 434 584 467 562 486 527 486
Add-Curve 527 486 489 485 461 460 454 412
Add-Curve 454 412 356 400 247 384 165 369
Add-Curve 165 369 156 406 139 429 104 429
Add-Curve 104 429 69 429 48 400 45 360
Add-Curve 45 360 36 350 28 334 26 318
Add-Curve 26 318 24 307 22 296 22 283
$outline.CloseFigure()
$large = New-Object System.Drawing.Bitmap 2880,1554,([System.Drawing.Imaging.PixelFormat]::Format32bppArgb)
$drawing = [System.Drawing.Graphics]::FromImage($large)
$drawing.ScaleTransform(3,3)
$drawing.SetClip($outline)
$drawing.DrawImage($source, 0, 0, 960, 518)
$drawing.Dispose()
$result = New-Object System.Drawing.Bitmap 930,460,([System.Drawing.Imaging.PixelFormat]::Format32bppArgb)
$resize = [System.Drawing.Graphics]::FromImage($result)
$resize.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
$resize.PixelOffsetMode = [System.Drawing.Drawing2D.PixelOffsetMode]::HighQuality
$resize.DrawImage($large, (New-Object System.Drawing.Rectangle 0,0,930,460), (New-Object System.Drawing.Rectangle 30,105,2790,1380), [System.Drawing.GraphicsUnit]::Pixel)
$result.Save((Join-Path $root 'assets\venue-cutout.png'), [System.Drawing.Imaging.ImageFormat]::Png)
$resize.Dispose()
$result.Dispose()
$large.Dispose()
$outline.Dispose()
$source.Dispose()
