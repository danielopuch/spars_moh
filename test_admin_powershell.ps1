try {
    Write-Host "🔍 Testing backend server on port 3002..." -ForegroundColor Cyan
    
    # Test health endpoint
    $healthResponse = Invoke-RestMethod -Uri "http://localhost:3002/health" -Method Get
    Write-Host "✅ Health endpoint working:" -ForegroundColor Green
    Write-Host ($healthResponse | ConvertTo-Json -Depth 3) -ForegroundColor Yellow
    
    # Test admin login
    Write-Host "`n🔑 Testing admin login..." -ForegroundColor Cyan
    $loginData = @{
        username = "admin"
        password = "Admin123!"
    } | ConvertTo-Json
    
    $loginResponse = Invoke-RestMethod -Uri "http://localhost:3002/api/auth/login" -Method Post -Body $loginData -ContentType "application/json"
    Write-Host "✅ Admin login successful:" -ForegroundColor Green
    Write-Host ($loginResponse | ConvertTo-Json -Depth 3) -ForegroundColor Yellow
    
    Write-Host "`n🎉 All tests passed! Admin credentials are working correctly." -ForegroundColor Green
    Write-Host "🔑 Username: admin" -ForegroundColor White
    Write-Host "🔑 Password: Admin123!" -ForegroundColor White
    
} catch {
    Write-Host "❌ Error: $($_.Exception.Message)" -ForegroundColor Red
    Write-Host "💡 Make sure the backend server is running on port 3002" -ForegroundColor Yellow
}
