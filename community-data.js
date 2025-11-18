// KEC Community Hub - Community Data and Course Definitions
// This file contains all the course codes and community-related data

const KEC_COURSE_DATABASE = {
    // Information Technology BTech courses
    "IT": {
        department: "Information Technology",
        program: "BTech",
        courses: [
            // First Year
            { code: "HS3151", name: "Professional English - I", category: "HS", credits: 3 },
            { code: "MA3151", name: "Matrices and Calculus", category: "BS", credits: 4 },
            { code: "PH3151", name: "Engineering Physics", category: "BS", credits: 3 },
            { code: "CY3151", name: "Engineering Chemistry", category: "BS", credits: 3 },
            { code: "GE3151", name: "Problem Solving and Python Programming", category: "ES", credits: 3 },
            { code: "HS3252", name: "Professional English - II", category: "HS", credits: 2 },
            { code: "MA3251", name: "Statistics and Numerical Methods", category: "BS", credits: 4 },
            { code: "PH3256", name: "Physics for Information Technology", category: "BS", credits: 3 },
            { code: "BE3252", name: "Basic Electrical and Electronics Engineering", category: "ES", credits: 3 },
            
            // Second Year
            { code: "MA3354", name: "Discrete Mathematics", category: "BS", credits: 4 },
            { code: "CS3351", name: "Digital Principles and System Design", category: "PC", credits: 4 },
            { code: "AD3251", name: "Data Structures", category: "PC", credits: 3 },
            { code: "CS3352", name: "Foundations of Data Science", category: "PC", credits: 3 },
            { code: "IT3301", name: "Data Structures", category: "PC", credits: 3 },
            { code: "IT3302", name: "Digital Principles and System Design", category: "PC", credits: 4 },
            { code: "IT3303", name: "Object Oriented Programming", category: "PC", credits: 3 },
            { code: "IT3304", name: "Discrete Mathematics", category: "BS", credits: 4 },
            
            // Third Year
            { code: "IT3401", name: "Database Management Systems", category: "PC", credits: 3 },
            { code: "IT3402", name: "Web Technology", category: "PC", credits: 3 },
            { code: "IT3403", name: "Computer Architecture", category: "PC", credits: 3 },
            { code: "IT3404", name: "Operating Systems", category: "PC", credits: 3 },
            { code: "IT3501", name: "Computer Networks", category: "PC", credits: 3 },
            { code: "IT3502", name: "Software Engineering", category: "PC", credits: 3 },
            { code: "IT3503", name: "Theory of Computation", category: "PC", credits: 3 },
            { code: "IT3504", name: "Machine Learning", category: "PC", credits: 3 },
            
            // Fourth Year
            { code: "IT3601", name: "Mobile Computing", category: "PC", credits: 3 },
            { code: "IT3602", name: "Distributed Systems", category: "PC", credits: 3 },
            { code: "IT3603", name: "Cloud Computing", category: "PC", credits: 3 },
            { code: "IT3701", name: "Artificial Intelligence", category: "PE", credits: 3 },
            { code: "IT3702", name: "Information Security", category: "PE", credits: 3 },
            { code: "IT3703", name: "Big Data Analytics", category: "PE", credits: 3 },
            { code: "IT3801", name: "Project Work", category: "PC", credits: 6 }
        ]
    },
    
    // Computer Science Engineering courses
    "CS": {
        department: "Computer Science Engineering",
        program: "BE",
        courses: [
            // First Year (Common with IT)
            { code: "HS3151", name: "Professional English - I", category: "HS", credits: 3 },
            { code: "MA3151", name: "Matrices and Calculus", category: "BS", credits: 4 },
            { code: "PH3151", name: "Engineering Physics", category: "BS", credits: 3 },
            { code: "CY3151", name: "Engineering Chemistry", category: "BS", credits: 3 },
            { code: "GE3151", name: "Problem Solving and Python Programming", category: "ES", credits: 3 },
            
            // Second Year
            { code: "CS3251", name: "Programming in C", category: "PC", credits: 3 },
            { code: "MA3251", name: "Statistics and Numerical Methods", category: "BS", credits: 4 },
            { code: "CS3252", name: "Data Structures", category: "PC", credits: 3 },
            { code: "CS3253", name: "Computer Organization", category: "PC", credits: 3 },
            
            // Third Year
            { code: "CS3351", name: "Digital Principles and System Design", category: "PC", credits: 4 },
            { code: "CS3301", name: "Data Structures", category: "PC", credits: 3 },
            { code: "CS3401", name: "Database Management Systems", category: "PC", credits: 3 },
            { code: "CS3402", name: "Computer Networks", category: "PC", credits: 3 },
            { code: "CS3403", name: "Software Engineering", category: "PC", credits: 3 },
            { code: "CS3501", name: "Compiler Design", category: "PC", credits: 3 },
            { code: "CS3502", name: "Theory of Computation", category: "PC", credits: 3 },
            
            // Fourth Year
            { code: "CS3601", name: "Distributed Systems", category: "PC", credits: 3 },
            { code: "CS3701", name: "Artificial Intelligence", category: "PE", credits: 3 },
            { code: "CS3702", name: "Machine Learning", category: "PE", credits: 3 },
            { code: "CS3801", name: "Project Work", category: "PC", credits: 6 }
        ]
    },
    
    // Electronics and Communication Engineering courses
    "EC": {
        department: "Electronics and Communication Engineering",
        program: "BE",
        courses: [
            // First Year (Common)
            { code: "HS3151", name: "Professional English - I", category: "HS", credits: 3 },
            { code: "MA3151", name: "Matrices and Calculus", category: "BS", credits: 4 },
            { code: "PH3151", name: "Engineering Physics", category: "BS", credits: 3 },
            { code: "CY3151", name: "Engineering Chemistry", category: "BS", credits: 3 },
            
            // Core Courses
            { code: "EC3301", name: "Electronic Circuits", category: "PC", credits: 3 },
            { code: "EC3302", name: "Digital Electronics", category: "PC", credits: 3 },
            { code: "EC3401", name: "Signals and Systems", category: "PC", credits: 3 },
            { code: "EC3402", name: "Digital Signal Processing", category: "PC", credits: 3 },
            { code: "EC3403", name: "Communication Systems", category: "PC", credits: 3 },
            { code: "EC3501", name: "Microprocessors and Microcontrollers", category: "PC", credits: 3 },
            { code: "EC3502", name: "VLSI Design", category: "PC", credits: 3 },
            { code: "EC3601", name: "Antenna and Wave Propagation", category: "PC", credits: 3 },
            { code: "EC3701", name: "Embedded Systems", category: "PE", credits: 3 },
            { code: "EC3702", name: "Wireless Communication", category: "PE", credits: 3 }
        ]
    },
    
    // Mechanical Engineering courses
    "ME": {
        department: "Mechanical Engineering",
        program: "BE",
        courses: [
            // First Year (Common)
            { code: "HS3151", name: "Professional English - I", category: "HS", credits: 3 },
            { code: "MA3151", name: "Matrices and Calculus", category: "BS", credits: 4 },
            { code: "PH3151", name: "Engineering Physics", category: "BS", credits: 3 },
            { code: "CY3151", name: "Engineering Chemistry", category: "BS", credits: 3 },
            
            // Core Courses
            { code: "ME3301", name: "Engineering Thermodynamics", category: "PC", credits: 3 },
            { code: "ME3302", name: "Fluid Mechanics", category: "PC", credits: 3 },
            { code: "ME3401", name: "Manufacturing Technology", category: "PC", credits: 3 },
            { code: "ME3402", name: "Machine Design", category: "PC", credits: 3 },
            { code: "ME3403", name: "Heat and Mass Transfer", category: "PC", credits: 3 },
            { code: "ME3501", name: "Industrial Engineering", category: "PC", credits: 3 },
            { code: "ME3502", name: "Automation and Robotics", category: "PC", credits: 3 },
            { code: "ME3601", name: "Power Plant Engineering", category: "PC", credits: 3 },
            { code: "ME3701", name: "CAD/CAM", category: "PE", credits: 3 },
            { code: "ME3702", name: "Finite Element Analysis", category: "PE", credits: 3 }
        ]
    },
    
    // Civil Engineering courses
    "CE": {
        department: "Civil Engineering",
        program: "BE",
        courses: [
            // First Year (Common)
            { code: "HS3151", name: "Professional English - I", category: "HS", credits: 3 },
            { code: "MA3151", name: "Matrices and Calculus", category: "BS", credits: 4 },
            { code: "PH3151", name: "Engineering Physics", category: "BS", credits: 3 },
            { code: "CY3151", name: "Engineering Chemistry", category: "BS", credits: 3 },
            
            // Core Courses
            { code: "CE3301", name: "Structural Analysis", category: "PC", credits: 3 },
            { code: "CE3302", name: "Concrete Technology", category: "PC", credits: 3 },
            { code: "CE3401", name: "Construction Technology", category: "PC", credits: 3 },
            { code: "CE3402", name: "Soil Mechanics", category: "PC", credits: 3 },
            { code: "CE3403", name: "Water Resources Engineering", category: "PC", credits: 3 },
            { code: "CE3501", name: "Design of RC Structures", category: "PC", credits: 3 },
            { code: "CE3502", name: "Transportation Engineering", category: "PC", credits: 3 },
            { code: "CE3601", name: "Environmental Engineering", category: "PC", credits: 3 },
            { code: "CE3701", name: "Earthquake Engineering", category: "PE", credits: 3 },
            { code: "CE3702", name: "Project Management", category: "PE", credits: 3 }
        ]
    },
    
    // Electrical and Electronics Engineering courses
    "EE": {
        department: "Electrical and Electronics Engineering",
        program: "BE",
        courses: [
            // First Year (Common)
            { code: "HS3151", name: "Professional English - I", category: "HS", credits: 3 },
            { code: "MA3151", name: "Matrices and Calculus", category: "BS", credits: 4 },
            { code: "PH3151", name: "Engineering Physics", category: "BS", credits: 3 },
            { code: "CY3151", name: "Engineering Chemistry", category: "BS", credits: 3 },
            
            // Core Courses
            { code: "EE3301", name: "Circuit Analysis", category: "PC", credits: 3 },
            { code: "EE3302", name: "Electrical Machines", category: "PC", credits: 3 },
            { code: "EE3401", name: "Power Systems", category: "PC", credits: 3 },
            { code: "EE3402", name: "Control Systems", category: "PC", credits: 3 },
            { code: "EE3403", name: "Power Electronics", category: "PC", credits: 3 },
            { code: "EE3501", name: "Digital Signal Processing", category: "PC", credits: 3 },
            { code: "EE3502", name: "Renewable Energy Systems", category: "PC", credits: 3 },
            { code: "EE3601", name: "High Voltage Engineering", category: "PC", credits: 3 },
            { code: "EE3701", name: "Smart Grid Technology", category: "PE", credits: 3 },
            { code: "EE3702", name: "Electric Vehicle Technology", category: "PE", credits: 3 }
        ]
    }
};

