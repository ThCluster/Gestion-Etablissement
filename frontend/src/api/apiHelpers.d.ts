/**
 * Shared API helpers — auth headers & snake_case ↔ camelCase mapping.
 */
export declare function getAuthHeaders(): HeadersInit;
export interface BackendUser {
    id: number;
    username: string;
    email: string;
    first_name: string;
    last_name: string;
    role: string;
    telephone: string;
    photo: string | null;
    matricule: string | null;
    parent: number | null;
    parent_nom: string | null;
    moyenne: number | null;
    absences_count: number | null;
    statut_paiement: string | null;
    classe_nom: string | null;
    matieres_prof: string[] | null;
    classes_prof: string[] | null;
    enfants: {
        id: number;
        first_name: string;
        last_name: string;
        email: string;
    }[] | null;
}
export declare function mapUser(b: BackendUser): {
    id: string;
    email: string;
    firstName: string;
    lastName: string;
    role: "admin" | "enseignant" | "eleve" | "parent";
    avatar: string | undefined;
    phone: string;
    matricule: string | null;
    className: string | null;
    average: number | null;
    absencesCount: number | null;
    paymentStatus: string | null;
    subjectsTeaching: string[] | null;
    classesTeaching: string[] | null;
};
export declare function mapStudent(b: BackendUser): {
    id: string;
    firstName: string;
    lastName: string;
    email: string;
    dateOfBirth: string;
    gender: "M";
    classId: string;
    enrollmentDate: string;
    status: "active";
    parentPhone: string;
    address: string;
    photoUrl: string | undefined;
    className: string | null;
    average: number | null;
    absencesCount: number | null;
    paymentStatus: string | null;
};
export declare function mapTeacher(b: BackendUser): {
    id: string;
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
    subjectIds: string[];
    hireDate: string;
    status: "active";
    qualification: string;
    classesTeaching: string[];
};
export interface BackendClasse {
    id: number;
    nom: string;
    niveau: string;
    capacite: number;
    filiere: number;
    filiere_nom?: string;
    enseignant_responsable: number | null;
    enseignant_responsable_nom?: string;
    effectif?: number;
}
export declare function mapClasse(b: BackendClasse): {
    id: string;
    name: string;
    level: string;
    section: string;
    academicYear: string;
    headTeacherId: string;
    studentCount: number;
    maxCapacity: number;
};
export declare function classeToBackend(data: Record<string, unknown>): Record<string, unknown>;
export interface BackendNote {
    id: number;
    utilisateur: number;
    matiere: number;
    note: number;
    note_max: number;
    commentaire: string;
    date_evaluation: string;
}
export declare function mapGrade(b: BackendNote): {
    id: string;
    studentId: string;
    subjectId: string;
    value: number;
    maxValue: number;
    type: "exam";
    semester: 1;
    date: string;
    comment: string | undefined;
};
export declare function gradeToBackend(data: Record<string, unknown>): Record<string, unknown>;
export interface BackendMatiere {
    id: number;
    nom: string;
    code: string;
    coefficient: number;
    classe: number;
    enseignant: number | null;
}
export declare function mapSubject(b: BackendMatiere): {
    id: string;
    name: string;
    code: string;
    coefficient: number;
    teacherId: string;
    classIds: string[];
};
export declare function subjectToBackend(data: Record<string, unknown>): Record<string, unknown>;
