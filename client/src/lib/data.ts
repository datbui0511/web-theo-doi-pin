// Green Logistics Fleet Management - Data Management
// Định nghĩa các kiểu dữ liệu và dữ liệu mô phỏng

export interface Vehicle {
  id: string;
  licensePlate: string;
  type: string;
  batteryCapacity: number; // kWh
  kmPerPercent: number; // km per 1% battery
  currentDriver: string;
  currentBattery: number; // percentage
  status: 'active' | 'charging' | 'idle' | 'maintenance';
  lat: number; // Đã thêm vĩ độ
  lng: number; // Đã thêm kinh độ
}

export interface Driver {
  id: string;
  name: string;
  phone: string;
  vehicleId: string;
  shift: string;
}

export interface BatteryLog {
  id: string;
  vehicleId: string;
  startTime: string; // Thời gian bắt đầu sạc
  endTime: string; // Thời gian kết thúc sạc
  startBattery: number; // Pin bắt đầu (%)
  endBattery: number; // Pin kết thúc (%)
  chargingDuration: number; // Thời gian sạc (phút)
}

// Mock Data - Vehicles
export const vehiclesData: Vehicle[] = [
  {
    id: 'V001',
    licensePlate: '59A-123.45',
    type: 'VinFast Feliz S',
    batteryCapacity: 3.5,
    kmPerPercent: 2.0,
    currentDriver: 'Nguyễn Văn An',
    currentBattery: 85,
    status: 'active',
    lat: 10.776, // Quận 1
    lng: 106.701,
  },
  {
    id: 'V002',
    licensePlate: '59B-678.90',
    type: 'Datbike',
    batteryCapacity: 2.8,
    kmPerPercent: 1.8,
    currentDriver: 'Trần Thị Bình',
    currentBattery: 18,
    status: 'active',
    lat: 10.780, // Quận 3
    lng: 106.695,
  },
  {
    id: 'V003',
    licensePlate: '59C-111.22',
    type: 'Pega XMEN',
    batteryCapacity: 4.0,
    kmPerPercent: 2.2,
    currentDriver: 'Lê Văn Cường',
    currentBattery: 65,
    status: 'active',
    lat: 10.772, // Chợ Bến Thành
    lng: 106.698,
  },
  {
    id: 'V004',
    licensePlate: '59D-456.78',
    type: 'VinFast Feliz S',
    batteryCapacity: 3.5,
    kmPerPercent: 2.0,
    currentDriver: 'Phạm Thị Dung',
    currentBattery: 45,
    status: 'charging',
    lat: 10.785, // Bình Thạnh
    lng: 106.705,
  },
  {
    id: 'V005',
    licensePlate: '59E-789.01',
    type: 'Pega XMEN',
    batteryCapacity: 4.0,
    kmPerPercent: 2.2,
    currentDriver: 'Hoàng Văn Em',
    currentBattery: 92,
    status: 'active',
    lat: 10.765, // Quận 5
    lng: 106.685,
  },
  {
    id: 'V006',
    licensePlate: '59F-234.56',
    type: 'VinFast Feliz S',
    batteryCapacity: 3.5,
    kmPerPercent: 2.0,
    currentDriver: 'Võ Thị Giang',
    currentBattery: 12,
    status: 'active',
    lat: 10.790, // Landmark 81
    lng: 106.715,
  },
  {
    id: 'V007',
    licensePlate: '59G-567.89',
    type: 'Datbike',
    batteryCapacity: 2.8,
    kmPerPercent: 1.8,
    currentDriver: 'Hồ Văn Hải',
    currentBattery: 78,
    status: 'active',
    lat: 10.755, // Quận 6
    lng: 106.675,
  },
  {
    id: 'V008',
    licensePlate: '59H-890.12',
    type: 'Pega XMEN',
    batteryCapacity: 4.0,
    kmPerPercent: 2.2,
    currentDriver: 'Ngô Thị Ích',
    currentBattery: 55,
    status: 'maintenance',
    lat: 10.770, // Thủ Thiêm
    lng: 106.710,
  },
];

