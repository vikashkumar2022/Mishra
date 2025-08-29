# PowerShell script to test BFHL API
$uri = "http://localhost:3000/bfhl"
$body = @{
    data = @("a", "1", "334", "4", "R", "$")
} | ConvertTo-Json

$headers = @{
    "Content-Type" = "application/json"
}

Write-Host "Testing BFHL API POST endpoint..." -ForegroundColor Green
Write-Host "URL: $uri" -ForegroundColor Yellow
Write-Host "Request Body: $body" -ForegroundColor Yellow

try {
    $response = Invoke-RestMethod -Uri $uri -Method POST -Body $body -Headers $headers
    Write-Host "`nAPI Response:" -ForegroundColor Green
    $response | ConvertTo-Json -Depth 10 | Write-Host
    
    Write-Host "`nTest Results:" -ForegroundColor Cyan
    Write-Host "✓ Status: $($response.is_success)" -ForegroundColor Green
    Write-Host "✓ User ID: $($response.user_id)" -ForegroundColor Green
    Write-Host "✓ Email: $($response.email)" -ForegroundColor Green
    Write-Host "✓ Roll Number: $($response.roll_number)" -ForegroundColor Green
    Write-Host "✓ Odd Numbers: $($response.odd_numbers -join ', ')" -ForegroundColor Green
    Write-Host "✓ Even Numbers: $($response.even_numbers -join ', ')" -ForegroundColor Green
    Write-Host "✓ Alphabets: $($response.alphabets -join ', ')" -ForegroundColor Green
    Write-Host "✓ Special Characters: $($response.special_characters -join ', ')" -ForegroundColor Green
    Write-Host "✓ Sum: $($response.sum)" -ForegroundColor Green
    Write-Host "✓ Concat String: $($response.concat_string)" -ForegroundColor Green
    
} catch {
    Write-Host "`nError occurred:" -ForegroundColor Red
    Write-Host $_.Exception.Message -ForegroundColor Red
}
