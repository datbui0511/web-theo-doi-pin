import { driversData, vehiclesData } from "@/lib/data";
import { Link } from "wouter";
import { ArrowLeft, Phone, Briefcase, Truck, Plus, Edit2, Trash2, X } from "lucide-react";
import { useState } from "react";

export default function Drivers() {
  const [drivers, setDrivers] = useState(driversData);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [deleteConfirm, setDeleteConfirm] = useState<string | null>(null);
  const [formData, setFormData] = useState<any>({
    name: "",
    phone: "",
    vehicleId: "",
    shift: "Sáng",
  });

  const getVehicleInfo = (vehicleId: string) => {
    return vehiclesData.find(v => v.id === vehicleId);
  };

  const handleOpenModal = (driver?: typeof drivers[0]) => {
    if (driver) {
      setEditingId(driver.id);
      setFormData({
        name: driver.name,
        phone: driver.phone,
        vehicleId: driver.vehicleId,
        shift: driver.shift,
      });
    } else {
      setEditingId(null);
      setFormData({
        name: "",
        phone: "",
        vehicleId: "",
        shift: "Sáng",
      });
    }
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEditingId(null);
  };

  const handleSave = () => {
    if (!formData.name || !formData.phone || !formData.vehicleId) {
      alert("Vui lòng điền đầy đủ thông tin!");
      return;
    }

    if (editingId) {
      // Update
      setDrivers(drivers.map(d => 
        d.id === editingId 
          ? { ...d, ...formData }
          : d
      ));
    } else {
      // Add
      const newDriver = {
        id: `D${Date.now().toString().slice(-3)}`,
        ...formData,
      };
      setDrivers([...drivers, newDriver]);
    }
    handleCloseModal();
  };

  const handleDelete = (id: string) => {
    setDrivers(drivers.filter(d => d.id !== id));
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
                <h1 className="text-3xl font-bold text-gray-900">Quản lý tài xế</h1>
                <p className="text-gray-600 text-sm mt-1">Danh sách {drivers.length} tài xế</p>
              </div>
            </div>
            <button
              onClick={() => handleOpenModal()}
              className="inline-flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2 rounded-lg font-medium transition-colors"
            >
              <Plus className="w-5 h-5" />
              Thêm tài xế
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {drivers.map(driver => {
            const vehicle = getVehicleInfo(driver.vehicleId);
            const shiftColor = driver.shift === "Sáng" ? "bg-yellow-50 border-yellow-200" : 
                               driver.shift === "Chiều" ? "bg-blue-50 border-blue-200" : 
                               "bg-purple-50 border-purple-200";
            const shiftBg = driver.shift === "Sáng" ? "bg-yellow-100 text-yellow-800" : 
                            driver.shift === "Chiều" ? "bg-blue-100 text-blue-800" : 
                            "bg-purple-100 text-purple-800";

            return (
              <div key={driver.id} className="bg-white rounded-xl border border-gray-200 overflow-hidden hover:shadow-lg transition-all">
                {/* Header */}
                <div className={`h-2 ${shiftColor.split(" ")[0]}`}></div>

                <div className="p-6">
                  {/* Driver Name */}
                  <h3 className="text-2xl font-bold text-gray-900 mb-1">{driver.name}</h3>
                  <p className="text-sm text-gray-600 mb-4">ID: {driver.id}</p>

                  {/* Shift Badge */}
                  <div className="mb-4">
                    <span className={`inline-block px-3 py-1 rounded-full text-sm font-semibold ${shiftBg}`}>
                      Ca {driver.shift}
                    </span>
                  </div>

                  {/* Contact Info */}
                  <div className="mb-4 space-y-2">
                    <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                      <Phone className="w-5 h-5 text-blue-600 flex-shrink-0" />
                      <div>
                        <p className="text-xs text-gray-600">Điện thoại</p>
                        <p className="font-semibold text-gray-900">{driver.phone}</p>
                      </div>
                    </div>
                  </div>

                  {/* Assigned Vehicle */}
                  {vehicle && (
                    <div className="p-3 bg-emerald-50 rounded-lg border border-emerald-200 mb-4">
                      <div className="flex items-start gap-2 mb-2">
                        <Truck className="w-5 h-5 text-emerald-600 flex-shrink-0 mt-0.5" />
                        <div className="flex-1">
                          <p className="text-xs text-gray-600">Xe được giao</p>
                          <p className="font-semibold text-gray-900">{vehicle.licensePlate}</p>
                          <p className="text-xs text-gray-600 mt-1">{vehicle.type}</p>
                        </div>
                      </div>
                      <div className="flex items-center justify-between pt-2 border-t border-emerald-200">
                        <span className="text-xs text-gray-600">Pin hiện tại</span>
                        <span className="text-lg font-bold text-emerald-600">{vehicle.currentBattery}%</span>
                      </div>
                    </div>
                  )}

                  {/* Additional Info */}
                  <div className="pt-4 border-t border-gray-200 mb-4">
                    <div className="grid grid-cols-2 gap-2 text-sm">
                      <div className="p-2 bg-gray-50 rounded">
                        <p className="text-xs text-gray-600">Loại xe</p>
                        <p className="font-semibold text-gray-900 text-xs">{vehicle?.type || "N/A"}</p>
                      </div>
                      <div className="p-2 bg-gray-50 rounded">
                        <p className="text-xs text-gray-600">Trạng thái</p>
                        <p className="font-semibold text-gray-900 text-xs">{vehicle?.status === "active" ? "Hoạt động" : vehicle?.status}</p>
                      </div>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex gap-2">
                    <button
                      onClick={() => handleOpenModal(driver)}
                      className="flex-1 inline-flex items-center justify-center gap-2 bg-blue-100 hover:bg-blue-200 text-blue-700 px-3 py-2 rounded-lg font-medium transition-colors text-sm"
                    >
                      <Edit2 className="w-4 h-4" />
                      Sửa
                    </button>
                    <button
                      onClick={() => setDeleteConfirm(driver.id)}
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

      {/* Modal - Add/Edit Driver */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl max-w-md w-full p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-gray-900">
                {editingId ? "Sửa thông tin tài xế" : "Thêm tài xế mới"}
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
                <label className="block text-sm font-medium text-gray-700 mb-1">Tên tài xế</label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  placeholder="Tên đầy đủ"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Số điện thoại</label>
                <input
                  type="tel"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  placeholder="0912345678"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Xe được giao</label>
                <select
                  value={formData.vehicleId}
                  onChange={(e) => setFormData({ ...formData, vehicleId: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
                >
                  <option value="">Chọn xe...</option>
                  {vehiclesData.map(v => (
                    <option key={v.id} value={v.id}>
                      {v.licensePlate} - {v.type}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Ca làm việc</label>
                <select
                  value={formData.shift}
                  onChange={(e) => setFormData({ ...formData, shift: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
                >
                  <option value="Sáng">Sáng</option>
                  <option value="Chiều">Chiều</option>
                  <option value="Tối">Tối</option>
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
            <h2 className="text-xl font-bold text-gray-900 mb-4">Xác nhận xóa tài xế</h2>
            <p className="text-gray-600 mb-6">Bạn có chắc chắn muốn xóa tài xế này? Hành động này không thể hoàn tác.</p>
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
