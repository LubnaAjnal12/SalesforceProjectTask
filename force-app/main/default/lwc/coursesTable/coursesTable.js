import { LightningElement, wire, track } from 'lwc';
import getCourses from '@salesforce/apex/CourseController.getCourses';
import deleteCourse from '@salesforce/apex/CourseController.deleteCourse';
import { refreshApex } from '@salesforce/apex';
import { ShowToastEvent } from 'lightning/platformShowToastEvent';


export default class CourseTable extends LightningElement {
    @track courses;
    wiredCoursesResult;
    isModalOpen = false;
    recordIdToEdit = null; // store the course Id for update

    // Define datatable columns
    columns = [
        { label: 'Course Name', fieldName: 'Name' },
        { label: 'Course Code', fieldName: 'Course_Code__c' },
        { label: 'Duration', fieldName: 'Duration__c' },
        { label: 'Fees', fieldName: 'Fees__c', type: 'number' },
        { label: 'Seats', fieldName: 'Seats__c', type: 'number' },
        { label: 'Active', fieldName: 'Is_Active__c', type: 'boolean' },
        {
            label: 'Actions',
            type: 'action',
            typeAttributes: {
                rowActions: [
                    // { label: 'View', name: 'view' },
                    { label: 'Update', name: 'update' },
                    { label: 'Delete', name: 'delete' }
                ]
            }
        }
    ];

    @wire(getCourses)
    wiredCourses(result) {
        this.wiredCoursesResult = result;
        if (result.data) {
            this.courses = result.data;
        } else if (result.error) {
            console.error('Error fetching courses:', result.error);
        }
    }

    // Open modal
    handleCreateCourse() {
        this.isModalOpen = true;
    }

    // Close modal
    closeModal() {
        this.isModalOpen = false;
    }

    // Refresh after form submission
    handleFormSubmit() {
        this.closeModal();
        refreshApex(this.wiredCoursesResult);
    }

    // Handle row actions (View, Update, Delete)
    handleRowAction(event) {
        const actionName = event.detail.action.name;
        const row = event.detail.row;

        switch (actionName) {
            case 'update':
                this.recordIdToEdit = row.Id; // pass Id to form
                this.isModalOpen = true;
                break;
            case 'delete':
                this.confirmAndDelete(row.Id, row.Name);
                break;
            default:
        }
    }

    // Delete with confirmation
    confirmAndDelete(courseId, courseName) {
        const confirmed = window.confirm(
            `⚠️ Are you sure you want to delete the course "${courseName}"?\nOnce deleted, it cannot be restored.`
        );

        if (confirmed) {
            deleteCourse({ courseId: courseId })
                .then(() => {
                    this.showToast('Success', 'Course deleted successfully!', 'success');
                    refreshApex(this.wiredCoursesResult);
                })
                .catch(error => {
                    console.error('Error deleting course:', error);
                    this.showToast('Error', 'Failed to delete course.', 'error');
                });
        } else {
            this.showToast('Info', 'Course deletion cancelled.', 'info');
        }
    }

    // Toast helper
    showToast(title, message, variant) {
        this.dispatchEvent(
            new ShowToastEvent({
                title,
                message,
                variant
            })
        );
    }
    // Getter for Modal Title Accordingly
    get modalTitle() {
        return this.recordIdToEdit ? '🎓 Update Course' : '🎓 New Course Registration';
    }

}
