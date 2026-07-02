import { vehiclesData, driversData, getVehicleStatusColor, getVehicleStatusLabel } from "@/lib/data";
import { Link } from "wouter";
import { Zap, Users, Truck, AlertCircle, Gauge, Activity, Leaf, TrendingUp, MapPin, BarChart3 } from "lucide-react";

// BƯỚC 1: Thêm dòng import này vào phần đầu của file
import VehicleMap from "@/components/VehicleMap";

export default function Home() {
  const totalVehicles = vehiclesData.length;
  const totalDrivers = driversData.length;
  const criticalBattery = vehiclesData.filter(v => v.currentBattery < 20).length;
  const warningBattery = vehiclesData.filter(v => v.currentBattery >= 20 && v.currentBattery < 50).length;
  const activeVehicles = vehiclesData.filter(v => v.status === 'active').length;
  const chargingVehicles = vehiclesData.filter(v => v.status === 'charging').length;
  const avgBattery = Math.round(vehiclesData.reduce((sum, v) => sum + v.currentBattery, 0) / totalVehicles);
  const co2Saved = (totalVehicles * 12.5).toFixed(1);

  const lowBatteryVehicles = vehiclesData.filter(v => v.currentBattery < 30).sort((a, b) => a.currentBattery - b.currentBattery);

  // Energy consumption data by day
  const energyData = [
    { day: 'Thứ 2', consumption: 280 },
    { day: 'Thứ 3', consumption: 320 },
    { day: 'Thứ 4', consumption: 290 },
    { day: 'Thứ 5', consumption: 350 },
    { day: 'Thứ 6', consumption: 310 },
    { day: 'Thứ 7', consumption: 200 },
  ];

  const maxEnergy = Math.max(...energyData.map(d => d.consumption));

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section with Leaf Background */}
      <div className="relative overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: 'url(https://d2xsxph8kpxj0f.cloudfront.net/310419663032418753/BqkBMZ2MnLDMx3yq43LLoa/leaf-background-gradient-JSKY9pygt4m3MTtdRJ5mH8.webp)',
            backgroundAttachment: 'fixed'
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-b from-emerald-500/30 to-emerald-600/40"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left Side - Text */}
            <div className="text-white">
              <div className="flex items-center gap-3 mb-4">
                <Leaf className="w-8 h-8" />
                <span className="text-lg font-semibold">Green Logistics</span>
              </div>
              <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
                Smarter Fleet.<br />Greener Future.
              </h1>
              <p className="text-xl text-emerald-100 mb-8 leading-relaxed">
                Manage your electric fleet efficiently and drive sustainable growth.
              </p>
              <div className="flex flex-wrap gap-4">
                <div className="flex items-center gap-2 bg-white/20 backdrop-blur px-4 py-2 rounded-full">
                  <Leaf className="w-5 h-5" />
                  <span className="text-sm">Eco-Friendly Operations</span>
                </div>
                <div className="flex items-center gap-2 bg-white/20 backdrop-blur px-4 py-2 rounded-full">
                  <MapPin className="w-5 h-5" />
                  <span className="text-sm">Real-Time Tracking</span>
                </div>
                <div className="flex items-center gap-2 bg-white/20 backdrop-blur px-4 py-2 rounded-full">
                  <Zap className="w-5 h-5" />
                  <span className="text-sm">EV Health Monitoring</span>
                </div>
                <div className="flex items-center gap-2 bg-white/20 backdrop-blur px-4 py-2 rounded-full">
                  <BarChart3 className="w-5 h-5" />
                  <span className="text-sm">Smart Analytics</span>
                </div>
              </div>
              <p className="mt-8 text-emerald-100 flex items-center gap-2">
                <Leaf className="w-4 h-4" />
                Lower Emissions. Lower Costs. Stronger Tomorrow.
              </p>
            </div>

            {/* Right Side - Fleet Overview Stats */}
            <div className="grid grid-cols-2 gap-4">
              {/* Total Vehicles */}
              <div className="bg-white/95 backdrop-blur rounded-2xl p-6 border border-white/20">
                <p className="text-emerald-600 text-sm font-semibold mb-2">Total Vehicles</p>
                <p className="text-4xl font-bold text-gray-900">{totalVehicles}</p>
                <p className="text-xs text-gray-500 mt-2">Chiếc xe điện</p>
              </div>

              {/* Battery Status */}
              <div className="bg-white/95 backdrop-blur rounded-2xl p-6 border border-white/20">
                <p className="text-emerald-600 text-sm font-semibold mb-2">Battery Status</p>
                <div className="flex items-center gap-3">
                  <div className="relative w-16 h-16">
                    <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                      <circle cx="50" cy="50" r="45" fill="none" stroke="#e5e7eb" strokeWidth="8" />
                      <circle 
                        cx="50" 
                        cy="50" 
                        r="45" 
                        fill="none" 
                        stroke="#10b981" 
                        strokeWidth="8"
                        strokeDasharray={`${(avgBattery / 100) * 282.7} 282.7`}
                        strokeLinecap="round"
                      />
                    </svg>
                    <div className="absolute inset-0 flex items-center justify-center">
                      <span className="text-xl font-bold text-gray-900">{avgBattery}%</span>
                    </div>
                  </div>
                  <div className="text-sm">
                    <p className="text-gray-600">Average</p>
                    <p className="font-semibold text-gray-900">Charge Level</p>
                  </div>
                </div>
              </div>

              {/* CO2 Saved */}
              <div className="bg-white/95 backdrop-blur rounded-2xl p-6 border border-white/20">
                <p className="text-emerald-600 text-sm font-semibold mb-2">CO₂ Saved</p>
                <p className="text-3xl font-bold text-gray-900">{co2Saved}</p>
                <p className="text-xs text-gray-500 mt-2">Tons</p>
              </div>

              {/* Active Trips */}
              <div className="bg-white/95 backdrop-blur rounded-2xl p-6 border border-white/20">
                <p className="text-emerald-600 text-sm font-semibold mb-2">Active Trips</p>
                <p className="text-3xl font-bold text-gray-900">{activeVehicles}</p>
                <p className="text-xs text-gray-500 mt-2">On the road</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-40 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">🌿 Green Logistics</h1>
              <p className="text-emerald-600 mt-1 font-medium">Quản lý đội xe giao hàng điện thông minh</p>
            </div>
            <div className="text-right">
              <p className="text-sm text-gray-500">Cập nhật: 18/05/2025 14:30</p>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Fleet Status Section */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Fleet Status</h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            
            {/* BƯỚC 2: Fleet Map Visualization (Đã được thay thế bằng <VehicleMap />) */}
            <div className="bg-white rounded-xl border border-gray-200 p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Fleet Location</h3>
              <div className="w-full h-full min-h-[300px]">
                {/* Thành phần bản đồ xe được gọi ở đây */}
                <VehicleMap />
              </div>
            </div>

            {/* Energy Consumption Chart */}
            <div className="bg-white rounded-xl border border-gray-200 p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Energy Consumption</h3>
              <div className="flex items-end justify-around h-48 gap-2">
                {energyData.map((item, idx) => (
                  <div key={idx} className="flex flex-col items-center gap-2 flex-1">
                    <div className="w-full bg-gray-200 rounded-t-lg overflow-hidden">
                      <div 
                        className="bg-gradient-to-t from-emerald-500 to-emerald-400 w-full transition-all"
                        style={{ height: `${(item.consumption / maxEnergy) * 160}px` }}
                      ></div>
                    </div>
                    <p className="text-xs text-gray-600 font-medium">{item.day}</p>
                  </div>
                ))}
              </div>
              <p className="text-xs text-gray-500 mt-4 text-center">kWh consumption by day</p>
            </div>
          </div>
        </div>

        {/* KPI Cards - Row 1 */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {/* Total Vehicles */}
          <div className="bg-white rounded-xl border border-gray-200 p-6 hover:shadow-lg transition-all">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm font-medium">Tổng số xe</p>
                <p className="text-4xl font-bold text-emerald-600 mt-2">{totalVehicles}</p>
                <p className="text-xs text-gray-500 mt-2">Chiếc xe điện</p>
              </div>
              <div className="bg-emerald-100 p-4 rounded-lg">
                <Truck className="w-8 h-8 text-emerald-600" />
              </div>
            </div>
          </div>

          {/* Active Vehicles */}
          <div className="bg-white rounded-xl border border-gray-200 p-6 hover:shadow-lg transition-all">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm font-medium">Đang hoạt động</p>
                <p className="text-4xl font-bold text-blue-600 mt-2">{activeVehicles}</p>
                <p className="text-xs text-gray-500 mt-2">Xe đang giao hàng</p>
              </div>
              <div className="bg-blue-100 p-4 rounded-lg">
                <Activity className="w-8 h-8 text-blue-600" />
              </div>
            </div>
          </div>

          {/* Charging Vehicles */}
          <div className="bg-white rounded-xl border border-gray-200 p-6 hover:shadow-lg transition-all">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm font-medium">Đang sạc</p>
                <p className="text-4xl font-bold text-yellow-600 mt-2">{chargingVehicles}</p>
                <p className="text-xs text-gray-500 mt-2">Xe tại trạm sạc</p>
              </div>
              <div className="bg-yellow-100 p-4 rounded-lg">
                <Zap className="w-8 h-8 text-yellow-600" />
              </div>
            </div>
          </div>

          {/* Critical Battery */}
          <div className="bg-white rounded-xl border border-gray-200 p-6 hover:shadow-lg transition-all">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm font-medium">Cần sạc ngay</p>
                <p className="text-4xl font-bold text-red-600 mt-2">{criticalBattery}</p>
                <p className="text-xs text-gray-500 mt-2">Pin dưới 20%</p>
              </div>
              <div className="bg-red-100 p-4 rounded-lg">
                <AlertCircle className="w-8 h-8 text-red-600" />
              </div>
            </div>
          </div>
        </div>

        {/* Battery Status Summary */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          {/* Battery Distribution */}
          <div className="bg-white rounded-xl border border-gray-200 p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Phân bố pin</h3>
            <div className="space-y-3">
              <div>
                <div className="flex justify-between mb-1">
                  <span className="text-sm font-medium text-emerald-600">Tốt (≥50%)</span>
                  <span className="text-sm font-bold text-emerald-600">{vehiclesData.filter(v => v.currentBattery >= 50).length}</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div className="bg-emerald-600 h-2 rounded-full" style={{ width: `${(vehiclesData.filter(v => v.currentBattery >= 50).length / totalVehicles) * 100}%` }}></div>
                </div>
              </div>
              <div>
                <div className="flex justify-between mb-1">
                  <span className="text-sm font-medium text-yellow-600">Cảnh báo (20-50%)</span>
                  <span className="text-sm font-bold text-yellow-600">{warningBattery}</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div className="bg-yellow-600 h-2 rounded-full" style={{ width: `${(warningBattery / totalVehicles) * 100}%` }}></div>
                </div>
              </div>
              <div>
                <div className="flex justify-between mb-1">
                  <span className="text-sm font-medium text-red-600">Nguy hiểm (&lt;20%)</span>
                  <span className="text-sm font-bold text-red-600">{criticalBattery}</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div className="bg-red-600 h-2 rounded-full" style={{ width: `${(criticalBattery / totalVehicles) * 100}%` }}></div>
                </div>
              </div>
            </div>
          </div>

          {/* Drivers Info */}
          <div className="bg-white rounded-xl border border-gray-200 p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Đội tài xế</h3>
            <div className="space-y-3">
              <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg">
                <div className="flex items-center gap-2">
                  <Users className="w-5 h-5 text-blue-600" />
                  <span className="text-sm font-medium text-gray-700">Tổng tài xế</span>
                </div>
                <span className="text-2xl font-bold text-blue-600">{totalDrivers}</span>
              </div>
              <div className="text-sm text-gray-600 space-y-1">
                <p>✓ Tất cả tài xế đã được gán xe</p>
                <p>✓ Ca sáng: {driversData.filter(d => d.shift === 'Sáng').length} người</p>
                <p>✓ Ca chiều: {driversData.filter(d => d.shift === 'Chiều').length} người</p>
              </div>
            </div>
          </div>

          {/* System Status */}
          <div className="bg-white rounded-xl border border-gray-200 p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Trạng thái hệ thống</h3>
            <div className="space-y-3">
              <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
                <span className="text-sm font-medium text-gray-700">Hệ thống</span>
                <span className="inline-flex items-center gap-2">
                  <span className="w-2 h-2 bg-green-600 rounded-full"></span>
                  <span className="text-sm font-bold text-green-600">Bình thường</span>
                </span>
              </div>
              <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg">
                <span className="text-sm font-medium text-gray-700">Kết nối GPS</span>
                <span className="inline-flex items-center gap-2">
                  <span className="w-2 h-2 bg-blue-600 rounded-full"></span>
                  <span className="text-sm font-bold text-blue-600">Hoạt động</span>
                </span>
              </div>
              <div className="flex items-center justify-between p-3 bg-yellow-50 rounded-lg">
                <span className="text-sm font-medium text-gray-700">Cảnh báo</span>
                <span className="inline-flex items-center gap-2">
                  <span className="w-2 h-2 bg-yellow-600 rounded-full"></span>
                  <span className="text-sm font-bold text-yellow-600">{criticalBattery} xe</span>
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Low Battery Alert */}
        {lowBatteryVehicles.length > 0 && (
          <div className="bg-gradient-to-r from-red-50 to-orange-50 rounded-xl border border-red-200 p-6 mb-8">
            <div className="flex items-start gap-4">
              <AlertCircle className="w-6 h-6 text-red-600 flex-shrink-0 mt-1" />
              <div className="flex-1">
                <h3 className="text-lg font-semibold text-red-900 mb-3">⚠️ Cảnh báo: Xe cần sạc ngay</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                  {lowBatteryVehicles.map(vehicle => (
                    <div key={vehicle.id} className="bg-white rounded-lg p-3 border border-red-200">
                      <p className="font-semibold text-gray-900">{vehicle.licensePlate}</p>
                      <p className="text-sm text-gray-600">{vehicle.type}</p>
                      <div className="mt-2 flex items-center justify-between">
                        <span className="text-2xl font-bold text-red-600">{vehicle.currentBattery}%</span>
                        <span className="text-xs font-medium text-red-600">Tài xế: {vehicle.currentDriver}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Navigation Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <Link href="/vehicles" className="group">
            <div className="bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-xl p-6 text-white hover:shadow-xl transition-all cursor-pointer transform hover:scale-105">
              <Truck className="w-10 h-10 mb-3 opacity-90" />
              <h2 className="text-2xl font-bold mb-2">Quản lý xe</h2>
              <p className="text-emerald-100 text-sm">Xem chi tiết từng xe, pin, tài xế</p>
              <div className="mt-4 text-emerald-100 text-sm font-medium">→ Xem danh sách</div>
            </div>
          </Link>

          <Link href="/drivers" className="group">
            <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl p-6 text-white hover:shadow-xl transition-all cursor-pointer transform hover:scale-105">
              <Users className="w-10 h-10 mb-3 opacity-90" />
              <h2 className="text-2xl font-bold mb-2">Quản lý tài xế</h2>
              <p className="text-blue-100 text-sm">Thông tin tài xế, ca làm việc, xe được giao</p>
              <div className="mt-4 text-blue-100 text-sm font-medium">→ Xem danh sách</div>
            </div>
          </Link>

          <Link href="/reports" className="group">
            <div className="bg-gradient-to-br from-yellow-500 to-yellow-600 rounded-xl p-6 text-white hover:shadow-xl transition-all cursor-pointer transform hover:scale-105">
              <Gauge className="w-10 h-10 mb-3 opacity-90" />
              <h2 className="text-2xl font-bold mb-2">Báo cáo sạc pin</h2>
              <p className="text-yellow-100 text-sm">Lịch sử sạc, thống kê tiêu thụ pin</p>
              <div className="mt-4 text-yellow-100 text-sm font-medium">→ Xem báo cáo</div>
            </div>
          </Link>
        </div>
      </main>
    </div>
  );
}