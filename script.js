/**
 * Student Portal - Events & Profiles Management
 * Features: Object arrays, JSON parsing, dynamic rendering, DOM manipulation
 */

class StudentPortal {
    constructor() {
        // Initialize data arrays
        this.events = [];
        this.students = [];
        
        // Initialize the application
        this.init();
        this.loadSampleData();
        this.bindEvents();
        this.renderEvents();
        this.renderStudents();
    }

    init() {
        // DOM elements
        this.eventsSection = document.getElementById('eventsSection');
        this.studentsSection = document.getElementById('studentsSection');
        this.eventsContainer = document.getElementById('eventsContainer');
        this.studentsContainer = document.getElementById('studentsContainer');
        
        // Navigation buttons
        this.eventsTab = document.getElementById('eventsTab');
        this.studentsTab = document.getElementById('studentsTab');
        this.addDataBtn = document.getElementById('addDataBtn');
        
        // Modal elements
        this.addDataModal = document.getElementById('addDataModal');
        this.jsonModal = document.getElementById('jsonModal');
        this.addEventForm = document.getElementById('addEventForm');
        this.addStudentForm = document.getElementById('addStudentForm');
        
        // Search inputs
        this.eventSearch = document.getElementById('eventSearch');
        this.studentSearch = document.getElementById('studentSearch');
        
        // Current view state
        this.currentView = 'events';
        this.currentModalTab = 'event';
        this.currentJsonTab = 'events';
    }

    loadSampleData() {
        // Sample events data
        const sampleEvents = [
            {
                id: this.generateId(),
                title: "Annual Science Fair",
                date: "2025-10-15",
                time: "09:00",
                location: "Main Auditorium",
                description: "Showcase of innovative science projects by students from all departments. Join us for an exciting day of discovery and learning.",
                category: "academic"
            },
            {
                id: this.generateId(),
                title: "Basketball Championship",
                date: "2025-10-20",
                time: "18:00",
                location: "Sports Complex",
                description: "Annual inter-college basketball tournament. Come support your favorite teams!",
                category: "sports"
            },
            {
                id: this.generateId(),
                title: "Cultural Night 2025",
                date: "2025-11-05",
                time: "19:30",
                location: "University Theater",
                description: "A spectacular evening celebrating diverse cultures through music, dance, and art performances.",
                category: "cultural"
            },
            {
                id: this.generateId(),
                title: "Web Development Workshop",
                date: "2025-10-25",
                time: "14:00",
                location: "Computer Lab 3",
                description: "Learn modern web development techniques including HTML5, CSS3, and JavaScript ES6+.",
                category: "workshop"
            },
            {
                id: this.generateId(),
                title: "Welcome Week Social",
                date: "2025-09-30",
                time: "17:00",
                location: "Student Center",
                description: "Meet new friends and connect with fellow students in a relaxed social environment.",
                category: "social"
            }
        ];

        // Sample students data
        const sampleStudents = [
            {
                id: this.generateId(),
                name: "Alice Johnson",
                studentId: "ST2025001",
                email: "alice.johnson@university.edu",
                major: "Computer Science",
                year: "junior",
                gpa: 3.85,
                phone: "+1 (555) 123-4567"
            },
            {
                id: this.generateId(),
                name: "Bob Smith",
                studentId: "ST2025002",
                email: "bob.smith@university.edu",
                major: "Mechanical Engineering",
                year: "senior",
                gpa: 3.72,
                phone: "+1 (555) 234-5678"
            },
            {
                id: this.generateId(),
                name: "Carol Davis",
                studentId: "ST2025003",
                email: "carol.davis@university.edu",
                major: "Biology",
                year: "sophomore",
                gpa: 3.91,
                phone: "+1 (555) 345-6789"
            },
            {
                id: this.generateId(),
                name: "David Wilson",
                studentId: "ST2025004",
                email: "david.wilson@university.edu",
                major: "Business Administration",
                year: "freshman",
                gpa: 3.45,
                phone: "+1 (555) 456-7890"
            },
            {
                id: this.generateId(),
                name: "Emma Thompson",
                studentId: "ST2025005",
                email: "emma.thompson@university.edu",
                major: "Psychology",
                year: "graduate",
                gpa: 3.95,
                phone: "+1 (555) 567-8901"
            },
            {
                id: this.generateId(),
                name: "Frank Rodriguez",
                studentId: "ST2025006",
                email: "frank.rodriguez@university.edu",
                major: "Electrical Engineering",
                year: "senior",
                gpa: 3.68,
                phone: "+1 (555) 678-9012"
            }
        ];

        // Store in object arrays
        this.events = [...sampleEvents];
        this.students = [...sampleStudents];

        // Also store as JSON strings for demonstration
        this.eventsJson = JSON.stringify(this.events, null, 2);
        this.studentsJson = JSON.stringify(this.students, null, 2);
    }

