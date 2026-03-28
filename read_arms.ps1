Add-Type -AssemblyName System.IO.Compression.FileSystem
Copy-Item 'c:\Users\hegoo\OneDrive\Desktop\Stuff-1\ScamWizards.xlsx' 'c:\Users\hegoo\AppData\Local\Temp\sw_tmp.xlsx' -Force
$path = 'c:\Users\hegoo\AppData\Local\Temp\sw_tmp.xlsx'
$zip = [System.IO.Compression.ZipFile]::OpenRead($path)

$ssEntry = $zip.Entries | Where-Object { $_.FullName -eq 'xl/sharedStrings.xml' }
$ssXml = [xml](New-Object System.IO.StreamReader($ssEntry.Open())).ReadToEnd()
$ssNs = New-Object System.Xml.XmlNamespaceManager($ssXml.NameTable)
$ssNs.AddNamespace('x','http://schemas.openxmlformats.org/spreadsheetml/2006/main')
$shared = @()
foreach ($si in $ssXml.SelectNodes('//x:si',$ssNs)) { $shared += $si.InnerText }

$relsEntry = $zip.Entries | Where-Object { $_.FullName -eq 'xl/_rels/workbook.xml.rels' }
$relsXml = [xml](New-Object System.IO.StreamReader($relsEntry.Open())).ReadToEnd()
$relsNs = New-Object System.Xml.XmlNamespaceManager($relsXml.NameTable)
$relsNs.AddNamespace('r','http://schemas.openxmlformats.org/package/2006/relationships')
$rels = @{}
foreach ($rel in $relsXml.SelectNodes('//r:Relationship',$relsNs)) { $rels[$rel.Id] = $rel.Target }

$wbEntry = $zip.Entries | Where-Object { $_.FullName -eq 'xl/workbook.xml' }
$wbXml = [xml](New-Object System.IO.StreamReader($wbEntry.Open())).ReadToEnd()
$wbNs = New-Object System.Xml.XmlNamespaceManager($wbXml.NameTable)
$wbNs.AddNamespace('x','http://schemas.openxmlformats.org/spreadsheetml/2006/main')
$wbNs.AddNamespace('r','http://schemas.openxmlformats.org/officeDocument/2006/relationships')

function ColLetterToIndex($letters) {
  $idx = 0
  foreach ($ch in $letters.ToCharArray()) {
    $idx = $idx * 26 + ([int][char]$ch - [int][char]'A' + 1)
  }
  return $idx - 1
}

foreach ($sheet in $wbXml.SelectNodes('//x:sheet',$wbNs)) {
  $name = $sheet.GetAttribute('name')
  if ($name -notlike '*Arms*') { continue }
  Write-Output "=== Sheet: $name ==="
  $rid = $sheet.GetAttribute('id','http://schemas.openxmlformats.org/officeDocument/2006/relationships')
  $target = 'xl/' + $rels[$rid]
  $shEntry = $zip.Entries | Where-Object { $_.FullName -eq $target }
  $shXml = [xml](New-Object System.IO.StreamReader($shEntry.Open())).ReadToEnd()
  $shNs = New-Object System.Xml.XmlNamespaceManager($shXml.NameTable)
  $shNs.AddNamespace('x','http://schemas.openxmlformats.org/spreadsheetml/2006/main')
  foreach ($row in $shXml.SelectNodes('//x:row',$shNs)) {
    # Build a 10-element array (columns A-J)
    $cells = @('','','','','','','','','','')
    foreach ($c in $row.SelectNodes('x:c',$shNs)) {
      $ref = $c.GetAttribute('r')   # e.g. "A3", "F3"
      $colLetters = $ref -replace '\d+',''
      $colIdx = ColLetterToIndex $colLetters
      $t = $c.GetAttribute('t')
      $vNode = $c.SelectSingleNode('x:v',$shNs)
      $val = if ($vNode) { $vNode.InnerText } else { '' }
      if ($t -eq 's' -and $val -ne '') { $val = $shared[[int]$val] }
      if ($colIdx -lt $cells.Count) { $cells[$colIdx] = $val }
    }
    # Output: A | B | C | D | E | F | G | H
    Write-Output ("A:{0} | B:{1} | C:{2} | D:{3} | E:{4} | F:{5} | G:{6} | H:{7}" -f $cells[0],$cells[1],$cells[2],$cells[3],$cells[4],$cells[5],$cells[6],$cells[7])
  }
}
$zip.Dispose()
