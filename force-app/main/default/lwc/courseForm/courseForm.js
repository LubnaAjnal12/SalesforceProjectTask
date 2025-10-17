import { LightningElement, api } from 'lwc';
import { ShowToastEvent } from 'lightning/platformShowToastEvent';

export default class CourseForm extends LightningElement {

    @api recordId; // <- new property to accept recordId from parent

    handleSuccess(event) {
        const courseId = event.detail.id;
        console.log('Course saved with Id:', courseId);

        // Determine toast message
        const isUpdate = !!this.recordId;
        const toastMessage = isUpdate
            ? 'Course updated successfully!'
            : 'Course created successfully!';

        // Show toast
        this.showToast('Success', toastMessage, 'success');

        // Notify parent
        this.dispatchEvent(new CustomEvent('formsubmit', {
            detail: { courseId: courseId }
        }));

        // ❌ Removed reset() because lightning-record-edit-form doesn't support it
        // If you want to clear form → toggle with if:true in HTML

        // Reset form only if creating new record (no recordId)
        // if (!this.recordId) {
        //     this.template.querySelector('lightning-record-edit-form').reset();
        // }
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

        console.error('Error creating course:', message);

        this.showToast('Error', message, 'error');
    }

    showToast(title, message, variant) {
        this.dispatchEvent(new ShowToastEvent({ title, message, variant }));
    }
}
