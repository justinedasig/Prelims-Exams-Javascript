const students = [
    {name : 'Alice', subjects: ['Math', 'Science'], isActive: true},
    {name : 'Mark', subjects: [], isActive: true},
];

function analyzeStudents(students) {
    let countActiveStudents = 0;   
    let countInactiveStudents = 0;
    let inactiveStudents = [];

    for (let student of students) {
        if (student.subjects.length === 0) {
            countInactiveStudents++;
            inactiveStudents.push(student.name);
        } else if (student.isActive) {
            countActiveStudents++;
        }
        else {
            countInactiveStudents++;
            inactiveStudents.push(student.name);
        }
    }
    return { active: countActiveStudents, inactive: countInactiveStudents, inactiveStudents: inactiveStudents };
}


const ifActiveAndInactive = analyzeStudents(students);
if (ifActiveAndInactive.inactiveStudents.length === 0) {
    console.log(`Active Students: ${ifActiveAndInactive.active}, Inactive Students: ${ifActiveAndInactive.inactive}, No Inactive Students`);
} else { console.log(`Active Students: ${ifActiveAndInactive.active}, Inactive Students: ${ifActiveAndInactive.inactive}, Inactive Student Names: ${ifActiveAndInactive.inactiveStudents}`);
}
