# Original social preview artwork, rendered locally with Windows GDI+.
Add-Type -AssemblyName System.Drawing
$ogBitmap = [Drawing.Bitmap]::new(1200, 630)
$ogCanvas = [Drawing.Graphics]::FromImage($ogBitmap)
$ogCanvas.SmoothingMode = [Drawing.Drawing2D.SmoothingMode]::AntiAlias
$ogCanvas.TextRenderingHint = [Drawing.Text.TextRenderingHint]::AntiAliasGridFit
$ogBackground = [Drawing.ColorTranslator]::FromHtml('#0b0d11')
$ogCanvas.Clear($ogBackground)
$ogWhite = [Drawing.SolidBrush]::new([Drawing.ColorTranslator]::FromHtml('#eeeff4'))
$ogMuted = [Drawing.SolidBrush]::new([Drawing.ColorTranslator]::FromHtml('#969ca9'))
$ogAccent = [Drawing.SolidBrush]::new([Drawing.ColorTranslator]::FromHtml('#b0bfff'))
$ogGridPen = [Drawing.Pen]::new([Drawing.ColorTranslator]::FromHtml('#1d2432'), 1)
for ($ogIndex = 720; $ogIndex -lt 1200; $ogIndex += 32) { $ogCanvas.DrawLine($ogGridPen, $ogIndex, 0, $ogIndex, 630) }
for ($ogIndex = 0; $ogIndex -lt 630; $ogIndex += 32) { $ogCanvas.DrawLine($ogGridPen, 720, $ogIndex, 1200, $ogIndex) }
$ogCanvas.DrawString('p.', [Drawing.Font]::new('Segoe UI', 36, [Drawing.FontStyle]::Bold), $ogAccent, 65, 42)
$ogCanvas.DrawString('PHATNBT / PORTFOLIO', [Drawing.Font]::new('Consolas', 12), $ogMuted, 70, 142)
$ogCanvas.DrawString('Nguyễn Bảo', [Drawing.Font]::new('Segoe UI', 46, [Drawing.FontStyle]::Bold), $ogWhite, 62, 198)
$ogCanvas.DrawString('Tiến Phát.', [Drawing.Font]::new('Segoe UI', 46, [Drawing.FontStyle]::Bold), $ogWhite, 62, 280)
$ogCanvas.DrawString('Software, systems, and everything in between.', [Drawing.Font]::new('Segoe UI', 17), $ogMuted, 68, 403)
$ogCanvas.DrawString('COMPUTER ENGINEERING  /  UIT - VNU-HCM', [Drawing.Font]::new('Consolas', 12), $ogAccent, 70, 532)
$ogChipBrush = [Drawing.SolidBrush]::new([Drawing.ColorTranslator]::FromHtml('#1c2439'))
$ogChipPen = [Drawing.Pen]::new([Drawing.ColorTranslator]::FromHtml('#7d8dbb'), 2)
$ogPoints = [Drawing.Point[]]@([Drawing.Point]::new(800,310), [Drawing.Point]::new(950,220), [Drawing.Point]::new(1100,310), [Drawing.Point]::new(950,400))
$ogCanvas.FillPolygon($ogChipBrush, $ogPoints)
$ogCanvas.DrawPolygon($ogChipPen, $ogPoints)
$ogCanvas.DrawString('p.', [Drawing.Font]::new('Segoe UI', 36, [Drawing.FontStyle]::Bold), $ogAccent, 918, 267)
$ogOutput = Join-Path (Split-Path $PSScriptRoot -Parent) 'public/og.png'
$ogBitmap.Save($ogOutput, [Drawing.Imaging.ImageFormat]::Png)
$ogCanvas.Dispose()
$ogBitmap.Dispose()
Write-Output 'Generated public/og.png (1200 x 630).'
