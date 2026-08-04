import api from './axios';
import { CicloLectivo } from '../types';

export const getCiclosLectivos = async () => {
  const res = await api.get<{ datos: CicloLectivo[] }>('/cicloslectivos');
  return res.data.datos ?? res.data;
};

export const createCicloLectivo = async (dto: {
  anio: number; fechaInicio: string; fechaFin: string;
}) => {
  const res = await api.post<CicloLectivo>('/cicloslectivos', dto);
  return res.data;
};

export const updateCicloLectivo = async (id: number, dto: {
  anio: number; fechaInicio: string; fechaFin: string; activo: boolean;
}) => {
  await api.put(`/cicloslectivos/${id}`, dto);
};