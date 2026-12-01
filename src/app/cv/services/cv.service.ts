import { inject, Service } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Cv } from '../model/cv';
import { API } from '../../config/api.config';

/** Gère les Cvs : ils sont récupérés depuis l'API, les FakeCvs servent de secours */
@Service()
export class CvService {
  private http = inject(HttpClient);

  /** FakeCvs : affichés si l'API ne répond pas */
  #fakeCvs: Cv[] = [
    new Cv(1, 'Ben Salah', 'Amine', 24, '11223344', 'Développeur Angular', ''),
    new Cv(2, 'Trabelsi', 'Sarra', 27, '22334455', 'Designer UI/UX', ''),
    new Cv(3, 'Gharbi', 'Youssef', 31, '33445566', 'DevOps', ''),
    new Cv(4, 'Mansour', 'Ines', 29, '44556677', 'Data Analyst', ''),
    new Cv(5, 'Jaziri', 'Mehdi', 35, '55667788', 'Chef de projet', ''),
  ];

  /** Retourne la liste des FakeCvs */
  getFakeCvs(): Cv[] {
    return this.#fakeCvs;
  }

  /** Retourne le FakeCv d'id donné, ou undefined s'il n'existe pas */
  getFakeCvById(id: number): Cv | undefined {
    return this.#fakeCvs.find((cv) => cv.id === id);
  }

  /** Récupère la liste des cvs depuis l'API */
  getCvs(): Observable<Cv[]> {
    return this.http.get<Cv[]>(API.cv);
  }

  /** Récupère un cv depuis l'API */
  getCvById(id: number): Observable<Cv> {
    return this.http.get<Cv>(API.cv + id);
  }

  /** Supprime un cv via l'API : nécessite d'être authentifié (token) */
  deleteCv(id: number): Observable<unknown> {
    const params = new HttpParams().set('access_token', localStorage.getItem('token') ?? '');
    return this.http.delete(API.cv + id, { params });
  }

  /** Supprime un FakeCv */
  deleteFakeCv(cv: Cv): boolean {
    const exists = this.#fakeCvs.some((c) => c.id === cv.id);
    this.#fakeCvs = this.#fakeCvs.filter((c) => c.id !== cv.id);
    return exists;
  }
}
