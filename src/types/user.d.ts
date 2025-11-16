interface User {
  _id: string;
  email: string;
  firstname: string;
  lastname: string;
  image: string;
  role: string; // "user"
  type: string; // "student"
  confirmed: boolean;
  point: number;
  token: string;
  createdAt: string; // ISO date string (2025-10-06T06:21:45.405Z)
  updatedAt: string; // ISO date string
  __v: number;

  studentId: string; // "66345xxxx-1"

  education: {
    advisorId: string | null;
    enrollmentYear: string;
    major: string;
    schoolId: string;
    schoolProvince: string;
  };

  job: any[]; // ไม่รู้ shape → ใช้ any[] หรือสร้าง interface ของ job เพิ่มภายหลัง
}

interface UserLogin {
  email: string;
  password: string;
}

interface UserResponse {
  data: User;
  status: number;
}

export { User, UserLogin, UserResponse };
