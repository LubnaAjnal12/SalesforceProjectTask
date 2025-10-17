import { LightningElement, api } from 'lwc';
import { ShowToastEvent } from 'lightning/platformShowToastEvent';

export default class StudentForm extends LightningElement {
    @api recordId;

    handleSuccess(event) {
        const studentId = event.detail.id;
        const isUpdate = !!this.recordId;
        const toastMessage = isUpdate
            ? 'Student updated successfully!'
            : 'Student created successfully!';

        this.showToast('Success', toastMessage, 'success');

        // Notify parent to refresh table
        this.dispatchEvent(new CustomEvent('formsubmit', {
            detail: { studentId: studentId }
        }));
    }

    handleError(event) {
        let message = 'Unknown error';
        if (event.detail) {
            if (Array.isArray(event.detail)) {
                message = event.detail.map(e => e.message).join(', ');
            } else if (event.detail.message) {
                message = event.detail.message;
            }
        }
        this.showToast('Error', message, 'error');
        console.error('Error creating/updating student:', message);
    }

    showToast(title, message, variant) {
        this.dispatchEvent(
            new ShowToastEvent({ title, message, variant })
        );
    }
}
