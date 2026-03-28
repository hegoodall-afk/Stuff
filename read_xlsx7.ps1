Add-Type -AssemblyName System.IO.Compression.FileSystem
$path = 'c:\Users\hegoo\OneDrive\Desktop\Stuff-1\ScamWizards.xlsx'
$zip = [System.IO.Compression.ZipFile]::OpenRead($path)

# Shared strings
$ssEntry = $zip.Entries | Where-Object { $_.FullName -eq 'xl/sharedStrings.xml' }
$ssReader = New-Object System.IO.StreamReader($ssEntry.Open())
$ssXml = [xml]$ssReader.ReadToEnd()
$ssReader.Close()
$ssNs = New-Object System.Xml.XmlNamespaceManager($ssXml.NameTable)
$ssNs.AddNamespace('x','http://schemas.openxmlformats.org/spreadsheetml/2006/main')
$shared = @()
foreach ($si in $ssXml.SelectNodes('//x:si',$ssNs)) { $shared += $si.InnerText }

# Rels - build map from rId to sheet file
$relsEntry = $zip.Entries | Where-Object { $_.FullName -eq 'xl/_rels/workbook.xml.rels' }
$relsReader = New-Object System.IO.StreamReader($relsEntry.Open())
$relsXml = [xml]$relsReader.ReadToEnd()
$relsReader.Close()

$rels = @{}
foreach ($rel in $relsXml.Relationships.Relationship) {
    if ($rel.Type -like '*worksheet*') {
        $rels[$rel.Id] = 'xl/' + $rel.Target
    }
}
Write-Output "Rels found: $($rels.Count)"
foreach ($k in $rels.Keys) { Write-Output "  $k => $($rels[$k])" }

# Workbook - get sheet names with rIds
$wbEntry = $zip.Entries | Where-Object { $_.FullName -eq 'xl/workbook.xml' }
$wbReader = New-Object System.IO.StreamReader($wbEntry.Open())
$wbXml = [xml]$wbReader.ReadToEnd()
$wbReader.Close()

foreach ($sheet in $wbXml.workbook.sheets.sheet) {
    $name = $sheet.name
    # Try both attribute name forms
    $rid = $sheet.GetAttribute('id','http://schemas.openxmlformats.org/officeDocument/2006/relationships')
    if (-not $rid) { $rid = $sheet.GetAttributeNode('r:id')?.Value }
    Write-Output "Sheet: $name, rId: $rid"
    $target = $rels[$rid]
    if (-not $target) {
        # Try finding by sheet number in order
        Write-Output "  (rId not found in rels)"
        continue
    }
    Write-Output "  Target: $target"
    $shEntry = $zip.Entries | Where-Object { $_.FullName -eq $target }
    if (-not $shEntry) { Write-Output "  (file not found: $target)"; continue }
    $shReader = New-Object System.IO.StreamReader($shEntry.Open())
    $shXml = [xml]$shReader.ReadToEnd()
    $shReader.Close()
    $shNs = New-Object System.Xml.XmlNamespaceManager($shXml.NameTable)
    $shNs.AddNamespace('x','http://schemas.openxmlformats.org/spreadsheetml/2006/main')
    $rowCount = 0
    foreach ($row in $shXml.SelectNodes('//x:row',$shNs)) {
        $cells = @()
        foreach ($c in $row.SelectNodes('x:c',$shNs)) {
            $t = $c.GetAttribute('t')
            $vNode = $c.SelectSingleNode('x:v',$shNs)
            $val = if ($vNode) { $vNode.InnerText } else { '' }
            if ($t -eq 's' -and $val -ne '') { $val = $shared[[int]$val] }
            $cells += $val
        }
        $rowCount++
        if ($rowCount -le 50) { Write-Output "  ROW: $($cells -join ' | ')" }
    }
    Write-Output "  Total rows: $rowCount"
}
$zip.Dispose()