    bindEvents() {
        // Navigation events
        this.eventsTab.addEventListener('click', () => this.switchTab('events'));
        this.studentsTab.addEventListener('click', () => this.switchTab('students'));
        this.addDataBtn.addEventListener('click', () => this.openAddDataModal());

        // Modal events
        this.addDataModal.addEventListener('click', (e) => {
            if (e.target === this.addDataModal || e.target.classList.contains('close')) {
                this.closeModal(this.addDataModal);
            }
        });

        this.jsonModal.addEventListener('click', (e) => {
            if (e.target === this.jsonModal || e.target.classList.contains('close')) {
                this.closeModal(this.jsonModal);
            }
        });

        // Modal tab switching
        document.getElementById('addEventTab').addEventListener('click', () => this.switchModalTab('event'));
        document.getElementById('addStudentTab').addEventListener('click', () => this.switchModalTab('student'));

        // JSON tab switching
        document.getElementById('eventsJsonTab').addEventListener('click', () => this.switchJsonTab('events'));
        document.getElementById('studentsJsonTab').addEventListener('click', () => this.switchJsonTab('students'));

        // Form submissions
        this.addEventForm.addEventListener('submit', (e) => this.handleAddEvent(e));
        this.addStudentForm.addEventListener('submit', (e) => this.handleAddStudent(e));

        // Search functionality
        this.eventSearch.addEventListener('input', (e) => this.handleEventSearch(e.target.value));
        this.studentSearch.addEventListener('input', (e) => this.handleStudentSearch(e.target.value));

        // JSON display
        document.getElementById('showJsonBtn').addEventListener('click', () => this.showJsonModal());
        document.getElementById('copyJsonBtn').addEventListener('click', () => this.copyJsonToClipboard());

        // Keyboard shortcuts
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                this.closeModal(this.addDataModal);
                this.closeModal(this.jsonModal);
            }
        });
    }

    generateId() {
        return Date.now().toString(36) + Math.random().toString(36).substr(2);
    }

    switchTab(tab) {
        // Update navigation
        document.querySelectorAll('.nav-btn').forEach(btn => btn.classList.remove('active'));
        document.querySelectorAll('.section').forEach(section => section.classList.remove('active'));

        if (tab === 'events') {
            this.eventsTab.classList.add('active');
            this.eventsSection.classList.add('active');
            this.currentView = 'events';
        } else if (tab === 'students') {
            this.studentsTab.classList.add('active');
            this.studentsSection.classList.add('active');
            this.currentView = 'students';
        }
    }

    openAddDataModal() {
        this.addDataModal.style.display = 'block';
        document.body.style.overflow = 'hidden';
    }

    closeModal(modal) {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
        this.resetForms();
    }

    switchModalTab(tab) {
        // Update modal tabs
        document.querySelectorAll('.modal-tab-btn').forEach(btn => btn.classList.remove('active'));
        document.querySelectorAll('.modal-form').forEach(form => form.classList.remove('active'));

        if (tab === 'event') {
            document.getElementById('addEventTab').classList.add('active');
            this.addEventForm.classList.add('active');
            this.currentModalTab = 'event';
            document.getElementById('modalTitle').textContent = 'Add New Event';
        } else if (tab === 'student') {
            document.getElementById('addStudentTab').classList.add('active');
            this.addStudentForm.classList.add('active');
            this.currentModalTab = 'student';
            document.getElementById('modalTitle').textContent = 'Add New Student';
        }
    }

    switchJsonTab(tab) {
        // Update JSON tabs
        document.querySelectorAll('.json-tab-btn').forEach(btn => btn.classList.remove('active'));

        if (tab === 'events') {
            document.getElementById('eventsJsonTab').classList.add('active');
            this.currentJsonTab = 'events';
            this.displayJson(this.eventsJson);
        } else if (tab === 'students') {
            document.getElementById('studentsJsonTab').classList.add('active');
            this.currentJsonTab = 'students';
            this.displayJson(this.studentsJson);
        }
    }

    handleAddEvent(e) {
        e.preventDefault();
        
        const formData = new FormData(this.addEventForm);
        const eventData = {
            id: this.generateId(),
            title: document.getElementById('eventTitle').value,
            date: document.getElementById('eventDate').value,
            time: document.getElementById('eventTime').value,
            location: document.getElementById('eventLocation').value,
            description: document.getElementById('eventDescription').value,
            category: document.getElementById('eventCategory').value
        };

        // Add to object array
        this.events.push(eventData);
        
        // Update JSON representation
        this.eventsJson = JSON.stringify(this.events, null, 2);
        
        // Re-render events
        this.renderEvents();
        
        // Close modal and reset form
        this.closeModal(this.addDataModal);
        this.showSuccessMessage('Event added successfully!');
        
        // Parse JSON to demonstrate JSON parsing functionality
        this.demonstrateJsonParsing('event', eventData);
    }

    handleAddStudent(e) {
        e.preventDefault();
        
        const studentData = {
            id: this.generateId(),
            name: document.getElementById('studentName').value,
            studentId: document.getElementById('studentId').value,
            email: document.getElementById('studentEmail').value,
            major: document.getElementById('studentMajor').value,
            year: document.getElementById('studentYear').value,
            gpa: parseFloat(document.getElementById('studentGPA').value) || 0,
            phone: document.getElementById('studentPhone').value
        };

        // Add to object array
        this.students.push(studentData);
        
        // Update JSON representation
        this.studentsJson = JSON.stringify(this.students, null, 2);
        
        // Re-render students
        this.renderStudents();
        
        // Close modal and reset form
        this.closeModal(this.addDataModal);
        this.showSuccessMessage('Student added successfully!');
        
        // Parse JSON to demonstrate JSON parsing functionality
        this.demonstrateJsonParsing('student', studentData);
    }

    demonstrateJsonParsing(type, data) {
        // Convert to JSON and parse back to demonstrate JSON functionality
        const jsonString = JSON.stringify(data);
        const parsedData = JSON.parse(jsonString);
        
        console.log(`${type.charAt(0).toUpperCase() + type.slice(1)} Data Conversion:`, {
            original: data,
            jsonString: jsonString,
            parsedBack: parsedData
        });
    }

    renderEvents(eventsToRender = this.events) {
        if (eventsToRender.length === 0) {
            this.eventsContainer.innerHTML = this.createEmptyState('events');
            return;
        }

        this.eventsContainer.innerHTML = eventsToRender.map(event => this.createEventCard(event)).join('');
    }

    renderStudents(studentsToRender = this.students) {
        if (studentsToRender.length === 0) {
            this.studentsContainer.innerHTML = this.createEmptyState('students');
            return;
        }

        this.studentsContainer.innerHTML = studentsToRender.map(student => this.createStudentCard(student)).join('');
    }

    createEventCard(event) {
        const eventDate = new Date(event.date);
        const formattedDate = eventDate.toLocaleDateString('en-US', {
            weekday: 'long',
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });

        const formattedTime = new Date(`2000-01-01T${event.time}`).toLocaleTimeString('en-US', {
            hour: 'numeric',
            minute: '2-digit',
            hour12: true
        });

        return `
            <div class="event-card" data-category="${event.category}">
                <div class="event-header">
                    <div>
                        <h3 class="event-title">${this.escapeHtml(event.title)}</h3>
                    </div>
                    <span class="event-category category-${event.category}">${event.category}</span>
                </div>
                <div class="event-details">
                    <div class="event-detail">
                        <i class="fas fa-calendar"></i>
                        <span>${formattedDate}</span>
                    </div>
                    <div class="event-detail">
                        <i class="fas fa-clock"></i>
                        <span>${formattedTime}</span>
                    </div>
                    <div class="event-detail">
                        <i class="fas fa-map-marker-alt"></i>
                        <span>${this.escapeHtml(event.location)}</span>
                    </div>
                </div>
                ${event.description ? `<div class="event-description">${this.escapeHtml(event.description)}</div>` : ''}
            </div>
        `;
    }

    createStudentCard(student) {
        const initials = student.name.split(' ').map(n => n[0]).join('').toUpperCase();
        
        return `
            <div class="student-card">
                <div class="student-avatar">${initials}</div>
                <h3 class="student-name">${this.escapeHtml(student.name)}</h3>
                <div class="student-id">${this.escapeHtml(student.studentId)}</div>
                <div class="student-info">
                    <div class="student-detail">
                        <i class="fas fa-envelope"></i>
                        <span>${this.escapeHtml(student.email)}</span>
                    </div>
                    <div class="student-detail">
                        <i class="fas fa-book"></i>
                        <span>${this.escapeHtml(student.major)}</span>
                    </div>
                    ${student.phone ? `
                        <div class="student-detail">
                            <i class="fas fa-phone"></i>
                            <span>${this.escapeHtml(student.phone)}</span>
                        </div>
                    ` : ''}
                    ${student.gpa ? `
                        <div class="student-detail">
                            <i class="fas fa-star"></i>
                            <span>GPA: <span class="gpa-score">${student.gpa}</span></span>
                        </div>
                    ` : ''}
                </div>
                <span class="year-badge year-${student.year}">${student.year}</span>
            </div>
        `;
    }

    createEmptyState(type) {
        const icon = type === 'events' ? 'fa-calendar-times' : 'fa-user-slash';
        const title = type === 'events' ? 'No Events Found' : 'No Students Found';
        const message = type === 'events' ? 
            'No events match your search criteria. Try adjusting your search or add new events.' :
            'No students match your search criteria. Try adjusting your search or add new students.';

        return `
            <div class="empty-state">
                <i class="fas ${icon}"></i>
                <h3>${title}</h3>
                <p>${message}</p>
            </div>
        `;
    }

    handleEventSearch(query) {
        const filteredEvents = this.events.filter(event => {
            const searchText = query.toLowerCase();
            return (
                event.title.toLowerCase().includes(searchText) ||
                event.location.toLowerCase().includes(searchText) ||
                event.category.toLowerCase().includes(searchText) ||
                event.description.toLowerCase().includes(searchText)
            );
        });
        
        this.renderEvents(filteredEvents);
    }

    handleStudentSearch(query) {
        const filteredStudents = this.students.filter(student => {
            const searchText = query.toLowerCase();
            return (
                student.name.toLowerCase().includes(searchText) ||
                student.studentId.toLowerCase().includes(searchText) ||
                student.email.toLowerCase().includes(searchText) ||
                student.major.toLowerCase().includes(searchText) ||
                student.year.toLowerCase().includes(searchText)
            );
        });
        
        this.renderStudents(filteredStudents);
    }

    showJsonModal() {
        this.jsonModal.style.display = 'block';
        document.body.style.overflow = 'hidden';
        
        // Show current tab's JSON
        if (this.currentJsonTab === 'events') {
            this.displayJson(this.eventsJson);
        } else {
            this.displayJson(this.studentsJson);
        }
    }

    displayJson(jsonString) {
        const jsonDisplay = document.getElementById('jsonDisplay');
        jsonDisplay.textContent = jsonString;
    }

    copyJsonToClipboard() {
        const jsonDisplay = document.getElementById('jsonDisplay');
        const textToCopy = jsonDisplay.textContent;
        
        navigator.clipboard.writeText(textToCopy).then(() => {
            this.showSuccessMessage('JSON copied to clipboard!');
        }).catch(() => {
            // Fallback for older browsers
            const textArea = document.createElement('textarea');
            textArea.value = textToCopy;
            document.body.appendChild(textArea);
            textArea.select();
            document.execCommand('copy');
            document.body.removeChild(textArea);
            this.showSuccessMessage('JSON copied to clipboard!');
        });
    }

    resetForms() {
        this.addEventForm.reset();
        this.addStudentForm.reset();
    }

    showSuccessMessage(message) {
        // Create a temporary success message
        const successDiv = document.createElement('div');
        successDiv.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: #48bb78;
            color: white;
            padding: 1rem 1.5rem;
            border-radius: 8px;
            box-shadow: 0 4px 15px rgba(0,0,0,0.2);
            z-index: 9999;
            animation: slideIn 0.3s ease-out;
        `;
        successDiv.textContent = message;
        
        // Add animation styles
        const style = document.createElement('style');
        style.textContent = `
            @keyframes slideIn {
                from { transform: translateX(100%); opacity: 0; }
                to { transform: translateX(0); opacity: 1; }
            }
        `;
        document.head.appendChild(style);
        
        document.body.appendChild(successDiv);
        
        // Remove after 3 seconds
        setTimeout(() => {
            successDiv.remove();
            style.remove();
        }, 3000);
    }

    escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }

    // Public methods for external JSON operations
    exportEventsAsJson() {
        return JSON.stringify(this.events, null, 2);
    }

    exportStudentsAsJson() {
        return JSON.stringify(this.students, null, 2);
    }

    importEventsFromJson(jsonString) {
        try {
            const parsedEvents = JSON.parse(jsonString);
            if (Array.isArray(parsedEvents)) {
                this.events = parsedEvents;
                this.eventsJson = JSON.stringify(this.events, null, 2);
                this.renderEvents();
                return true;
            }
            throw new Error('Invalid events data format');
        } catch (error) {
            console.error('Error importing events:', error);
            return false;
        }
    }

    importStudentsFromJson(jsonString) {
        try {
            const parsedStudents = JSON.parse(jsonString);
            if (Array.isArray(parsedStudents)) {
                this.students = parsedStudents;
                this.studentsJson = JSON.stringify(this.students, null, 2);
                this.renderStudents();
                return true;
            }
            throw new Error('Invalid students data format');
        } catch (error) {
            console.error('Error importing students:', error);
            return false;
        }
    }

    // Method to get all data as a combined JSON object
    exportAllData() {
        return JSON.stringify({
            events: this.events,
            students: this.students,
            exportDate: new Date().toISOString(),
            totalEvents: this.events.length,
            totalStudents: this.students.length
        }, null, 2);
    }
}

// Initialize the application when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.studentPortal = new StudentPortal();
    
    // Make portal available globally for testing and external access
    window.portalAPI = {
        getEvents: () => window.studentPortal.events,
        getStudents: () => window.studentPortal.students,
        exportEventsJson: () => window.studentPortal.exportEventsAsJson(),
        exportStudentsJson: () => window.studentPortal.exportStudentsAsJson(),
        exportAllData: () => window.studentPortal.exportAllData(),
        importEvents: (json) => window.studentPortal.importEventsFromJson(json),
        importStudents: (json) => window.studentPortal.importStudentsFromJson(json)
    };
    
    console.log('Student Portal initialized successfully!');
    console.log('Available API methods:', Object.keys(window.portalAPI));
});

// Export for module systems
if (typeof module !== 'undefined' && module.exports) {
    module.exports = StudentPortal;
}
