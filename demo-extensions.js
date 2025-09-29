/**
 * Demo Script - Extension Examples
 * This file demonstrates how to extend the Student Portal functionality
 */

// Wait for the portal to be initialized
document.addEventListener('DOMContentLoaded', () => {
    setTimeout(() => {
        if (window.studentPortal && window.portalAPI) {
            console.log('Portal API Demo');
            console.log('===============');
            
            // Example 1: Get current data
            console.log('Current Events:', window.portalAPI.getEvents().length);
            console.log('Current Students:', window.portalAPI.getStudents().length);
            
            // Example 2: Export data
            const allData = window.portalAPI.exportAllData();
            console.log('Exported Data Sample:', JSON.parse(allData));
            
            // Example 3: Add data programmatically
            const newEvent = {
                id: Date.now().toString(),
                title: "Programming Workshop",
                date: "2025-11-15",
                time: "10:00",
                location: "Tech Lab",
                description: "Advanced JavaScript programming techniques",
                category: "workshop"
            };
            
            // Add to the portal's event array directly
            window.studentPortal.events.push(newEvent);
            window.studentPortal.eventsJson = JSON.stringify(window.studentPortal.events, null, 2);
            
            // Example 4: JSON Import/Export demonstration
            const sampleEventsJson = JSON.stringify([
                {
                    id: "demo1",
                    title: "Demo Event 1",
                    date: "2025-12-01",
                    time: "14:00",
                    location: "Demo Hall",
                    description: "This is a demo event added via JSON",
                    category: "academic"
                }
            ], null, 2);
            
            console.log('Sample JSON for import:', sampleEventsJson);
            
            // Example 5: Data analysis functions
            function analyzeData() {
                const events = window.portalAPI.getEvents();
                const students = window.portalAPI.getStudents();
                
                // Analyze events by category
                const eventsByCategory = events.reduce((acc, event) => {
                    acc[event.category] = (acc[event.category] || 0) + 1;
                    return acc;
                }, {});
                
                // Analyze students by year
                const studentsByYear = students.reduce((acc, student) => {
                    acc[student.year] = (acc[student.year] || 0) + 1;
                    return acc;
                }, {});
                
                // Calculate average GPA
                const avgGPA = students.reduce((sum, student) => sum + (student.gpa || 0), 0) / students.length;
                
                return {
                    eventsByCategory,
                    studentsByYear,
                    averageGPA: avgGPA.toFixed(2),
                    totalEvents: events.length,
                    totalStudents: students.length
                };
            }
            
            // Example 6: Local Storage Integration
            function saveToLocalStorage() {
                localStorage.setItem('portalEvents', window.portalAPI.exportEventsJson());
                localStorage.setItem('portalStudents', window.portalAPI.exportStudentsJson());
                console.log('Data saved to localStorage');
            }
            
            function loadFromLocalStorage() {
                const savedEvents = localStorage.getItem('portalEvents');
                const savedStudents = localStorage.getItem('portalStudents');
                
                if (savedEvents) {
                    window.portalAPI.importEvents(savedEvents);
                    console.log('Events loaded from localStorage');
                }
                
                if (savedStudents) {
                    window.portalAPI.importStudents(savedStudents);
                    console.log('Students loaded from localStorage');
                }
            }
            
            // Example 7: Data Validation
            function validateEvent(event) {
                const required = ['title', 'date', 'time', 'location'];
                const missing = required.filter(field => !event[field]);
                
                if (missing.length > 0) {
                    return { valid: false, errors: `Missing fields: ${missing.join(', ')}` };
                }
                
                // Validate date format
                if (!/^\d{4}-\d{2}-\d{2}$/.test(event.date)) {
                    return { valid: false, errors: 'Invalid date format (use YYYY-MM-DD)' };
                }
                
                // Validate time format
                if (!/^\d{2}:\d{2}$/.test(event.time)) {
                    return { valid: false, errors: 'Invalid time format (use HH:MM)' };
                }
                
                return { valid: true };
            }
            
            function validateStudent(student) {
                const required = ['name', 'studentId', 'email', 'major', 'year'];
                const missing = required.filter(field => !student[field]);
                
                if (missing.length > 0) {
                    return { valid: false, errors: `Missing fields: ${missing.join(', ')}` };
                }
                
                // Validate email format
                const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                if (!emailRegex.test(student.email)) {
                    return { valid: false, errors: 'Invalid email format' };
                }
                
                // Validate GPA range
                if (student.gpa && (student.gpa < 0 || student.gpa > 4.0)) {
                    return { valid: false, errors: 'GPA must be between 0.0 and 4.0' };
                }
                
                return { valid: true };
            }
            
            // Example 8: Advanced Search Functions
            function advancedEventSearch(criteria) {
                const events = window.portalAPI.getEvents();
                
                return events.filter(event => {
                    if (criteria.category && event.category !== criteria.category) return false;
                    if (criteria.dateFrom && event.date < criteria.dateFrom) return false;
                    if (criteria.dateTo && event.date > criteria.dateTo) return false;
                    if (criteria.location && !event.location.toLowerCase().includes(criteria.location.toLowerCase())) return false;
                    if (criteria.keyword) {
                        const searchText = criteria.keyword.toLowerCase();
                        const searchableText = `${event.title} ${event.description} ${event.location}`.toLowerCase();
                        if (!searchableText.includes(searchText)) return false;
                    }
                    return true;
                });
            }
            
            function advancedStudentSearch(criteria) {
                const students = window.portalAPI.getStudents();
                
                return students.filter(student => {
                    if (criteria.year && student.year !== criteria.year) return false;
                    if (criteria.major && !student.major.toLowerCase().includes(criteria.major.toLowerCase())) return false;
                    if (criteria.minGPA && student.gpa < criteria.minGPA) return false;
                    if (criteria.maxGPA && student.gpa > criteria.maxGPA) return false;
                    if (criteria.keyword) {
                        const searchText = criteria.keyword.toLowerCase();
                        const searchableText = `${student.name} ${student.email} ${student.major}`.toLowerCase();
                        if (!searchableText.includes(searchText)) return false;
                    }
                    return true;
                });
            }
            
            // Make extension functions available globally
            window.portalExtensions = {
                analyzeData,
                saveToLocalStorage,
                loadFromLocalStorage,
                validateEvent,
                validateStudent,
                advancedEventSearch,
                advancedStudentSearch
            };
            
            console.log('Portal Extensions loaded!');
            console.log('Available extensions:', Object.keys(window.portalExtensions));
            console.log('Data Analysis:', analyzeData());
            
            // Demo the analysis
            console.log('\nData Analysis Results:');
            console.log('======================');
            const analysis = analyzeData();
            console.log('Events by Category:', analysis.eventsByCategory);
            console.log('Students by Year:', analysis.studentsByYear);
            console.log('Average GPA:', analysis.averageGPA);
            console.log('Total Records:', analysis.totalEvents + analysis.totalStudents);
        }
    }, 1000);
});
