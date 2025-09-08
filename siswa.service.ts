import { Injectable, NotFoundException } from '@nestjs/common';

@Injectable()
export class SiswaService {
  private siswa: any[] = [];

  findAll() {
    return this.siswa;
  }

  findOne(nisn: string) {
    const data = this.siswa.find((s) => s.nisn === nisn);
    if (!data) {
      throw new NotFoundException(`Siswa dengan NISN ${nisn} tidak ditemukan`);
    }
    return data;
  }

  create(data: any) {
    this.siswa.push(data);
    return data;
  }

  update(nisn: string, data: any) {
    const index = this.siswa.findIndex((s) => s.nisn === nisn);
    if (index === -1) {
      throw new NotFoundException(`Siswa dengan NISN ${nisn} tidak ditemukan`);
    }
    this.siswa[index] = { ...this.siswa[index], ...data };
    return this.siswa[index];
  }

  remove(nisn: string) {
    const index = this.siswa.findIndex((s) => s.nisn === nisn);
    if (index === -1) {
      throw new NotFoundException(`Siswa dengan NISN ${nisn} tidak ditemukan`);
    }
    const deleted = this.siswa[index];
    this.siswa.splice(index, 1);
    return deleted;
  }
}
