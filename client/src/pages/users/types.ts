export interface UserResponse {
  id: number;
  userName: string;
  userId: string;
  roleName: string;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export enum Role {
  SUPER_ADMIN = "SuperAdmin",
  ADMIN = "Admin",
  OFFICE_ADMIN = "OfficeAdmin",
}