// Course category descriptions
const COURSE_CATEGORIES = {
    "HS": "Humanities and Social Sciences",
    "BS": "Basic Science",
    "ES": "Engineering Science",
    "PC": "Professional Core",
    "PE": "Professional Elective",
    "OE": "Open Elective",
    "EC": "Employability Enhancement",
    "MC": "Mandatory Courses"
};

// Department color codes for UI
const DEPARTMENT_COLORS = {
    "IT": "#4e73df",
    "CS": "#1cc88a", 
    "EC": "#36b9cc",
    "ME": "#f6c23e",
    "CE": "#e74a3b",
    "EE": "#858796"
};

// Default community descriptions based on course codes
const DEFAULT_COMMUNITY_DESCRIPTIONS = {
    "HS3151": "Discussion forum for Professional English - I. Practice communication skills, share writing tips, and collaborate on presentations.",
    "MA3151": "Mathematics discussion forum for Matrices and Calculus. Share problem solutions, study techniques, and mathematical concepts.",
    "IT3401": "Database Management Systems community. Discuss SQL queries, database design, normalization, and DBMS concepts.",
    "IT3402": "Web Technology forum for HTML, CSS, JavaScript, and modern web development frameworks and tools.",
    "IT3501": "Computer Networks discussion. Share networking concepts, protocols, and troubleshooting techniques.",
    "CS3351": "Digital Principles and System Design community. Discuss logic gates, combinational circuits, and digital systems.",
    "CS3401": "Database systems discussion for Computer Science students. Focus on advanced database concepts and implementations.",
    "EC3401": "Signals and Systems community. Discuss signal processing, Fourier transforms, and system analysis.",
    "ME3401": "Manufacturing Technology forum. Share machining processes, manufacturing systems, and industrial practices.",
    "CE3401": "Construction Technology discussion. Building materials, construction methods, and project management.",
    "EE3401": "Power Systems community. Discuss electrical power generation, transmission, and distribution systems."
};

