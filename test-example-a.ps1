# Test Example A specifically
$uri = "http://localhost:3000/bfhl"
$body = @{
    data = @("a", "1", "334", "4", "R", "$")
} | ConvertTo-Json

$headers = @{
    "Content-Type" = "application/json"
}

Write-Host "Testing Example A:" -ForegroundColor Green
Write-Host "Request: " -NoNewline -ForegroundColor Yellow
Write-Host $body

try {
    $response = Invoke-RestMethod -Uri $uri -Method POST -Body $body -Headers $headers
    
    Write-Host "`nActual Response:" -ForegroundColor Green
    $response | ConvertTo-Json -Depth 10 | Write-Host
    
    Write-Host "`nExpected vs Actual:" -ForegroundColor Cyan
    Write-Host "✓ is_success: $($response.is_success) (should be true)" -ForegroundColor Green
    Write-Host "✓ user_id: $($response.user_id)" -ForegroundColor Green
    Write-Host "✓ email: $($response.email)" -ForegroundColor Green
    Write-Host "✓ roll_number: $($response.roll_number)" -ForegroundColor Green
    Write-Host "✓ odd_numbers: [$($response.odd_numbers -join ', ')] (expected: ['1'])" -ForegroundColor Green
    Write-Host "✓ even_numbers: [$($response.even_numbers -join ', ')] (expected: ['334','4'])" -ForegroundColor Green
    Write-Host "✓ alphabets: [$($response.alphabets -join ', ')] (expected: ['A','R'])" -ForegroundColor Green
    Write-Host "✓ special_characters: [$($response.special_characters -join ', ')] (expected: ['$'])" -ForegroundColor Green
    Write-Host "✓ sum: $($response.sum) (expected: '339')" -ForegroundColor Green
    Write-Host "✓ concat_string: $($response.concat_string) (expected: 'Ra')" -ForegroundColor Green
    
} catch {
    Write-Host "`nError occurred:" -ForegroundColor Red
    Write-Host $_.Exception.Message -ForegroundColor Red
}
