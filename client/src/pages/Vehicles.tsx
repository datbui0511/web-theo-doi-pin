import { vehiclesData, getVehicleStatusColor, getVehicleStatusLabel } from "@/lib/data";
import { Link } from "wouter";
import { ArrowLeft, Battery, AlertCircle, CheckCircle, Plus, Edit2, Trash2, X } from "lucide-react";
import { useState } from "react";

export default function Vehicles() {
  const [vehicles, setVehicles] = useState(vehiclesData);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [deleteConfirm, setDeleteConfirm] = useState<string | null>(null);
  const [formData, setFormData] = useState<any>({
    licensePlate: "",
    type: "",
    currentBattery: 50,
    currentDriver: "",
    batteryCapacity: 60,
    kmPerPercent: 3,
    status: "active",
  });

  const sortedVehicles = [...vehicles].sort((a, b) => a.currentBattery - b.currentBattery);

  const handleOpenModal = (vehicle?: typeof vehicles[0]) => {
    if (vehicle) {
      setEditingId(vehicle.id);
      setFormData({
        licensePlate: vehicle.licensePlate,
        type: vehicle.type,
        currentBattery: vehicle.currentBattery,
        currentDriver: vehicle.currentDriver,
        batteryCapacity: vehicle.batteryCapacity,
        kmPerPercent: vehicle.kmPerPercent,
        status: vehicle.status,
      });
    } else {
      setEditingId(null);
      setFormData({
        licensePlate: "",
        type: "",
        currentBattery: 50,
        currentDriver: "",
        batteryCapacity: 60,
        kmPerPercent: 3,
        status: "active",
      });
    }
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEditingId(null);
  };

  const handleSave = () => {
    if (!formData.licensePlate || !formData.type || !formData.currentDriver) {
      alert("Vui lòng điền đầy đủ thông tin!");
      return;
    }

    if (editingId) {
      // Update
      setVehicles(vehicles.map(v => 
        v.id === editingId 
          ? { ...v, ...formData }
          : v
      ));
    } else {
      // Add
      const newVehicle = {
        id: Date.now().toString(),
        ...formData,
      };
      setVehicles([...vehicles, newVehicle]);
    }
    handleCloseModal();
  };

  const handleDelete = (id: string) => {
    setVehicles(vehicles.filter(v => v.id !== id));
    setDeleteConfirm(null);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-emerald-50 via-white to-emerald-50">
      <header className="bg-white border-b border-emerald-200 sticky top-0 z-40 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Link href="/" className="inline-flex items-center gap-2 text-emerald-600 hover:text-emerald-700 transition-colors font-medium">
                <ArrowLeft className="w-5 h-5" />
                Quay lại
              </Link>
              <div>
                <h1 className="text-3xl font-bold text-gray-900">Quản lý xe điện</h1>
                <p className="text-gray-600 text-sm mt-1">Danh sách {vehicles.length} xe trong đội</p>
              </div>
            </div>
            <button
              onClick={() => handleOpenModal()}
              className="inline-flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2 rounded-lg font-medium transition-colors"
            >
              <Plus className="w-5 h-5" />
              Thêm xe
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {sortedVehicles.map(vehicle => {
            const statusColor = getVehicleStatusColor(vehicle.status);
            const statusLabel = getVehicleStatusLabel(vehicle.status);
            const batteryPercent = vehicle.currentBattery;
            let batteryStatus = "good";
            if (batteryPercent < 20) batteryStatus = "critical";
            else if (batteryPercent < 50) batteryStatus = "warning";

            return (
              <div
                key={vehicle.id}
                className="bg-white rounded-xl border border-gray-200 overflow-hidden hover:shadow-lg transition-all"
              >
                {/* Header with status */}
                <div
                  className="h-2"
                  style={{ backgroundColor: statusColor }}
                ></div>

                <div className="p-6">
                  {/* Vehicle Info */}
                  <div className="mb-4">
                    <h3 className="text-2xl font-bold text-gray-900">{vehicle.licensePlate}</h3>
                    <p className="text-sm text-gray-600 mt-1">{vehicle.type}</p>
                  </div>

                  {/* Battery Status */}
                  <div className="mb-4 p-4 bg-gray-50 rounded-lg">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium text-gray-700">Pin</span>
                      <span className="text-2xl font-bold" style={{ color: statusColor }}>
                        {batteryPercent}%
                      </span>
                    </div>
                    <div className="w-full bg-gray-300 rounded-full h-3 overflow-hidden">
                      <div
                        className="h-3 rounded-full transition-all"
                        style={{
                          width: `${batteryPercent}%`,
                          backgroundColor: statusColor,
                        }}
                      ></div>
                    </div>
                    <p className="text-xs text-gray-600 mt-2">
                      Quãng đường còn lại: <span className="font-semibold">{Math.round(batteryPercent * vehicle.kmPerPercent)} km</span>
                    </p>
                  </div>

                  {/* Driver Info */}
                  <div className="mb-4 p-3 bg-blue-50 rounded-lg border border-blue-200">
                    <p className="text-xs text-gray-600 mb-1">Tài xế</p>
                    <p className="font-semibold text-gray-900">{vehicle.currentDriver}</p>
                  </div>

                  {/* Status */}
                  <div className="flex items-center gap-2 mb-4 p-3 rounded-lg" style={{ backgroundColor: `${statusColor}15` }}>
                    {batteryStatus === "critical" ? (
                      <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0" />
                    ) : batteryStatus === "warning" ? (
                      <AlertCircle className="w-5 h-5 text-yellow-600 flex-shrink-0" />
                    ) : (
                      <CheckCircle className="w-5 h-5 text-emerald-600 flex-shrink-0" />
                    )}
                    <div className="flex-1">
                      <p className="text-xs text-gray-600">Trạng thái</p>
                      <p className="font-semibold text-sm" style={{ color: statusColor }}>
                        {statusLabel}
                      </p>
                    </div>
                  </div>

                  {/* Battery Capacity */}
                  <div className="grid grid-cols-2 gap-2 text-sm mb-4">
                    <div className="p-2 bg-gray-50 rounded">
                      <p className="text-xs text-gray-600">Dung lượng</p>
                      <p className="font-semibold text-gray-900">{vehicle.batteryCapacity} kWh</p>
                    </div>
                    <div className="p-2 bg-gray-50 rounded">
                      <p className="text-xs text-gray-600">Hiệu suất</p>
                      <p className="font-semibold text-gray-900">{vehicle.kmPerPercent} km/%</p>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex gap-2">
                    <button
                      onClick={() => handleOpenModal(vehicle)}
                      className="flex-1 inline-flex items-center justify-center gap-2 bg-blue-100 hover:bg-blue-200 text-blue-700 px-3 py-2 rounded-lg font-medium transition-colors text-sm"
                    >
                      <Edit2 className="w-4 h-4" />
                      Sửa
                    </button>
                    <button
                      onClick={() => setDeleteConfirm(vehicle.id)}
                      className="flex-1 inline-flex items-center justify-center gap-2 bg-red-100 hover:bg-red-200 text-red-700 px-3 py-2 rounded-lg font-medium transition-colors text-sm"
                    >
                      <Trash2 className="w-4 h-4" />
                      Xóa
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </main>

      {/* Modal - Add/Edit Vehicle */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl max-w-md w-full p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-gray-900">
                {editingId ? "Sửa thông tin xe" : "Thêm xe mới"}
              </h2>
              <button
                onClick={handleCloseModal}
                className="text-gray-500 hover:text-gray-700"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Biển số xe</label>
                <input
                  type="text"
                  value={formData.licensePlate}
                  onChange={(e) => setFormData({ ...formData, licensePlate: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  placeholder="VD: 29A-12345"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Loại xe</label>
                <input
                  type="text"
                  value={formData.type}
                  onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  placeholder="VD: Van 3 chỗ"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Tài xế</label>
                <input
                  type="text"
                  value={formData.currentDriver}
                  onChange={(e) => setFormData({ ...formData, currentDriver: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  placeholder="Tên tài xế"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Pin hiện tại (%)</label>
                <input
                  type="number"
                  min="0"
                  max="100"
                  value={formData.currentBattery}
                  onChange={(e) => setFormData({ ...formData, currentBattery: parseInt(e.target.value) || 0 })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Dung lượng (kWh)</label>
                  <input
                    type="number"
                    value={formData.batteryCapacity}
                    onChange={(e) => setFormData({ ...formData, batteryCapacity: parseInt(e.target.value) || 0 })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">km/% pin</label>
                  <input
                    type="number"
                    step="0.1"
                    value={formData.kmPerPercent}
                    onChange={(e) => setFormData({ ...formData, kmPerPercent: parseFloat(e.target.value) || 0 })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Trạng thái</label>
                <select
                  value={formData.status}
                  onChange={(e) => setFormData({ ...formData, status: e.target.value as any })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
                >
                  <option value="active">Hoạt động</option>
                  <option value="charging">Đang sạc</option>
                  <option value="idle">Chờ</option>
                  <option value="maintenance">Bảo trì</option>
                </select>
              </div>
            </div>

            <div className="flex gap-3 mt-6">
              <button
                onClick={handleCloseModal}
                className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 font-medium transition-colors"
              >
                Hủy
              </button>
              <button
                onClick={handleSave}
                className="flex-1 px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg font-medium transition-colors"
              >
                {editingId ? "Cập nhật" : "Thêm"}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Delete Confirmation */}
      {deleteConfirm && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl max-w-sm w-full p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-4">Xác nhận xóa xe</h2>
            <p className="text-gray-600 mb-6">Bạn có chắc chắn muốn xóa xe này? Hành động này không thể hoàn tác.</p>
            <div className="flex gap-3">
              <button
                onClick={() => setDeleteConfirm(null)}
                className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 font-medium transition-colors"
              >
                Hủy
              </button>
              <button
                onClick={() => handleDelete(deleteConfirm)}
                className="flex-1 px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg font-medium transition-colors"
              >
                Xóa
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