// Utility functions for community management
function getCourseDetails(courseCode) {
    for (const dept in KEC_COURSE_DATABASE) {
        const courses = KEC_COURSE_DATABASE[dept].courses;
        const course = courses.find(c => c.code === courseCode);
        if (course) {
            return {
                ...course,
                department: KEC_COURSE_DATABASE[dept].department,
                departmentCode: dept,
                program: KEC_COURSE_DATABASE[dept].program
            };
        }
    }
    return null;
}

function getDepartmentCourses(departmentCode) {
    const dept = KEC_COURSE_DATABASE[departmentCode];
    return dept ? dept.courses : [];
}

function generateCommunityDescription(courseCode) {
    return DEFAULT_COMMUNITY_DESCRIPTIONS[courseCode] || 
           `Community for ${courseCode}. Join to discuss course topics, share resources, and collaborate with fellow students.`;
}

function validateCourseCode(courseCode) {
    const pattern = /^[A-Z]{2}[0-9]{4}$/;
    return pattern.test(courseCode);
}

function getCategoryFullName(categoryCode) {
    return COURSE_CATEGORIES[categoryCode] || categoryCode;
}

function getDepartmentColor(departmentCode) {
    return DEPARTMENT_COLORS[departmentCode] || "#6c757d";
}

// Initialize sample communities for demonstration
function initializeSampleCommunities() {
    const existingCommunities = JSON.parse(localStorage.getItem('communities') || '[]');
    
    if (existingCommunities.length === 0) {
        const sampleCommunities = [
            {
                id: Date.now().toString() + "_1",
                courseCode: "IT3401",
                courseName: "Database Management Systems",
                department: "IT",
                description: generateCommunityDescription("IT3401"),
                createdAt: new Date().toISOString(),
                createdBy: "admin@kongu.edu"
            },
            {
                id: Date.now().toString() + "_2", 
                courseCode: "IT3402",
                courseName: "Web Technology",
                department: "IT",
                description: generateCommunityDescription("IT3402"),
                createdAt: new Date().toISOString(),
                createdBy: "admin@kongu.edu"
            },
            {
                id: Date.now().toString() + "_3",
                courseCode: "CS3351",
                courseName: "Digital Principles and System Design",
                department: "CS",
                description: generateCommunityDescription("CS3351"),
                createdAt: new Date().toISOString(),
                createdBy: "admin@kongu.edu"
            },
            {
                id: Date.now().toString() + "_4",
                courseCode: "IT3501",
                courseName: "Computer Networks",
                department: "IT", 
                description: generateCommunityDescription("IT3501"),
                createdAt: new Date().toISOString(),
                createdBy: "admin@kongu.edu"
            },
            {
                id: Date.now().toString() + "_5",
                courseCode: "EC3401",
                courseName: "Signals and Systems",
                department: "EC",
                description: generateCommunityDescription("EC3401"),
                createdAt: new Date().toISOString(),
                createdBy: "admin@kongu.edu"
            }
        ];

        localStorage.setItem('communities', JSON.stringify(sampleCommunities));
        
        // Initialize empty members and messages for each community
        sampleCommunities.forEach(community => {
            localStorage.setItem('communityMembers_' + community.id, JSON.stringify([]));
            localStorage.setItem('communityMessages_' + community.id, JSON.stringify([]));
        });

        console.log('Sample communities initialized');
    }
}

