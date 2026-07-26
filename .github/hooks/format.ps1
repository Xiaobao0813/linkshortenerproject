$input = [Console]::In.ReadToEnd()
$data = $input | ConvertFrom-Json
if ($data.toolName -eq "create" -or $data.toolName -eq "edit") {
    npx prettier --write .
}
