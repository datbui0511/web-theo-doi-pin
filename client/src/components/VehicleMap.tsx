import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import { vehiclesData } from "@/lib/data";
import "leaflet/dist/leaflet.css";
import L from 'leaflet';

delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png',
});

export default function VehicleMap() {
  return (
    <div style={{ width: "100%", minHeight: "500px" }}>
      <MapContainer
        center={[10.776, 106.701]} // Tọa độ trung tâm TP.HCM
        zoom={13}
        style={{ height: "500px", width: "100%", borderRadius: "12px", zIndex: 1 }} // Thêm zIndex: 1 vào đây
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        {/* Tự động vẽ tất cả xe từ dữ liệu gốc lên bản đồ */}
        {vehiclesData && vehiclesData.map((vehicle: any) => {
          // Kiểm tra xem hệ thống của bạn dùng tên thuộc tính là 'lat' hay 'latitude'
          const lat = vehicle.lat !== undefined ? vehicle.lat : vehicle.latitude;
          const lng = vehicle.lng !== undefined ? vehicle.lng : vehicle.longitude;

          // Nếu xe này không có tọa độ, bỏ qua không vẽ để tránh sập bản đồ
          if (lat === undefined || lng === undefined) {
            return null;
          }

          return (
            <Marker 
              key={vehicle.id} 
              position={[lat, lng]}
            >
              <Popup>
                <div style={{ fontSize: '13px', lineHeight: '1.6' }}>
                  <strong>🚙 Xe: {vehicle.licensePlate}</strong> <br />
                  Trạng thái: <span>{vehicle.status}</span> <br />
                  Pin hiện tại: <strong>{vehicle.currentBattery}%</strong>{" "}
                  {vehicle.currentBattery < 30 ? "⚠️" : "🔋"}
                </div>
              </Popup>
            </Marker>
          );
        })}
      </MapContainer>
    </div>
  );
}