// Auto-complete functionality for course codes
function getCourseSuggestions(input) {
    const suggestions = [];
    const inputUpper = input.toUpperCase();
    
    for (const dept in KEC_COURSE_DATABASE) {
        const courses = KEC_COURSE_DATABASE[dept].courses;
        courses.forEach(course => {
            if (course.code.startsWith(inputUpper) || course.name.toUpperCase().includes(inputUpper)) {
                suggestions.push({
                    code: course.code,
                    name: course.name,
                    department: dept,
                    departmentName: KEC_COURSE_DATABASE[dept].department
                });
            }
        });
    }
    
    return suggestions.slice(0, 10); // Limit to 10 suggestions
}

// Search functionality
function searchCourses(query) {
    const results = [];
    const queryUpper = query.toUpperCase();
    
    for (const dept in KEC_COURSE_DATABASE) {
        const courses = KEC_COURSE_DATABASE[dept].courses;
        courses.forEach(course => {
            if (course.code.includes(queryUpper) || 
                course.name.toUpperCase().includes(queryUpper) ||
                course.category.includes(queryUpper)) {
                results.push({
                    ...course,
                    department: KEC_COURSE_DATABASE[dept].department,
                    departmentCode: dept,
                    program: KEC_COURSE_DATABASE[dept].program
                });
            }
        });
    }
    
    return results;
}

