import { LightningElement, wire, track } from 'lwc';
import getStudents from '@salesforce/apex/StudentController.getStudents';
import deleteStudent from '@salesforce/apex/StudentController.deleteStudent';
import { refreshApex } from '@salesforce/apex';
import { ShowToastEvent } from 'lightning/platformShowToastEvent';


export default class CourseTable extends LightningElement {
    @track students;
    wiredStudentsResult;
    isModalOpen = false;
    recordIdToEdit = null; // store the course Id for update

    

    @wire(getStudents)
    wiredStudents(result) {
        this.wiredStudentsResult = result;

        if (result.data) {
            // Create a new array to hold students with CourseName
            let studentList = [];

            // Loop through each student record
            for (let i = 0; i < result.data.length; i++) {
                let s = result.data[i];
                let studentObj = {
                    Id: s.Id,
                    Name: s.Name,
                    Email__c: s.Email__c,
                    Phone__c: s.Phone__c,
                    // Check if Course__r exists, then get Name
                    CourseName: s.Course__r ? s.Course__r.Name : ''
                };
                studentList.push(studentObj);
            }

            // Assign to tracked property
            this.students = studentList;
        } else if (result.error) {
            console.error('Error fetching students:', result.error);
        }
    }


    // Define datatable columns
    columns = [
        { label: 'Student Name', fieldName: 'Name' },
        { label: 'Email', fieldName: 'Email__c' },
        { label: 'Phone', fieldName: 'Phone__c', type: 'Phone' },
        { label: 'Course', fieldName: 'CourseName' },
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


    // Open modal
    handleCreateStudent() {
        this.isModalOpen = true;
    }

    // Close modal
    closeModal() {
        this.isModalOpen = false;
    }

    // Refresh after form submission
    handleFormSubmit() {
        this.closeModal();
        refreshApex(this.wiredStudentsResult);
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
    confirmAndDelete(studentId, studentName) {
        const confirmed = window.confirm(
            `⚠️ Are you sure you want to delete the student "${studentName}"?\nOnce deleted, it cannot be restored.`
        );

        if (confirmed) {
            deleteStudent({ studentId: studentId })
                .then(() => {
                    this.showToast('Success', 'Student deleted successfully!', 'success');
                    refreshApex(this.wiredStudentsResult);
                })
                .catch(error => {
                    console.error('Error deleting course:', error);
                    this.showToast('Error', 'Failed to delete student.', 'error');
                });
        } else {
            this.showToast('Info', 'Student deletion cancelled.', 'info');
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
        return this.recordIdToEdit ? '🎓 Update Student' : '🎓 New Student Registration';
    }

}
