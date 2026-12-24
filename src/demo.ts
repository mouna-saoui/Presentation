interface Student {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  cohort: string;
}

type CreateStudentDto = Omit<Student, "id">;
type StudentCard = Pick<Student, "id" | "firstName">;
type UpdateStudentDto = Partial<Omit<Student, "id">>;

function findById<T extends { id: string }>(
  items: T[],
  targetId: string
): T | undefined {
  return items.find((item) => item.id === targetId);
}

const students: Student[] = [ 
  {
    id: "stu-1",
    firstName: "Aya",
    lastName: "Nakkabi",
    email: "aya@example.com",
    cohort: "2026-2027",
  },
  {
    id: "stu-2",
    firstName: "Salma",
    lastName: "Bennani",
    email: "salma@example.com",
    cohort: "2026-2027",
  },
];

const newStudentPayload: CreateStudentDto = {
  firstName: "Youssef",
  lastName: "Idrissi",
  email: "youssef@example.com",
  cohort: "2026-2027",
};

const cardPreview: StudentCard = {
  id: "stu-1",
  firstName: "Aya",
};

const patchPayload: UpdateStudentDto = {
  cohort: "2027-2028",
};

const foundStudent = findById(students, "stu-");

console.log("Nouveau payload :", newStudentPayload);
console.log("Aperçu carte :", cardPreview);
console.log("Patch partiel :", patchPayload);
console.log("Étudiant trouvé :", foundStudent);