// Data validation functions
function validateCommunityData(data) {
    const errors = [];
    
    if (!data.courseCode || !validateCourseCode(data.courseCode)) {
        errors.push('Invalid course code format. Use format: XX0000 (e.g., IT3401)');
    }
    
    if (!data.courseName || data.courseName.trim().length < 3) {
        errors.push('Course name must be at least 3 characters long');
    }
    
    if (!data.department || !KEC_COURSE_DATABASE[data.department]) {
        errors.push('Invalid department code');
    }
    
    if (!data.description || data.description.trim().length < 10) {
        errors.push('Description must be at least 10 characters long');
    }
    
    return errors;
}

// Export functions for use in other files
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        KEC_COURSE_DATABASE,
        COURSE_CATEGORIES,
        DEPARTMENT_COLORS,
        DEFAULT_COMMUNITY_DESCRIPTIONS,
        getCourseDetails,
        getDepartmentCourses,
        generateCommunityDescription,
        validateCourseCode,
        getCategoryFullName,
        getDepartmentColor,
        initializeSampleCommunities,
        getCourseSuggestions,
        searchCourses,
        validateCommunityData
    };
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', function() {
    // Only initialize if we're not on the login/signup pages
    if (!window.location.pathname.includes('index.html') && 
        !window.location.pathname.includes('signup.html') &&
        window.location.pathname !== '/') {
        initializeSampleCommunities();
    }
});

// Global utility functions available across all pages
window.KEC_UTILS = {
    getCourseDetails,
    getDepartmentCourses,
    generateCommunityDescription,
    validateCourseCode,
    getCategoryFullName,
    getDepartmentColor,
    getCourseSuggestions,
    searchCourses,
    validateCommunityData
};