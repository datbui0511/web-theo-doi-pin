import { batteryLogsData, vehiclesData } from "@/lib/data";
import { Link } from "wouter";
import { ArrowLeft, TrendingDown, TrendingUp, Clock, Zap } from "lucide-react";

export default function Reports() {
  const sortedLogs = [...batteryLogsData].sort((a, b) => new Date(b.endTime).getTime() - new Date(a.endTime).getTime());

  const getVehicleInfo = (vehicleId: string) => {
    return vehiclesData.find(v => v.id === vehicleId);
  };

  // Tính toán thống kê
  const totalLogs = batteryLogsData.length;
  const uniqueVehicles = new Set(batteryLogsData.map(l => l.vehicleId)).size;
  const avgChargingTime = Math.round(batteryLogsData.reduce((sum, log) => sum + log.chargingDuration, 0) / totalLogs);
  const totalEnergyCharged = Math.round(batteryLogsData.reduce((sum, log) => sum + (log.endBattery - log.startBattery), 0) / totalLogs * 10) / 10;

  return (
    <div className="min-h-screen bg-gradient-to-b from-emerald-50 via-white to-emerald-50">
      <header className="bg-white border-b border-emerald-200 sticky top-0 z-40 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center gap-4">
            <Link href="/" className="inline-flex items-center gap-2 text-emerald-600 hover:text-emerald-700 transition-colors font-medium">
              <ArrowLeft className="w-5 h-5" />
              Quay lại
            </Link>
            <div className="flex-1">
              <h1 className="text-3xl font-bold text-gray-900">Báo cáo lịch sử sạc pin</h1>
              <p className="text-gray-600 text-sm mt-1">Tổng {batteryLogsData.length} bản ghi</p>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Summary Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-xl border border-gray-200 p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm font-medium">Tổng bản ghi</p>
                <p className="text-4xl font-bold text-emerald-600 mt-2">{totalLogs}</p>
              </div>
              <Clock className="w-10 h-10 text-emerald-200" />
            </div>
          </div>
          <div className="bg-white rounded-xl border border-gray-200 p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm font-medium">Xe được theo dõi</p>
                <p className="text-4xl font-bold text-blue-600 mt-2">{uniqueVehicles}</p>
              </div>
              <TrendingUp className="w-10 h-10 text-blue-200" />
            </div>
          </div>
          <div className="bg-white rounded-xl border border-gray-200 p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm font-medium">Thời gian sạc TB</p>
                <p className="text-4xl font-bold text-yellow-600 mt-2">{avgChargingTime}<span className="text-lg">p</span></p>
              </div>
              <TrendingDown className="w-10 h-10 text-yellow-200" />
            </div>
          </div>
          <div className="bg-white rounded-xl border border-gray-200 p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm font-medium">Pin sạc TB</p>
                <p className="text-4xl font-bold text-green-600 mt-2">{totalEnergyCharged}<span className="text-lg">%</span></p>
              </div>
              <Zap className="w-10 h-10 text-green-200" />
            </div>
          </div>
        </div>

        {/* Logs Table */}
        <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-gray-50 border-b border-gray-200">
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Xe</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Thời gian bắt đầu</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Thời gian kết thúc</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Pin bắt đầu</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Pin kết thúc</th>
                </tr>
              </thead>
              <tbody>
                {sortedLogs.map((log, index) => {
                  const vehicle = getVehicleInfo(log.vehicleId);
                  const batteryIncrease = log.endBattery - log.startBattery;

                  return (
                    <tr key={log.id} className={`border-b border-gray-200 ${index % 2 === 0 ? "bg-white" : "bg-gray-50"} hover:bg-emerald-50 transition-colors`}>
                      <td className="px-6 py-4">
                        <div>
                          <p className="font-semibold text-gray-900">{vehicle?.licensePlate || log.vehicleId}</p>
                          <p className="text-xs text-gray-600">{vehicle?.type || "N/A"}</p>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <p className="text-sm text-gray-900 font-medium">{log.startTime}</p>
                      </td>
                      <td className="px-6 py-4">
                        <p className="text-sm text-gray-900 font-medium">{log.endTime}</p>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-2">
                          <span className="text-sm font-bold text-gray-900">{log.startBattery}%</span>
                          <div className="w-16 bg-gray-200 rounded-full h-2">
                            <div
                              className="h-2 rounded-full bg-red-500"
                              style={{ width: `${log.startBattery}%` }}
                            ></div>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-2">
                          <span className="text-sm font-bold text-gray-900">{log.endBattery}%</span>
                          <div className="w-16 bg-gray-200 rounded-full h-2">
                            <div
                              className="h-2 rounded-full bg-emerald-500"
                              style={{ width: `${log.endBattery}%` }}
                            ></div>
                          </div>
                        </div>
                      </td>

                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </div>
  );
}
