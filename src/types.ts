/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type Role = 'admin' | 'teacher' | 'student';

export interface User {
  id: string;
  name: string;
  email: string;
  role: Role;
  avatar?: string;
  idNumber?: string; // student ID or employee ID
}

export interface Class {
  id: string;
  name: string;
  code: string;
  teacherId: string;
}

export interface AttendanceSession {
  id: string;
  classId: string;
  date: string;
  startTime: string;
  endTime: string;
  isActive: boolean;
  code: string; // Session code for students to enter
}

export interface AttendanceRecord {
  id: string;
  sessionId: string;
  studentId: string;
  timestamp: string;
  status: 'present' | 'late' | 'absent';
  location?: {
    lat: number;
    lng: number;
  };
}
