param([string]$SheetFile)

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

$shEntry = $zip.Entries | Where-Object { $_.FullName -eq $SheetFile }
$shReader = New-Object System.IO.StreamReader($shEntry.Open())
$shXml = [xml]$shReader.ReadToEnd()
$shReader.Close()
$shNs = New-Object System.Xml.XmlNamespaceManager($shXml.NameTable)
$shNs.AddNamespace('x','http://schemas.openxmlformats.org/spreadsheetml/2006/main')
foreach ($row in $shXml.SelectNodes('//x:row',$shNs)) {
    $cells = @()
    foreach ($c in $row.SelectNodes('x:c',$shNs)) {
        $t = $c.GetAttribute('t')
        $vNode = $c.SelectSingleNode('x:v',$shNs)
        $val = if ($vNode) { $vNode.InnerText } else { '' }
        if ($t -eq 's' -and $val -ne '') { $val = $shared[[int]$val] }
        $cells += $val
    }
    $line = ($cells -join ' | ')
    if ($line -notmatch '^\s*(\|\s*)*$') { Write-Output $line }
}
$zip.Dispose()
