let university = {
    name: 'Tech University',
    departments: [
        {
        deptName: 'Engineering',
        students: 200
        },
        {
        deptName: 'Business',
        students: 150
        }
    ],
    totalStudents: 0
};

function analyzeUniversity(university) {
    let totalStudents = 0;
    let highestStudentCount = 0;
    let highestDepartment = '';

    for (let department of university.departments) {
        totalStudents += department.students;
        university.totalStudents = totalStudents;
        if (department.students > highestStudentCount) {
            highestStudentCount = department.students;
            highestDepartment = department.deptName;
        }
    }
    return {computedTotalStudents: totalStudents , highestDepartment: highestDepartment};
}

const analyzer = analyzeUniversity(university);

if (university.departments.length === 0) {
    console.log(`Invalid Structure: University has no departments.`);
} else { console.log(`University Name: ${university.name}, Total Students: ${university.totalStudents}, Highest Department Student Count: ${analyzer.highestDepartment}`);
}