// Mock Data - Drivers
export const driversData: Driver[] = [
  {
    id: 'D01',
    name: 'Nguyễn Văn An',
    phone: '0909123456',
    vehicleId: 'V001',
    shift: 'Sáng',
  },
  {
    id: 'D02',
    name: 'Trần Thị Bình',
    phone: '0909988776',
    vehicleId: 'V002',
    shift: 'Chiều',
  },
  {
    id: 'D03',
    name: 'Lê Văn Cường',
    phone: '0909111222',
    vehicleId: 'V003',
    shift: 'Sáng',
  },
  {
    id: 'D04',
    name: 'Phạm Thị Dung',
    phone: '0909555666',
    vehicleId: 'V004',
    shift: 'Chiều',
  },
  {
    id: 'D05',
    name: 'Hoàng Văn Em',
    phone: '0909777888',
    vehicleId: 'V005',
    shift: 'Tối',
  },
  {
    id: 'D06',
    name: 'Võ Thị Giang',
    phone: '0909444555',
    vehicleId: 'V006',
    shift: 'Sáng',
  },
  {
    id: 'D07',
    name: 'Hồ Văn Hải',
    phone: '0909222333',
    vehicleId: 'V007',
    shift: 'Chiều',
  },
  {
    id: 'D08',
    name: 'Ngô Thị Ích',
    phone: '0909666777',
    vehicleId: 'V008',
    shift: 'Tối',
  },
];

// Mock Data - Battery Logs (Lịch sử sạc pin)
export const batteryLogsData: BatteryLog[] = [
  {
    id: 'L001',
    vehicleId: 'V001',
    startTime: '2025-05-18 08:00',
    endTime: '2025-05-18 08:45',
    startBattery: 20,
    endBattery: 85,
    chargingDuration: 45,
  },
  {
    id: 'L002',
    vehicleId: 'V002',
    startTime: '2025-05-18 10:30',
    endTime: '2025-05-18 11:15',
    startBattery: 15,
    endBattery: 90,
    chargingDuration: 45,
  },
  {
    id: 'L003',
    vehicleId: 'V003',
    startTime: '2025-05-18 12:00',
    endTime: '2025-05-18 13:00',
    startBattery: 25,
    endBattery: 95,
    chargingDuration: 60,
  },
  {
    id: 'L004',
    vehicleId: 'V004',
    startTime: '2025-05-18 14:15',
    endTime: '2025-05-18 15:00',
    startBattery: 30,
    endBattery: 88,
    chargingDuration: 45,
  },
  {
    id: 'L005',
    vehicleId: 'V005',
    startTime: '2025-05-18 16:30',
    endTime: '2025-05-18 17:30',
    startBattery: 35,
    endBattery: 92,
    chargingDuration: 60,
  },
  {
    id: 'L006',
    vehicleId: 'V006',
    startTime: '2025-05-18 18:00',
    endTime: '2025-05-18 18:50',
    startBattery: 10,
    endBattery: 85,
    chargingDuration: 50,
  },
  {
    id: 'L007',
    vehicleId: 'V007',
    startTime: '2025-05-18 19:00',
    endTime: '2025-05-18 20:00',
    startBattery: 20,
    endBattery: 90,
    chargingDuration: 60,
  },
  {
    id: 'L008',
    vehicleId: 'V008',
    startTime: '2025-05-18 20:30',
    endTime: '2025-05-18 21:30',
    startBattery: 40,
    endBattery: 95,
    chargingDuration: 60,
  },
  {
    id: 'L009',
    vehicleId: 'V001',
    startTime: '2025-05-17 18:00',
    endTime: '2025-05-17 19:00',
    startBattery: 15,
    endBattery: 100,
    chargingDuration: 60,
  },
];

// Utility functions
export function getBatteryStatus(battery: number): 'good' | 'warning' | 'critical' {
  if (battery >= 50) return 'good';
  if (battery >= 30) return 'warning';
  return 'critical';
}

export function calculateKmRemaining(battery: number, kmPerPercent: number): number {
  return Math.round(battery * kmPerPercent);
}

export function getStatusColor(status: 'good' | 'warning' | 'critical'): string {
  switch (status) {
    case 'good':
      return '#10b981'; // Green
    case 'warning':
      return '#f59e0b'; // Amber
    case 'critical':
      return '#ef4444'; // Red
  }
}

export function getStatusLabel(status: 'good' | 'warning' | 'critical'): string {
  switch (status) {
    case 'good':
      return 'Tốt';
    case 'warning':
      return 'Cảnh báo';
    case 'critical':
      return 'Cần sạc ngay';
  }
}

export function getVehicleStatusColor(status: string): string {
  switch (status) {
    case 'active':
      return '#10b981'; // Xanh lá - Hoạt động
    case 'charging':
      return '#f59e0b'; // Vàng - Đang sạc
    case 'idle':
      return '#6b7280'; // Xám - Chờ
    case 'maintenance':
      return '#ef4444'; // Đỏ - Bảo trì
    default:
      return '#6b7280';
  }
}

export function getVehicleStatusLabel(status: string): string {
  switch (status) {
    case 'active':
      return 'Đang hoạt động';
    case 'charging':
      return 'Đang sạc';
    case 'idle':
      return 'Chờ';
    case 'maintenance':
      return 'Bảo trì';
    default:
      return 'Không xác định';
  }
}